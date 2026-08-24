// Must match the `repoName` constant in next.config.mjs — the app is
// deployed as a GitHub Pages project site, so every request is served
// under this prefix. `next/image` does not auto-prepend basePath when
// `images.unoptimized` is set, so local asset paths are resolved through
// this helper instead of being written as bare "/images/..." strings.
export const BASE_PATH = "/studio-alony-lukyanenko";

export function withBasePath(src: string): string {
  if (!src || /^https?:\/\//.test(src)) return src;
  return `${BASE_PATH}${src.startsWith("/") ? src : `/${src}`}`;
}
