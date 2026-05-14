// ─────────────────────────────────────────────────────────────
// Keyword-based query classifier
// Maps guest messages to one of 6 official query types
// ─────────────────────────────────────────────────────────────

const QUERY_TYPES = {
  PRE_SALES_AVAILABILITY: "pre_sales_availability",
  PRE_SALES_PRICING: "pre_sales_pricing",
  POST_SALES_CHECKIN: "post_sales_checkin",
  SPECIAL_REQUEST: "special_request",
  COMPLAINT: "complaint",
  GENERAL_ENQUIRY: "general_enquiry",
};

const RULES = [
  {
    keywords: ["available", "availability", "book", "dates", "vacant", "slot", "free", "open dates", "april"],
    type: QUERY_TYPES.PRE_SALES_AVAILABILITY,
    confidence: 0.92,
  },
  {
    keywords: ["price", "pricing", "rate", "cost", "charges", "fee", "how much", "per night", "tariff", "extra guest"],
    type: QUERY_TYPES.PRE_SALES_PRICING,
    confidence: 0.91,
  },
  {
    keywords: [
      "check-in", "check in", "checkin", "check-out", "checkout", "check out",
      "arrive", "arrival", "departure", "leave", "wifi", "wi-fi", "internet",
      "password", "entry time", "exit time", "when do i", "when can i",
    ],
    type: QUERY_TYPES.POST_SALES_CHECKIN,
    confidence: 0.93,
  },
  {
    keywords: [
      "chef", "cook", "food", "meals", "breakfast", "dinner", "lunch",
      "caretaker", "staff", "manager", "help at", "arrange", "request",
      "pool heating", "early check", "late check", "extra towels", "birthday",
    ],
    type: QUERY_TYPES.SPECIAL_REQUEST,
    confidence: 0.89,
  },
  {
    keywords: [
      "complaint", "problem", "issue", "broken", "not working", "dirty",
      "unhappy", "disappointing", "bad", "worst", "terrible", "refund",
      "damage", "missing", "wrong",
    ],
    type: QUERY_TYPES.COMPLAINT,
    confidence: 0.94,
  },
];

/**
 * Classify a guest message into one of the 6 official query types.
 * @param {string} message — normalized guest message
 * @returns {{ queryType: string, confidence: number }}
 */
function classifyQuery(message) {
  const lower = message.toLowerCase();

  let bestMatch = null;
  let bestScore = 0;

  for (const rule of RULES) {
    const matchCount = rule.keywords.filter((kw) => lower.includes(kw)).length;
    if (matchCount > bestScore) {
      bestScore = matchCount;
      bestMatch = rule;
    }
  }

  if (bestMatch) {
    const boosted = Math.min(bestMatch.confidence + (bestScore - 1) * 0.02, 0.99);
    return { queryType: bestMatch.type, confidence: parseFloat(boosted.toFixed(2)) };
  }

  return { queryType: QUERY_TYPES.GENERAL_ENQUIRY, confidence: 0.60 };
}

module.exports = { classifyQuery, QUERY_TYPES };
