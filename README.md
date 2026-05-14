# Nistula Guest Messaging API

A Node.js + Express backend designed to automate guest communication for **Villa B1, Assagao**. It uses keyword-based classification and Claude 3.5 Sonnet to draft intelligent, context-aware responses.

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18+)
- Anthropic API Key

### 2. Installation
```bash
git clone <repository-url>
cd nistula-technical-assessment
npm install
```

### 3. Environment Setup
Create a `.env` file in the root:
```env
PORT=3000
ANTHROPIC_API_KEY=your_sk_key_here
```

### 4. Run the Server
```bash
npm run dev   # Development mode with nodemon
npm start     # Production mode
```

---

## 🛠️ API Documentation

### POST `/webhook/message`
Receives a guest message and returns a drafted AI response.

**Request Body:**
```json
{
  "source": "whatsapp",
  "guest_name": "Rahul Sharma",
  "message": "Is the villa available from April 20 to 24?",
  "timestamp": "2026-05-05T10:30:00Z",
  "booking_ref": "NIS-2024-0891",
  "property_id": "villa-b1"
}
```

**Successful Response (200 OK):**
```json
{
  "message_id": "35c2039c-1c55-48a8-89e3-7688bc3994de",
  "query_type": "pre_sales_availability",
  "drafted_reply": "Hello Rahul Sharma! Yes, Villa B1 is available from April 20-24...",
  "confidence_score": 0.92,
  "action": "auto_send"
}
```

---

## 📂 Project Structure

- `src/server.js`: Server entry point.
- `src/app.js`: Express configuration and middleware.
- `src/controllers/webhook.controller.js`: Core logic for the messaging pipeline.
- `src/services/classifier.service.js`: Logic for mapping messages to categories.
- `src/services/claude.service.js`: Anthropic Claude integration.
- `src/config/property.js`: Static facts about the property (Single Source of Truth).
- `schema.sql`: Database design for production scale.
- `thinking.md`: Strategy and scenario analysis.

---

## 🧠 AI & Confidence Logic

The system follows a strict pipeline:
1. **Normalize:** Cleans whitespace and sanitizes input.
2. **Classify:** Uses a keyword heuristic to assign one of 6 categories:
   - `pre_sales_availability`
   - `pre_sales_pricing`
   - `post_sales_checkin`
   - `special_request`
   - `complaint`
   - `general_enquiry`
3. **Route:** Based on the confidence score:
   - **>= 0.85**: `auto_send` (High confidence)
   - **0.60 - 0.84**: `review` (Ambiguous, needs human check)
   - **< 0.60**: `escalate` (Unknown or complex)

---

## 🧪 Testing

The project includes automated test scripts for both Windows and Linux/macOS environments.

### 1. Windows (PowerShell)
Recommended for Windows users to avoid cURL syntax issues and see formatted output:
```powershell
./tests.ps1
```

### 2. Linux/macOS (cURL)
```bash
chmod +x sample-requests.sh
./sample-requests.sh
```

### Manual Request (cURL Example)
```bash
curl -X POST http://localhost:3000/webhook/message \
-H "Content-Type: application/json" \
-d '{
  "source": "whatsapp",
  "guest_name": "Rahul Sharma",
  "message": "Is the villa available?",
  "booking_ref": "NIS-2024-0891"
}'
```

## Automated Test Output

The PowerShell test suite validates:
- query classification
- confidence scoring
- action routing
- validation handling
- AI drafted responses

![Automated Test Output](./screenshots/test-output.png)
---

## 📝 Assumptions & Design Choices
- **Keyword Classification:** Chosen over vector embeddings for this assessment to keep the system fast, explainable, and dependency-free.
- **CommonJS:** Used as per requirements for compatibility.
- **Statelessness:** The API treats each request as a new conversation (standard for simple webhooks).
- **Security:** Basic input length limits and sanitization are implemented; production would require JWT and rate limiting.

Note: The Anthropic API key provided for the assessment was temporary and may expire after the evaluation window. The application now handles expired or invalid API credentials gracefully.
