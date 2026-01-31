const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const logger = require("./middleware/logger");
const authenticate = require("./middleware/authenticate");

const app = express();
app.use(express.json());

// Logging middleware applied globally
app.use(logger);

// Root route (optional)
app.get("/", (req, res) => {
  res.send("Welcome to the backend-middleware project!");
});

// Public route
app.get("/public", (req, res) => {
  res.send("This is a public route accessible by anyone.");
});

// Protected route
app.get("/protected", authenticate, (req, res) => {
  res.send("This is a protected route. You are authorized!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
