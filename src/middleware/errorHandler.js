// ─────────────────────────────────────────────────────────────
// Global Error Handler Middleware
// Catches any error passed via next(error) in the app
// ─────────────────────────────────────────────────────────────

function errorHandler(err, req, res, next) { // eslint-disable-line no-unused-vars
  console.error(`[ERROR] ${err.message}`);

  // Handle axios errors from Claude API calls
  if (err.isAxiosError) {
    const status = err.response ? err.response.status : 503;
    const message =
      err.response && err.response.data && err.response.data.error
        ? err.response.data.error.message
        : "Failed to reach Claude API. Please try again.";

    return res.status(status).json({
      error: "Claude API Error",
      message,
    });
  }

  // Generic server error
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: "Internal Server Error",
    message: err.message || "Something went wrong. Please try again.",
  });
}

module.exports = errorHandler;
