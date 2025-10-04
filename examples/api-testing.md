# Slack Messaging API - Testing Examples

## Base URL

`http://localhost:3000/api/messaging`

## 1. Send Message

```http
POST /send
Content-Type: application/json

{
  "channel_id": "C1234567890",
  "text": "Hello from the API! 🚀"
}
```

## 2. Retrieve Message

```http
GET /retrieve?channel_id=C1234567890&message_ts=1234567890.123456

```

## 3. Edit Message

```http

PUT /edit
Content-Type: application/json

{
  "channel_id": "C1234567890",
  "message_ts": "1234567890.123456",
  "text": "This message was edited! ✏️"
}

```

## 4. Delete Message

```http

DELETE /delete
Content-Type: application/json

{
  "channel_id": "C1234567890",
  "message_ts": "1234567890.123456"
}
```

## 5.List Channels

```http
GET /channels
```

# Testing Notes

- Replace C1234567890 with your actual channel ID
- Use the ts value from send response for retrieve/edit/delete
- Make sure your bot is invited to the channel first
