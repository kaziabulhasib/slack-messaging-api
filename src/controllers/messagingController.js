const { slackApi } = require("../config/slackConfig");

class MessagingController {
  async sendMessage(req, res) {
    try {
      const { channel_id, text, schedule_time, blocks } = req.body;

      if (!channel_id || !text) {
        return res.status(400).json({
          ok: false,
          error: "channel_id and text are required",
        });
      }

      const payload = {
        channel: channel_id,
        text: text,
      };

      if (schedule_time) {
        payload.post_at = Math.floor(new Date(schedule_time).getTime() / 1000);
      }

      if (blocks) {
        payload.blocks = blocks;
      }

      const response = await slackApi.post("/chat.postMessage", payload);
      res.json(response.data);
    } catch (error) {
      console.error("Send message error:", error);
      res.status(500).json({
        ok: false,
        error: error.response?.data?.error || error.message,
      });
    }
  }

  async retrieveMessage(req, res) {
    try {
      const { channel_id, message_ts } = req.query;

      if (!channel_id || !message_ts) {
        return res.status(400).json({
          ok: false,
          error: "channel_id and message_ts are required",
        });
      }

      const response = await slackApi.get("/conversations.history", {
        params: {
          channel: channel_id,
          latest: message_ts,
          inclusive: true,
          limit: 1,
        },
      });

      if (response.data.ok && response.data.messages.length > 0) {
        res.json({
          ok: true,
          message: response.data.messages[0],
        });
      } else {
        res.json({
          ok: false,
          error: "Message not found",
        });
      }
    } catch (error) {
      console.error("Retrieve message error:", error);
      res.status(500).json({
        ok: false,
        error: error.response?.data?.error || error.message,
      });
    }
  }

  async editMessage(req, res) {
    try {
      const { channel_id, message_ts, text, blocks } = req.body;

      if (!channel_id || !message_ts || !text) {
        return res.status(400).json({
          ok: false,
          error: "channel_id, message_ts, and text are required",
        });
      }

      const payload = {
        channel: channel_id,
        ts: message_ts,
        text: text,
      };

      if (blocks) {
        payload.blocks = blocks;
      }

      const response = await slackApi.post("/chat.update", payload);
      res.json(response.data);
    } catch (error) {
      console.error("Edit message error:", error);
      res.status(500).json({
        ok: false,
        error: error.response?.data?.error || error.message,
      });
    }
  }

  async deleteMessage(req, res) {
    try {
      const { channel_id, message_ts } = req.body;

      if (!channel_id || !message_ts) {
        return res.status(400).json({
          ok: false,
          error: "channel_id and message_ts are required",
        });
      }

      const response = await slackApi.post("/chat.delete", {
        channel: channel_id,
        ts: message_ts,
      });

      res.json(response.data);
    } catch (error) {
      console.error("Delete message error:", error);
      res.status(500).json({
        ok: false,
        error: error.response?.data?.error || error.message,
      });
    }
  }

  async listChannels(req, res) {
    try {
      const response = await slackApi.get("/conversations.list", {
        params: {
          types: "public_channel",
          limit: 100,
        },
      });

      res.json(response.data);
    } catch (error) {
      console.error("List channels error:", error);
      res.status(500).json({
        ok: false,
        error: error.response?.data?.error || error.message,
      });
    }
  }

  async getScheduledMessages(req, res) {
    try {
      const { channel_id } = req.query;

      const response = await slackApi.get("/chat.scheduledMessages.list", {
        params: {
          channel: channel_id,
        },
      });

      res.json(response.data);
    } catch (error) {
      console.error("Get scheduled messages error:", error);
      res.status(500).json({
        ok: false,
        error: error.response?.data?.error || error.message,
      });
    }
  }
}

module.exports = new MessagingController();