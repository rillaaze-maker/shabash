<?php
/**
 * Shared helpers: JSON responses, the photo store, and admin tokens.
 *
 * Photos are kept in a single JSON file guarded by flock(). For one wedding
 * (hundreds of photos, a handful of guests uploading at once) this is plenty,
 * and it means no database to create on the host.
 */

require_once __DIR__ . '/config.php';

// -------------------------------------------------------------- error handling
// Guests must never see a PHP stack trace, and the app must never receive an
// HTML error page with a 200 status. Everything leaves here as JSON.
ini_set('display_errors', '0');
error_reporting(E_ALL);

set_exception_handler(function (Throwable $e): void {
    error_log('shabash: ' . $e->getMessage());
    send_json(['error' => 'خطای داخلی سرور.'], 500);
});

register_shutdown_function(function (): void {
    $last = error_get_last();
    $fatal = [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR];

    if ($last && in_array($last['type'], $fatal, true)) {
        if (!headers_sent()) {
            http_response_code(500);
            header('Content-Type: application/json; charset=utf-8');
        }
        echo json_encode(
            ['error' => 'خطای داخلی سرور.'],
            JSON_UNESCAPED_UNICODE
        );
    }
});

// -------------------------------------------------------------- responses

function send_json($data, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function send_error(string $message, int $status = 400): void
{
    send_json(['error' => $message], $status);
}

// -------------------------------------------------------------- events

function find_event(string $slug): ?array
{
    foreach (EVENTS as $event) {
        if ($event['slug'] === $slug) {
            return $event;
        }
    }
    return null;
}

function all_events(): array
{
    return EVENTS;
}

// -------------------------------------------------------------- photo store

/**
 * The photo list is stored as a .php file starting with an exit guard, so even
 * if a host ignores data/.htaccess and serves the file directly, PHP runs it
 * and returns nothing instead of handing out the guest names.
 */
const DATA_GUARD = "<?php exit; ?>\n";

function photos_file(): string
{
    return DATA_DIR . '/photos.data.php';
}

/** Strips the exit guard from a stored file's contents. */
function strip_guard(string $contents): string
{
    if (strncmp($contents, '<?php', 5) !== 0) {
        return $contents;
    }

    $newline = strpos($contents, "\n");
    return $newline === false ? '' : substr($contents, $newline + 1);
}

function ensure_data_dir(): void
{
    if (!is_dir(DATA_DIR)) {
        mkdir(DATA_DIR, 0755, true);
    }

    // First run: start from the demo album so the gallery is never empty.
    // photos.json is created here and never shipped, so re-uploading the api
    // folder can't overwrite real guest photos.
    $file = photos_file();
    $seed = DATA_DIR . '/seed.json';

    if (!file_exists($file) && is_file($seed)) {
        $photos = json_decode((string)file_get_contents($seed), true);

        if (is_array($photos)) {
            // Timestamp the demo photos relative to now, spread back over the
            // evening. They must always sit in the past, or a guest's fresh
            // upload would sort below them — which is exactly the moment the
            // whole product is meant to show off.
            foreach ($photos as $index => $photo) {
                $minutesAgo = 8 + ($index * 17);
                $photos[$index]['created_at'] =
                    gmdate('Y-m-d\TH:i:s\Z', time() - ($minutesAgo * 60));
            }

            file_put_contents(
                $file,
                DATA_GUARD . json_encode(
                    $photos,
                    JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
                )
            );
        }
    }
}

/** @return array<int,array> every stored photo, newest first */
function read_photos(): array
{
    ensure_data_dir();

    $file = photos_file();
    if (!file_exists($file)) {
        return [];
    }

    $handle = fopen($file, 'r');
    if (!$handle) {
        return [];
    }

    flock($handle, LOCK_SH);
    $contents = stream_get_contents($handle);
    flock($handle, LOCK_UN);
    fclose($handle);

    $decoded = json_decode(strip_guard($contents), true);
    return is_array($decoded) ? $decoded : [];
}

/**
 * Read, modify and write the list under one exclusive lock, so two guests
 * uploading at the same moment can't clobber each other.
 *
 * @param callable $mutate takes the current list, returns the new one
 * @return mixed whatever $result is set to by the callback
 */
function with_photos(callable $mutate)
{
    ensure_data_dir();
    $file = photos_file();

    $handle = fopen($file, 'c+');
    if (!$handle) {
        send_error('امکان نوشتن روی سرور نیست. دسترسی پوشهٔ data را بررسی کنید.', 500);
    }

    flock($handle, LOCK_EX);

    $contents = stream_get_contents($handle);
    $photos = json_decode(strip_guard($contents), true);
    if (!is_array($photos)) {
        $photos = [];
    }

    $result = null;
    $updated = $mutate($photos, $result);

    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, DATA_GUARD . json_encode(
        $updated,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    ));
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);

    return $result;
}

function photos_for_event(string $eventSlug, bool $includeHidden): array
{
    $photos = array_values(array_filter(
        read_photos(),
        fn($p) => $p['event_slug'] === $eventSlug
            && ($includeHidden || $p['status'] === 'approved')
    ));

    usort($photos, fn($a, $b) => strcmp($b['created_at'], $a['created_at']));
    return $photos;
}

// -------------------------------------------------------------- admin auth

function admin_token(): string
{
    return hash_hmac('sha256', ADMIN_PASSWORD, ADMIN_SECRET);
}

function token_is_valid(?string $token): bool
{
    return is_string($token) && hash_equals(admin_token(), $token);
}

/** Stops the request unless a valid admin token was supplied. */
function require_admin(?string $token): void
{
    if (!token_is_valid($token)) {
        send_error('دسترسی ندارید.', 401);
    }
}

// -------------------------------------------------------------- misc

function safe_slug(string $value): string
{
    return preg_replace('/[^a-z0-9\-]/i', '', $value) ?? '';
}

/**
 * Truncate by characters, not bytes — guest names are Persian, and cutting
 * mid-character would corrupt them. mbstring is not installed on every shared
 * host, so fall back to a UTF-8 aware regex (PCRE's /u needs no extension).
 */
function limit_chars(string $value, int $limit): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $limit, 'UTF-8');
    }

    if (preg_match('/^.{0,' . $limit . '}/us', $value, $matches) === 1) {
        return $matches[0];
    }

    return substr($value, 0, $limit);
}

function new_id(): string
{
    return bin2hex(random_bytes(16));
}

function read_json_body(): array
{
    $raw = file_get_contents('php://input');
    $decoded = json_decode($raw, true);
    return is_array($decoded) ? $decoded : [];
}
