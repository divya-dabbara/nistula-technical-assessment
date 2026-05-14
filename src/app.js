const express = require("express");
const webhookRouter = require("./routes/webhook.routes");
const errorHandler = require("./middleware/errorHandler");
const requestLogger = require("./middleware/requestLogger");

const app = express();

// ── Middleware ──────────────────────────────────────
app.use(express.json());
app.use(requestLogger);

// ── Routes ──────────────────────────────────────────
app.use("/webhook", webhookRouter);

// ── Health check ────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Nistula Guest Messaging API is running." });
});

// ── 404 catch-all ───────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: "Route not found." });
});

// ── Global error handler ─────────────────────────────
app.use(errorHandler);

module.exports = app;
