import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "STD API is running" });
  });

  // AI Routine Endpoint
  app.post("/api/generate-routine", async (req, res) => {
    try {
      const { studentData } = req.body;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `
          As an elite HSC Science Coach for Bangladeshi students, generate a highly optimized daily study routine.
          
          Student Data:
          - Subjects: ${JSON.stringify(studentData.subjects)}
          - Target: ${studentData.targetGoal}
          - Current Status: ${studentData.status}
          
          Structure the routine with:
          1. Subject, Chapter, and specific Subtopics.
          2. Estimated duration for each block.
          3. Type of session: "Deep Study", "Practice (MCQ/CQ)", or "Revision".
          
          Format the output strictly as a JSON object with a 'tasks' array.
        `,
      });

      const text = response.text;
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      const routine = jsonMatch ? JSON.parse(jsonMatch[0]) : { tasks: [] };

      res.json({ success: true, routine });
    } catch (error) {
      console.error("AI Routine Generation Failed:", error);
      res.status(500).json({ success: false, error: "AI Engine stalled." });
    }
  });

  // Load environment variables for the server
  // (SDK initialized at top level of function)

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
