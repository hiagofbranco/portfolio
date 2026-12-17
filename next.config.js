const isCI = process.env.GITHUB_ACTIONS === "true";
const basePath = isCI ? "/portfolio" : "";

/** @type {import("next").NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};
