/**
 * Copies the PHP backend into the exported site, so `out/` is the complete
 * folder to upload to the host — no second step to forget.
 *
 * The stored photo list is skipped on purpose: it is created on the server on
 * first run and holds real guest photos. Re-uploading must never overwrite it.
 */
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const source = join(root, "api");
const target = join(root, "out", "api");

if (!existsSync(source)) {
  console.error("✗ api/ not found — nothing to copy");
  process.exit(1);
}

if (!existsSync(join(root, "out"))) {
  console.error("✗ out/ not found — run `next build` first");
  process.exit(1);
}

rmSync(target, { recursive: true, force: true });
cpSync(source, target, {
  recursive: true,
  filter: (path) => !path.endsWith("photos.data.php"),
});

console.log("✓ copied api/ into out/api");

// ErrorDocument needs a root-absolute path, so it has to carry the base path
// the site was built for.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const htaccess = join(root, "out", ".htaccess");

if (existsSync(htaccess)) {
  const patched = readFileSync(htaccess, "utf8").replace(
    /^ErrorDocument 404 .*$/m,
    `ErrorDocument 404 ${basePath}/404.html`,
  );
  writeFileSync(htaccess, patched);
  console.log(`✓ .htaccess 404 points at ${basePath}/404.html`);
}
