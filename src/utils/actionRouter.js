// ──────────────────────────────────────────────────────────────
// Action Router
// Decides what action to take based on confidence score
// ──────────────────────────────────────────────────────────────

const ACTIONS = {
  AUTO_SEND: "auto_send",       // High confidence — send reply automatically
  REVIEW: "review",             // Medium confidence — human should review first
  ESCALATE: "escalate",         // Low confidence — needs human handling
};

const THRESHOLDS = {
  AUTO_SEND: 0.85,  // >= 0.85 → auto send
  REVIEW: 0.60,     // >= 0.60 → needs review
                    //  < 0.60 → escalate
};

/**
 * Route to an action based on confidence score.
 *
 * @param {number} confidence — a value between 0 and 1
 * @returns {string} — one of "auto_send" | "review" | "escalate"
 */
function routeAction(confidence) {
  if (confidence >= THRESHOLDS.AUTO_SEND) return ACTIONS.AUTO_SEND;
  if (confidence >= THRESHOLDS.REVIEW) return ACTIONS.REVIEW;
  return ACTIONS.ESCALATE;
}

module.exports = { routeAction, ACTIONS };
