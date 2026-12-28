import type { NextConfig } from "next"

/** A static export: the `out/` folder can be hosted anywhere. */
const nextConfig: NextConfig = { output: "export", trailingSlash: true, images: { unoptimized: true } }

export default nextConfig
