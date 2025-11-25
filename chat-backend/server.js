const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
app.use(express.json());

let messages = [];

app.post("/send", (req, res) => {
  const { user, text } = req.body;
  messages.push({ user, text });
  res.json({ message: "Message sent", messages });
});

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.listen(4000, () => console.log("Backend API running on port 4000"));