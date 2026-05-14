#!/bin/bash

# ─────────────────────────────────────────────────────────────
# Sample API Requests — cURL
# All requests include the full context payload
# ─────────────────────────────────────────────────────────────

BASE_URL="http://localhost:3000/webhook/message"

echo "1. Availability Check"
curl -X POST "$BASE_URL" \
-H "Content-Type: application/json" \
-d '{
  "source": "whatsapp",
  "guest_name": "Rahul Sharma",
  "message": "Is the villa available from April 20 to 24?",
  "timestamp": "2026-05-05T10:30:00Z",
  "booking_ref": "NIS-2024-0891",
  "property_id": "villa-b1"
}'

echo -e "\n\n2. Pricing Inquiry"
curl -X POST "$BASE_URL" \
-H "Content-Type: application/json" \
-d '{
  "source": "airbnb",
  "guest_name": "Anita Desai",
  "message": "How much for 2 extra guests?",
  "timestamp": "2026-05-05T11:00:00Z",
  "booking_ref": "NIS-2024-0891",
  "property_id": "villa-b1"
}'

echo -e "\n\n3. WiFi Password (Post-sales)"
curl -X POST "$BASE_URL" \
-H "Content-Type: application/json" \
-d '{
  "source": "whatsapp",
  "guest_name": "Rahul Sharma",
  "message": "What is the WiFi password?",
  "timestamp": "2026-05-13T14:00:00Z",
  "booking_ref": "NIS-2024-0891",
  "property_id": "villa-b1"
}'

echo -e "\n\n4. Maintenance Issue (Complaint)"
curl -X POST "$BASE_URL" \
-H "Content-Type: application/json" \
-d '{
  "source": "whatsapp",
  "guest_name": "Rahul Sharma",
  "message": "The water in the pool looks a bit cloudy.",
  "timestamp": "2026-05-13T15:30:00Z",
  "booking_ref": "NIS-2024-0891",
  "property_id": "villa-b1"
}'
