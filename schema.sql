-- ─────────────────────────────────────────────────────────────
-- Database Schema for Nistula Guest Messaging System
-- Target: PostgreSQL
-- ─────────────────────────────────────────────────────────────

-- 1. Guests Table
-- Stores core guest identity.
CREATE TABLE guests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Reservations Table
-- Connects guests to specific stays.
CREATE TABLE reservations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
    booking_reference VARCHAR(100) UNIQUE NOT NULL, -- e.g., 'NIS-2024-0891'
    property_id VARCHAR(100) NOT NULL,              -- e.g., 'villa-b1'
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'confirmed',         -- confirmed, cancelled, stayed
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Conversations Table
-- Groups messages into a single thread (e.g., per guest per stay).
CREATE TABLE conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guest_id UUID REFERENCES guests(id) ON DELETE SET NULL,
    reservation_id UUID REFERENCES reservations(id) ON DELETE SET NULL,
    platform VARCHAR(50) NOT NULL,                  -- whatsapp, airbnb, email
    status VARCHAR(50) DEFAULT 'active',            -- active, closed, pending_human
    last_message_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Messages Table
-- Stores the actual content and AI metadata.
CREATE TABLE messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
    sender_type VARCHAR(20) NOT NULL,               -- guest, ai, human_agent
    content TEXT NOT NULL,                          -- the actual text message
    
    -- AI Metadata (Audit Trail)
    query_type VARCHAR(50),                         -- pre_sales_availability, complaint, etc.
    confidence_score DECIMAL(3, 2),                 -- e.g., 0.95
    action_taken VARCHAR(50),                       -- auto_send, review, escalate
    message_id_uuid UUID UNIQUE,                    -- the UUID returned in API response
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Indexes for Performance
CREATE INDEX idx_reservations_ref ON reservations(booking_reference);
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_conversations_guest ON conversations(guest_id);

-- ─────────────────────────────────────────────────────────────
-- Design Choices Summary:
-- 1. UUIDs: Used for all primary keys to ensure global uniqueness and prevent ID enumeration.
-- 2. Normalized Structure: Separation of Guests, Reservations, and Conversations allows for 
--    tracking multiple stays for the same guest over time.
-- 3. Audit Trail: The 'messages' table captures the AI's internal reasoning (type, score, action) 
--    which is crucial for debugging and training the model further.
-- 4. Foreign Keys: Cascading deletes ensure that if a conversation is removed, its messages go too,
--    while guest data is preserved unless explicitly deleted.
-- ─────────────────────────────────────────────────────────────
