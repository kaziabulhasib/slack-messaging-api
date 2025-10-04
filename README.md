# Slack Messaging API

## Setup
1. Clone repository
2. Run `npm install`
3. Copy `.env.example` to `.env`
4. Add your Slack bot token to `.env`
5. Run `npm start`

## API Endpoints
See the detailed examples in [`/examples/api-testing.md`](/examples/api-testing.md) for:

- `POST /api/messaging/send` - Send/schedule messages
- `GET /api/messaging/retrieve` - Retrieve messages
- `PUT /api/messaging/edit` - Edit messages
- `DELETE /api/messaging/delete` - Delete messages
- `GET /api/messaging/channels` - List channels

## Environment Variables
Create a `.env` file with:\
SLACK_BOT_TOKEN=your_bot_token_here


## Features Implemented
✅ Send messages  
✅ Retrieve messages  
✅ Edit messages  
✅ Delete messages  
✅ List channels  
✅ Schedule messages (code implemented, limited by Slack API)  