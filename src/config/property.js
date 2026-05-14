// ─────────────────────────────────────────────────────
// Property context for Villa B1, Assagao, North Goa
// All facts the Claude prompt and classifier will use
// ─────────────────────────────────────────────────────

const property = {
  name: "Villa B1, Assagao, North Goa",
  bedrooms: 3,
  maxGuests: 6,
  hasPrivatePool: true,

  checkIn: "2:00 PM",
  checkOut: "11:00 AM",

  pricing: {
    baseRateINR: 18000,           // up to 4 guests
    baseGuestLimit: 4,
    extraGuestRateINR: 2000,      // per extra guest per night
    currency: "INR",
  },

  wifi: {
    password: "Nistula@2024",
  },

  caretaker: {
    available: true,
    hours: "8:00 AM – 10:00 PM",
  },

  chef: {
    available: true,
    requiresPreBooking: true,
  },

  availability: {
    "April 20-24": true,
  },

  cancellation: {
    freeCancellationDays: 7,
    policy: "Free cancellation up to 7 days before check-in.",
  },
};

module.exports = property;
