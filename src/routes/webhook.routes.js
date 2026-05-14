const express = require("express");
const router = express.Router();
const webhookController = require("../controllers/webhook.controller");

// POST /webhook/message
router.post("/message", webhookController.handleMessage);

module.exports = router;
