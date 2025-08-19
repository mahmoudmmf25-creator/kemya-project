const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
export async function api<T>(path: string, init?: RequestInit): Promise<T> {
const res = await fetch(`${API_URL}${path}`, { ...init, headers: { "contenttype":
"application/json", ...(init?.headers || {}) } });
if (!res.ok) throw new Error(await res.text());
return res.json();
}