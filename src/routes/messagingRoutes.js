const express = require("express");
const messagingController = require("../controllers/messagingController.js");

const router = express.Router();

// API Endpoints
router.post("/send", messagingController.sendMessage.bind(messagingController));
router.get(
  "/retrieve",
  messagingController.retrieveMessage.bind(messagingController)
);
router.put("/edit", messagingController.editMessage.bind(messagingController));
router.delete(
  "/delete",
  messagingController.deleteMessage.bind(messagingController)
);
router.get(
  "/channels",
  messagingController.listChannels.bind(messagingController)
);
// ADD THIS LINE ↓
router.get(
  "/scheduled",
  messagingController.getScheduledMessages.bind(messagingController)
);

// API Documentation endpoint
router.get("/docs", (req, res) => {
  res.json({
    message: "Slack Messaging API Documentation",
    endpoints: {
      "POST /api/messaging/send": {
        description: "Send or schedule a message",
        body: {
          channel_id: "string (required)",
          text: "string (required)",
          schedule_time: "string (optional - ISO format)",
          blocks: "array (optional - for rich formatting)",
        },
      },
      "GET /api/messaging/retrieve": {
        description: "Retrieve a message",
        query: {
          channel_id: "string (required)",
          message_ts: "string (required)",
        },
      },
      "PUT /api/messaging/edit": {
        description: "Edit a message",
        body: {
          channel_id: "string (required)",
          message_ts: "string (required)",
          text: "string (required)",
          blocks: "array (optional)",
        },
      },
      "DELETE /api/messaging/delete": {
        description: "Delete a message",
        body: {
          channel_id: "string (required)",
          message_ts: "string (required)",
        },
      },
      "GET /api/messaging/channels": {
        description: "List all public channels",
      },
      // ADD THIS DOCUMENTATION ↓
      "GET /api/messaging/scheduled": {
        description: "Get scheduled messages",
        query: {
          channel_id: "string (required)",
        },
      },
    },
  });
});

module.exports = router;
