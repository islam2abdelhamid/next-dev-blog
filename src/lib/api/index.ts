const backendUrl = process.env.BACKEND_URL ?? "http://localhost:3001";

export function getBackendUrl(path: string): string {
  const base = backendUrl.replace(/\/$/, "");
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
}
