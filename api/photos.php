<?php
/**
 * GET  photos.php?slug=zeinab-parsa          → event + approved photos
 * GET  photos.php?slug=...&token=...          → event + every photo (admin)
 * POST photos.php  (multipart/form-data)      → store one uploaded photo
 */

require_once __DIR__ . '/store.php';

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// ---------------------------------------------------------------- read
if ($method === 'GET') {
    $slug = safe_slug($_GET['slug'] ?? '');
    $event = find_event($slug);

    if (!$event) {
        send_error('این مراسم پیدا نشد.', 404);
    }

    $includeHidden = token_is_valid($_GET['token'] ?? null);

    send_json([
        'event'  => $event,
        'photos' => photos_for_event($slug, $includeHidden),
    ]);
}

if ($method !== 'POST') {
    send_error('روش درخواست پشتیبانی نمی‌شود.', 405);
}

// ---------------------------------------------------------------- upload
$slug = safe_slug($_POST['slug'] ?? '');
$event = find_event($slug);

if (!$event) {
    send_error('این مراسم پیدا نشد.', 404);
}

if (!isset($_FILES['file'])) {
    send_error('فایلی دریافت نشد.', 400);
}

$file = $_FILES['file'];

if ($file['error'] !== UPLOAD_ERR_OK) {
    // The two the guest can actually hit are size limits set in php.ini.
    $message = in_array($file['error'], [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true)
        ? 'حجم عکس بیش از حد مجاز سرور است.'
        : 'ارسال عکس ناموفق بود. دوباره تلاش کنید.';
    send_error($message, 400);
}

if ($file['size'] > MAX_UPLOAD_BYTES) {
    send_error('حجم عکس بیش از حد مجاز است.', 413);
}

// Trust the bytes, not the filename or the browser's content-type.
$info = @getimagesize($file['tmp_name']);
if ($info === false) {
    send_error('فقط فایل تصویری می‌توانید بفرستید.', 415);
}

$extensions = [
    IMAGETYPE_JPEG => 'jpg',
    IMAGETYPE_PNG  => 'png',
    IMAGETYPE_GIF  => 'gif',
    IMAGETYPE_WEBP => 'webp',
];

if (!isset($extensions[$info[2]])) {
    send_error('این نوع تصویر پشتیبانی نمی‌شود.', 415);
}

$extension = $extensions[$info[2]];
$id = new_id();

$targetDir = UPLOAD_DIR . '/' . $slug;
if (!is_dir($targetDir) && !mkdir($targetDir, 0755, true) && !is_dir($targetDir)) {
    send_error('پوشهٔ عکس‌ها ساخته نشد. دسترسی نوشتن را بررسی کنید.', 500);
}

$filename = $id . '.' . $extension;
if (!move_uploaded_file($file['tmp_name'], $targetDir . '/' . $filename)) {
    send_error('ذخیرهٔ عکس روی سرور ناموفق بود.', 500);
}

// Prefer the real dimensions over whatever the browser reported.
$aspectRatio = ($info[0] > 0 && $info[1] > 0)
    ? round($info[0] / $info[1], 4)
    : 0.75;

$guestName = trim((string)($_POST['guestName'] ?? ''));
$guestName = $guestName === '' ? null : limit_chars($guestName, 40);

$tableNumber = filter_var($_POST['tableNumber'] ?? '', FILTER_VALIDATE_INT);
if ($tableNumber === false || $tableNumber < 1 || $tableNumber > 999) {
    $tableNumber = null;
}

$record = [
    'id'           => $id,
    'event_slug'   => $slug,
    'image_url'    => UPLOAD_URL . '/' . $slug . '/' . $filename,
    // NOTE: site-root relative, no leading slash, no subfolder — see config.php
    'guest_name'   => $guestName,
    'table_number' => $tableNumber,
    'status'       => 'approved',
    'aspect_ratio' => $aspectRatio,
    'created_at'   => gmdate('Y-m-d\TH:i:s\Z'),
];

with_photos(function (array $photos) use ($record) {
    array_unshift($photos, $record);
    return $photos;
});

send_json(['photo' => $record], 201);
