import "dotenv/config";
import express from "express";
import cors from "cors";
import pg from "pg";

const app = express();
app.use(cors());
app.use(express.json({ limit: "8kb" }));
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
await pool.query(
  `CREATE TABLE IF NOT EXISTS ask_messages (id BIGSERIAL PRIMARY KEY, question TEXT NOT NULL, answer TEXT NOT NULL, language VARCHAR(12), created_at TIMESTAMPTZ NOT NULL DEFAULT now())`
);
await pool.query(
  `CREATE TABLE IF NOT EXISTS approved_answers (id BIGSERIAL PRIMARY KEY, keywords TEXT[] NOT NULL, answer TEXT NOT NULL, source TEXT)`
);
app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ ok: true });
  } catch {
    res.status(503).json({ ok: false });
  }
});
app.post("/api/ask", async (req, res) => {
  const question =
    typeof req.body?.question === "string"
      ? req.body.question.trim().slice(0, 1200)
      : "";
  if (!question) return res.status(400).json({ error: "Question is required" });
  let answer,
    source,
    fallback = false;
  if (process.env.ANSWER_API_KEY && process.env.ANSWER_API_URL) {
    try {
      const geminiUrl = process.env.ANSWER_API_URL.replace(/\/$/, "");
      const response = await fetch(geminiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.ANSWER_API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are EnatGuide, a careful educational assistant about gender-based violence prevention and support. Reply in the user's language (${
                    (req.get("Accept-Language") || "en").split(",")[0]
                  }). Be brief, respectful, and trauma-informed. Do not ask for identifying details. Do not give legal or medical certainty. For immediate danger, say to contact local emergency services or a trusted responsible adult. If unsure, say so.\n\nQuestion: ${question}`,
                },
              ],
            },
          ],
        }),
      });
      if (!response.ok) {
        const detail = await response.text();
        console.error(
          "Gemini API error:",
          response.status,
          detail.slice(0, 500)
        );
        throw new Error(`Gemini API returned ${response.status}`);
      }
      const data = await response.json();
      answer = data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("\n")
        .trim();
      if (typeof answer !== "string" || !answer.trim())
        throw new Error("Invalid provider response");
      source = "Gemini AI";
    } catch (error) {
      return res
        .status(502)
        .json({ error: "Answer provider unavailable", detail: error.message });
    }
  } else {
    const result = await pool.query(
      "SELECT answer, source FROM approved_answers WHERE $1 ILIKE ANY(keywords) LIMIT 1",
      [question]
    );
    if (result.rowCount) ({ answer, source } = result.rows[0]);
    else {
      answer =
        "I could not find a reviewed answer for that question. Please visit the support page or ask a trusted adult or qualified local service.";
      fallback = true;
    }
  }
  await pool.query(
    "INSERT INTO ask_messages(question,answer,language) VALUES($1,$2,$3)",
    [question, answer, (req.get("Accept-Language") || "en").slice(0, 12)]
  );
  res.json({ answer, source, fallback });
});
const port = Number(process.env.PORT || 3001);
app.listen(port, () => console.log(`API listening on ${port}`));
