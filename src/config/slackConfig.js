const axios = require("axios");

const SLACK_BOT_TOKEN = process.env.SLACK_BOT_TOKEN;

if (!SLACK_BOT_TOKEN) {
  throw new Error("SLACK_BOT_TOKEN is required in environment variables");
}

const slackApi = axios.create({
  baseURL: "https://slack.com/api",
  headers: {
    Authorization: `Bearer ${SLACK_BOT_TOKEN}`,
    "Content-Type": "application/json",
  },
});

module.exports = { slackApi, SLACK_BOT_TOKEN };
