// Prefixes public-folder paths with the basePath (set in next.config.js).
// Needed because plain <img> tags are not rewritten by Next.js.
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
