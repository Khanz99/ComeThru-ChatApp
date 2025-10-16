// =============================
// ComeThru Backend Server
// =============================
const express = require("express");
const http = require("http");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

let messages = [];

// Routes
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

app.post("/api/messages", (req, res) => {
  const { author, content } = req.body;

  if (!author || !content) {
    return res.status(400).json({ error: "Missing author or content" });
  }

  const newMessage = {
    id: Date.now(),
    author,
    content,
    time: new Date().toLocaleTimeString(),
  };

  messages.push(newMessage);
  console.log("💬 New message:", newMessage);

  res.json(newMessage);
});

const PORT = 5000; // Use port 5000 for safety
server.listen(PORT, () => console.log(`🚀 ComeThru backend running on port ${PORT}`));

