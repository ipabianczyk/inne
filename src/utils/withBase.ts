const externalLink = /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i;

export function withBase(path: string): string {
  if (externalLink.test(path)) {
    return path;
  }

  const baseUrl = `${import.meta.env.BASE_URL.replace(/\/+$/, "")}/`;
  const basePath = baseUrl.replace(/^\/+|\/+$/g, "");
  const normalizedPath = path.replace(/^\/+/, "");

  if (
    basePath &&
    (normalizedPath === basePath || normalizedPath.startsWith(`${basePath}/`))
  ) {
    return `/${normalizedPath}`;
  }

  return `${baseUrl}${normalizedPath}`;
}
