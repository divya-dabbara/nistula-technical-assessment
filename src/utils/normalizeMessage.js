// ─────────────────────────────────────────────────────────────────
// normalizeMessage — cleans raw guest input before processing
// ─────────────────────────────────────────────────────────────────

/**
 * Normalize a raw guest message:
 *  - Trim leading/trailing whitespace
 *  - Collapse multiple spaces
 *  - Remove non-printable characters
 *  - Limit to a safe max length (1000 chars) to avoid prompt stuffing
 *
 * @param {string} raw
 * @returns {string}
 */
function normalizeMessage(raw) {
  if (typeof raw !== "string") return "";

  return raw
    .trim()
    .replace(/\s+/g, " ")                // collapse whitespace
    .replace(/[^\x20-\x7E\u00A0-\uFFFF]/g, "") // strip non-printable ASCII
    .slice(0, 1000);
}

module.exports = { normalizeMessage };
