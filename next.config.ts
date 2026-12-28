import type { NextConfig } from "next"

// GitHub Pages serves a project site from /<repository>/; the deploy workflow passes that in.
const basePath = process.env.BASE_PATH ?? ""

/** A static export: the `out/` folder can be hosted anywhere. */
const nextConfig: NextConfig = {
  output: "export", trailingSlash: true, images: { unoptimized: true },
  basePath, env: { NEXT_PUBLIC_BASE_PATH: basePath },
}

export default nextConfig
