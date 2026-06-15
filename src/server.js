require("dotenv").config();

const cors = require("cors");
const express = require("express");
const connectDatabase = require("./db");
const settingsRoutes = require("./routes/settingsRoutes");

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "mongodb-node-service",
    database: "mongodb",
  });
});

app.use("/api/mongo/settings", settingsRoutes);

app.use((error, req, res, next) => {
  if (error.code === 11000) {
    return res.status(409).json({ message: "Setting key already exists" });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({ message: error.message });
  }

  console.error(error);
  res.status(500).json({ message: "Server error" });
});

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`MongoDB Node service running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB", error);
    process.exit(1);
  });
