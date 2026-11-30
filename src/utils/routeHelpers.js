/**
 * Checks whether a Next.js pathname matches a navigation target route.
 */
export const isRouteActive = (pathname = "/", target = "/", exact = false) => {
  const cleanCurrent = (pathname || "/").replace(/\/+$/, "") || "/";
  const cleanTarget = (target || "/").replace(/\/+$/, "") || "/";

  if (exact || cleanTarget === "/") {
    return cleanCurrent === cleanTarget;
  }

  return cleanCurrent === cleanTarget || cleanCurrent.startsWith(`${cleanTarget}/`);
};
