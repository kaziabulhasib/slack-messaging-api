require("dotenv").config();
const express = require("express");
const cors = require("cors");
// const messagingRoutes = require('./src/routes/messagingRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// app.use("/api/messaging", messagingRoutes);

app.get("/", (req, res) => {
  res.json({
    status: "OK",
    message: "Slack Messaging API is running",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Slack Messaging API running on port ${PORT}`);
});
