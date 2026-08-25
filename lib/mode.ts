/**
 * Demo mode: the build has no PHP backend behind it.
 *
 * GitHub Pages serves static files only, so the guest upload, the album and
 * the admin panel would all fail there. With this flag on, those run against a
 * store that lives in the visitor's browser instead — everything is clickable,
 * nothing is saved to a server.
 *
 * Off for a real DirectAdmin deploy, where PHP does the work.
 */
export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE === "1";
