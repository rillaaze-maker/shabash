import type { NextConfig } from "next";

/**
 * Static export — the whole app builds to plain HTML/CSS/JS and is served by
 * GitHub Pages. There is no server at runtime: the browser talks to Supabase
 * directly for photos and metadata.
 *
 * basePath matters on GitHub Pages project sites, which serve from
 * https://<user>.github.io/<repo>/. The deploy workflow sets it from the repo
 * name; leave it empty for a custom domain or a <user>.github.io repo.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // GitHub Pages resolves /foo/ to /foo/index.html
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
