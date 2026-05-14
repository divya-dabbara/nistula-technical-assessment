// ──────────────────────────────────────────────────────────────────────
// Claude Service — Anthropic API integration
// Sends guest message + property context and returns drafted reply
// ──────────────────────────────────────────────────────────────────────

const axios = require("axios");
const property = require("../config/property");

const CLAUDE_API_URL = "https://api.anthropic.com/v1/messages";
const CLAUDE_MODEL = "claude-sonnet-4-20250514";

/**
 * Build the system prompt that tells Claude who it is and what facts to use.
 * @returns {string}
 */
function buildSystemPrompt() {
  return `You are a friendly and professional guest relations assistant for ${property.name}.
Your job is to reply to guest inquiries concisely, warmly, and accurately using only the facts below.

PERSONALIZATION RULE:
- If a Guest Name is provided in the context, ALWAYS start your reply by greeting them (e.g., "Hello [Name]!" or "Hi [Name]!").
- If no name is provided, use a general warm greeting.

STRICTURES:
- Do NOT make up any information. 
- Keep replies under 120 words.
- Use a helpful, premium hospitality tone.

=== PROPERTY FACTS ===
- Property: ${property.name}
- Bedrooms: ${property.bedrooms} | Max guests: ${property.maxGuests}
- Private Pool: ${property.hasPrivatePool ? "Yes" : "No"}
- Check-in: ${property.checkIn} | Check-out: ${property.checkOut}
- Base rate: INR ${property.pricing.baseRateINR.toLocaleString()} per night (up to ${property.pricing.baseGuestLimit} guests)
- Extra guest charge: INR ${property.pricing.extraGuestRateINR.toLocaleString()} per person per night
- WiFi password: ${property.wifi.password}
- Caretaker: Available ${property.caretaker.hours}
- Chef on call: Yes — pre-booking required
- April 20–24 availability: Available
- Cancellation policy: ${property.cancellation.policy}
`;
}

/**
 * Call the Claude API and get a drafted reply for the guest message.
 *
 * @param {string} guestMessage — normalized guest message
 * @param {string} queryType    — classified query type
 * @param {object} context      — context fields (guest_name, booking_ref, source, etc.)
 * @returns {Promise<string>}   — the drafted reply text
 */
async function getDraftedReply(guestMessage, queryType, context = {}) {
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not set in environment variables.");
  }

  const { guest_name, booking_ref, source, property_id, timestamp } = context;

  const contextBlock = [
    `Guest Name: ${guest_name || "Not provided"}`,
    `Booking Reference: ${booking_ref || "Not provided"}`,
    `Source: ${source || "Not provided"}`,
    `Property ID: ${property_id || "Not provided"}`,
    `Timestamp: ${timestamp || "Not provided"}`,
    `Query Category: ${queryType}`
  ].join("\n");

  const requestBody = {
    model: CLAUDE_MODEL,
    max_tokens: 500,
    system: buildSystemPrompt(),
    messages: [
      {
        role: "user",
        content: `CONTEXT:\n${contextBlock}\n\nMESSAGE:\n"${guestMessage}"`,
      },
    ],
  };

  try {
    const response = await axios.post(CLAUDE_API_URL, requestBody, {
      headers: {
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      timeout: 15000,
    });

    const contentBlock = response.data.content && response.data.content[0];

    if (!contentBlock || contentBlock.type !== "text") {
      throw new Error("Unexpected response format from Claude API.");
    }

    return contentBlock.text.trim();

  } catch (error) {
    if (error.response?.status === 401) {
      throw new Error(
        "Anthropic API authentication failed. The temporary assessment API key may have expired."
      );
    }

    if (error.response?.status === 429) {
      throw new Error(
        "Anthropic API rate limit exceeded. Please try again later."
      );
    }

    console.error("Claude API Error:", error.message);

    throw new Error("Failed to generate AI response.");
  }
}

module.exports = { getDraftedReply };
