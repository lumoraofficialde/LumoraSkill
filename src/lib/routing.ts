const appBasePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export function siteHref(href: string) {
  if (/^(https?:|mailto:|tel:|#)/.test(href) || !href.startsWith("/")) {
    return href;
  }

  return `${appBasePath}${href}`;
}

export function normalizeRoutePath(pathname: string) {
  let path = pathname || "/";

  if (appBasePath && path.startsWith(appBasePath)) {
    path = path.slice(appBasePath.length) || "/";
  }

  if (!path.startsWith("/")) {
    path = `/${path}`;
  }

  if (path !== "/" && !path.endsWith("/")) {
    path = `${path}/`;
  }

  return path;
}

export function currentRoutePath() {
  if (typeof window === "undefined") {
    return "/";
  }

  return normalizeRoutePath(window.location.pathname);
}
