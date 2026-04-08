import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { connectToDatabase } from "./db.js";
import { ContactMessage } from "./models/ContactMessage.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", async (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    await connectToDatabase(process.env.MONGODB_URI);

    const savedMessage = await ContactMessage.create({
      name,
      email,
      message
    });

    return res.status(201).json({
      success: true,
      message: "Message saved successfully.",
      id: savedMessage._id
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message || "Failed to save contact message."
    });
  }
});

app.listen(port, () => {
  console.log(`API server running on http://localhost:${port}`);
});
