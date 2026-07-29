export async function submitLead(payload: Record<string, unknown>) {
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  const json = await res.json().catch(() => ({ ok: false }))

  if (!res.ok || !json.ok) {
    throw new Error(typeof json.error === "string" ? json.error : "Something went wrong. Please try again.")
  }

  return json as { ok: true }
}
