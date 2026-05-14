# Thinking & Strategy — Nistula Assessment

## 1. Scenario: The 3 AM Hot Water Crisis

**The message:** *"There is no hot water and we have guests arriving for breakfast in 4 hours. This is unacceptable. I want a refund for tonight."*

### Immediate AI Response
The system will classify this as a `complaint` (confidence: 0.94+) because of keywords like "unacceptable," "no hot water," and "refund." 

**Drafted Reply:**
> "I am deeply sorry for the lack of hot water and understand how frustrating this is, especially with guests arriving shortly. I have immediately escalated this to our management team and our on-site caretaker. While I cannot process refunds directly, I have flagged your request as a priority. Someone will contact you shortly to resolve the water issue and discuss your stay."

### Escalation & System Workflow
1.  **High-Priority Alert:** Since the action is `auto_send` (or `review` depending on fine-tuned thresholds), the system simultaneously triggers an **Immediate SMS/WhatsApp alert** to the Caretaker and Property Manager.
2.  **Dashboard Flag:** The conversation status is moved to `pending_human` in the database, locking AI replies to prevent repetitive or tone-deaf automated responses during a sensitive crisis.
3.  **Ticket Creation:** An internal ticket is generated with a "4-hour deadline" (before breakfast) to ensure accountability.

### Long-term Learning & Prevention
-   **Pattern Recognition:** If "hot water" complaints appear across multiple villas or dates, the system flags a "Maintenance Trend" for preventive plumbing audits.
-   **Sentiment Analysis Training:** Use this interaction to fine-tune the AI's "Empathy Score," ensuring it doesn't sound dismissive when the guest is visibly angry.

---

## 2. Confidence Scoring Logic

Our scoring is a multi-layered heuristic:
-   **Keyword Density:** Matching multiple high-intent keywords (e.g., "wifi" + "password") boosts the base confidence.
-   **Specificity:** Specific dates (April 20) or amounts boost `pre_sales` confidence over vague greetings.
-   **Thresholds:**
    -   **0.85+ (Auto-Send):** Clear intent, low risk.
    -   **0.60 - 0.84 (Review):** Intent is likely correct, but the phrasing is ambiguous or potentially sensitive.
    -   **< 0.60 (Escalate):** No clear match or "General Enquiry" fallback. Requires human eyes to prevent "hallucinated" helpfulness.

---

## 3. Improving Realism & Production Readiness

To move this from an internship project to a production-grade system, I would implement:

1.  **Stateful Memory:** Currently, the system is stateless. In production, I would pass the last 3-5 messages of the `conversation_id` to Claude so it remembers that the guest *already* asked about the pool in the previous message.
2.  **Rate Limiting & Safety:** Implement `express-rate-limit` to prevent API abuse and a "Toxic Content" filter to protect the AI from responding to abusive language.
3.  **RAG (Retrieval-Augmented Generation):** Instead of hardcoding property facts in a JS file, I would store them in a Vector Database. This allows the system to handle 1,000+ properties without the system prompt becoming too large or expensive.
4.  **Webhooks & Callbacks:** Instead of making the guest wait for the Claude API (which can take 5+ seconds), I would return a `202 Accepted` immediately and send the reply via a WhatsApp/SendGrid webhook once Claude finished.
