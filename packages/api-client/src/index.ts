export interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: Record<string, unknown>;
}

export interface ApiClientOptions {
  baseUrl?: string;
  tenantHost?: string;
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit & { tenantHost?: string; baseUrl?: string }
): Promise<ApiEnvelope<T>> {
  const baseUrl =
    init?.baseUrl ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:8080";

  const headers = new Headers(init?.headers);
  if (!headers.has("Content-Type") && init?.body) {
    headers.set("Content-Type", "application/json");
  }
  if (init?.tenantHost) {
    headers.set("X-Tenant-Host", init.tenantHost);
  }

  const res = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  return (await res.json()) as ApiEnvelope<T>;
}
