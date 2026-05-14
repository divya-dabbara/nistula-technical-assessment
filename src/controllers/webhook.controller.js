// ─────────────────────────────────────────────────
// Webhook Controller — POST /webhook/message
// ─────────────────────────────────────────────────

const { v4: uuidv4 } = require("uuid");
const { normalizeMessage } = require("../utils/normalizeMessage");
const { classifyQuery } = require("../services/classifier.service");
const { getDraftedReply } = require("../services/claude.service");
const { routeAction } = require("../utils/actionRouter");

/**
 * POST /webhook/message
 *
 * Body: {
 *   "message": "Is the villa available from April 20 to 24?"
 *   // optional context fields:
 *   "source": "whatsapp",
 *   "guest_name": "Rahul Sharma",
 *   "booking_ref": "NIS-2024-0891",
 *   "property_id": "villa-b1"
 * }
 */
async function handleMessage(req, res, next) {
  try {
    const { message: rawMessage, guest_name, source, booking_ref, property_id } = req.body;

    if (!rawMessage || typeof rawMessage !== "string" || rawMessage.trim() === "") {
      return res.status(400).json({
        error: "Bad Request",
        message: "Field 'message' is required and must be a non-empty string.",
      });
    }

    const normalizedMessage = normalizeMessage(rawMessage);
    const { queryType, confidence } = classifyQuery(normalizedMessage);
    
    // Pass full context for personalization
    const draftedReply = await getDraftedReply(normalizedMessage, queryType, { 
      guest_name, 
      booking_ref,
      source,
      property_id,
      timestamp: req.body.timestamp || new Date().toISOString()
    });
    const action = routeAction(confidence);

    return res.status(200).json({
      message_id: uuidv4(),
      query_type: queryType,
      drafted_reply: draftedReply,
      confidence_score: confidence,
      action: action,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { handleMessage };
