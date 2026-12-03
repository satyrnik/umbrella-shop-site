export const SAMPLE_CODE = "ABC741852";
export const CODE_PATTERN = /^[A-Z]{3,4}\d{5,6}$/;

export function normalizeProductCode(value) {
  return value.trim().toUpperCase();
}

export async function verifyProductCode(
  code,
  { endpoint, fetchImpl = fetch, timeoutMs = 8000 } = {}
) {
  if (!endpoint) {
    return { status: "unavailable" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
      signal: controller.signal,
    });

    if (response.status === 404) {
      return { status: "unknown" };
    }

    if (!response.ok) {
      return { status: "error" };
    }

    const result = await response.json();
    if (result?.valid === true) return { status: "ok" };
    if (result?.valid === false) return { status: "unknown" };
    return { status: "error" };
  } catch {
    return { status: "error" };
  } finally {
    clearTimeout(timeout);
  }
}
