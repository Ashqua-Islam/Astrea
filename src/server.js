console.log("===== SERVER FILE STARTED =====");

const dotenv = require("dotenv");
dotenv.config();

console.log("dotenv loaded");

const app = require("./app");
console.log("app imported");

const connectDB = require("./config/db");
console.log("db imported");

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  console.log("Calling connectDB...");

  await connectDB();

  console.log("Connected! Starting Express...");

  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

startServer();