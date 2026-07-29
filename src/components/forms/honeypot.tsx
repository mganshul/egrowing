/**
 * Invisible spam-trap field. Real users never see or fill it (hidden off-screen,
 * excluded from tab order); bots that auto-fill every input do. Read its value
 * from the submit event's FormData — if non-empty, the API route silently
 * discards the submission.
 */
export function Honeypot() {
  return (
    <input
      type="text"
      name="hp_website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden opacity-0"
    />
  )
}
