require("dotenv").config();
const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`\n🏡  Nistula Guest Messaging Backend`);
  console.log(`🚀  Server running on http://localhost:${PORT}`);
  console.log(`📬  Webhook endpoint: POST /webhook/message\n`);
});
