import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { Chatting } from "./LLM.js";

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // serve frontend

// API route for chatbot
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    const reply = await Chatting(message);
    res.json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
