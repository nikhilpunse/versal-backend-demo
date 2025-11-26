// index.js
require("dotenv").config();
const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

app.get("/data", (req, res) => {
  res.json({ message: "This is some data from the server." });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});