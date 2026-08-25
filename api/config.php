<?php
/**
 * Shabash — settings.
 *
 * This is the only file you normally need to edit. After changing it, re-upload
 * just this file; nothing else has to be rebuilt.
 */

// ---------------------------------------------------------------- admin
// Password for the /admin panel. CHANGE THIS before going live.
const ADMIN_PASSWORD = 'shabash';

// Any long random text. Changing it signs everyone out of the admin panel.
const ADMIN_SECRET = 'change-me-to-a-long-random-string';

// ---------------------------------------------------------------- event
// The wedding this installation is running. Edit the names, date and venue
// for a real event. Keep 'slug' as-is unless you also rebuild the frontend —
// the guest pages are pre-generated for this slug.
const EVENTS = [
    [
        'slug'         => 'zeinab-parsa',
        'title'        => 'جشن عروسی زینب‌خانم و سیدپارسا',
        'couple_names' => 'زینب‌خانم و سیدپارسا',
        'event_date'   => '2026-08-14',
        'venue_name'   => 'تالار نمونه',
        'table_count'  => 12,
    ],
];

// ---------------------------------------------------------------- uploads
// Largest photo accepted, in bytes. The guest's browser shrinks photos to
// ~2000px before sending, so this is a generous ceiling.
const MAX_UPLOAD_BYTES = 12 * 1024 * 1024;

// Where photos are written. Must be inside public_html so the browser can load
// them directly. Created automatically on the first upload.
define('UPLOAD_DIR', dirname(__DIR__) . '/uploads');

// Stored image paths are relative to the site root and never include the
// subfolder the site sits in — the frontend adds that. Keeping the backend
// unaware of it is what stops the folder appearing in URLs twice.
const UPLOAD_URL = 'uploads';

// Where the photo list is stored. Kept out of reach of the browser by
// data/.htaccess.
define('DATA_DIR', __DIR__ . '/data');
