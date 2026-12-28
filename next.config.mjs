/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page is static: `next build` writes the whole site to `out/`, served by Cloudflare.
  output: "export",
};

export default nextConfig;
