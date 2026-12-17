const isCI = process.env.GITHUB_ACTIONS === "true";

/** @type {import("next").NextConfig} */
module.exports = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: isCI ? "/portfolio" : "",
};
