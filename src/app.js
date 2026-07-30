const express = require("express");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.send("🚀 Astrea Backend Running");
});

const sosRoutes = require("./routes/sosRoutes");

app.use("/api/sos", sosRoutes);

module.exports = app;