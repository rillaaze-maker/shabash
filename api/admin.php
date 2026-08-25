<?php
/**
 * Admin actions. Every request carries the token returned by `login`.
 *
 * POST { action: "login",  password }        → { token }
 * POST { action: "status", token, id, status }
 * POST { action: "delete", token, id }
 * GET  ?token=...                            → events with counts
 */

require_once __DIR__ . '/store.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// ---------------------------------------------------------------- dashboard
if ($method === 'GET') {
    require_admin($_GET['token'] ?? null);

    $photos = read_photos();
    $events = [];

    foreach (all_events() as $event) {
        $mine = array_values(array_filter(
            $photos,
            fn($p) => $p['event_slug'] === $event['slug']
        ));
        $visible = array_values(array_filter($mine, fn($p) => $p['status'] === 'approved'));

        $guests = [];
        foreach ($visible as $photo) {
            $guests[$photo['guest_name'] ?: ('table-' . $photo['table_number'])] = true;
        }

        $events[] = $event + [
            'photo_count'  => count($visible),
            'guest_count'  => count($guests),
            'hidden_count' => count($mine) - count($visible),
        ];
    }

    send_json(['events' => $events]);
}

if ($method !== 'POST') {
    send_error('روش درخواست پشتیبانی نمی‌شود.', 405);
}

$body = read_json_body();
$action = $body['action'] ?? '';

// ---------------------------------------------------------------- login
if ($action === 'login') {
    $password = (string)($body['password'] ?? '');

    // Constant-time compare so the password can't be guessed by timing.
    if (!hash_equals(ADMIN_PASSWORD, $password)) {
        // Slow brute force from a script down to something impractical.
        usleep(400000);
        send_error('رمز عبور درست نیست.', 401);
    }

    send_json(['token' => admin_token()]);
}

// ---------------------------------------------------------------- moderation
require_admin($body['token'] ?? null);

$id = (string)($body['id'] ?? '');
if ($id === '') {
    send_error('شناسهٔ عکس مشخص نیست.', 400);
}

if ($action === 'status') {
    $status = $body['status'] ?? '';
    if ($status !== 'approved' && $status !== 'hidden') {
        send_error('وضعیت نامعتبر است.', 400);
    }

    $found = with_photos(function (array $photos, &$result) use ($id, $status) {
        $result = false;
        foreach ($photos as $index => $photo) {
            if ($photo['id'] === $id) {
                $photos[$index]['status'] = $status;
                $result = true;
                break;
            }
        }
        return $photos;
    });

    if (!$found) {
        send_error('عکس پیدا نشد.', 404);
    }

    send_json(['ok' => true]);
}

if ($action === 'delete') {
    $removed = with_photos(function (array $photos, &$result) use ($id) {
        $result = null;
        $kept = [];
        foreach ($photos as $photo) {
            if ($photo['id'] === $id) {
                $result = $photo;
                continue;
            }
            $kept[] = $photo;
        }
        return $kept;
    });

    if (!$removed) {
        send_error('عکس پیدا نشد.', 404);
    }

    // Delete the file too, but never fail the request over it.
    $path = UPLOAD_DIR . '/' . $removed['event_slug'] . '/' . basename($removed['image_url']);
    if (is_file($path)) {
        @unlink($path);
    }

    send_json(['ok' => true]);
}

send_error('درخواست نامعتبر است.', 400);
