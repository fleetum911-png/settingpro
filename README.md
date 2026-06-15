# MongoDB Node Service

This is a separate Node.js service for the Settings Manager project. It connects to MongoDB and exposes CRUD APIs for settings.

## Folder

```text
settingsmanager/mongodb-node-service
```

## Install

```bash
cd /Users/kundan/Downloads/settingsmanager/mongodb-node-service
npm install
```

## Configure

Copy the example environment file:

```bash
cp .env.example .env
```

Default MongoDB connection:

```text
mongodb://127.0.0.1:27017/settingsmanager_mongo
```

Make sure MongoDB is running locally before starting this service.

## Run

```bash
npm start
```

For development with auto-restart:

```bash
npm run dev
```

The service runs at:

```text
http://localhost:5000
```

## APIs

Health:

```bash
curl http://localhost:5000/health
```

Create setting:

```bash
curl -X POST http://localhost:5000/api/mongo/settings \
  -H "Content-Type: application/json" \
  -d '{"keyName":"app.mode","value":"dark","group":"Application","owner":"Admin"}'
```

List settings:

```bash
curl http://localhost:5000/api/mongo/settings
```

Update setting:

```bash
curl -X PUT http://localhost:5000/api/mongo/settings/SETTING_ID \
  -H "Content-Type: application/json" \
  -d '{"value":"light"}'
```

Delete setting:

```bash
curl -X DELETE http://localhost:5000/api/mongo/settings/SETTING_ID
```
