// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();

// Update: Allow your React app to send requests
app.use(cors({
  origin: "http://localhost:5173", // URL of your frontend
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());
app.use("/api", require("./routes/userRoutes"));

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
