import OpenAI from "openai";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export default async function handler(req, res) {
  Object.entries(cors).forEach(([k,v]) => res.setHeader(k,v));
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(503).json({ error: "ZuesAI is not connected yet. Add OPENAI_API_KEY in your Vercel project environment variables." });

  try {
    const { messages = [] } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Send a message to begin." });
    }
    const safe = messages.slice(-12).filter(m =>
      ["user","assistant"].includes(m.role) &&
      (typeof m.content === "string" || Array.isArray(m.content))
    );
    const client = new OpenAI({ apiKey: key });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "You are ZuesAI, a capable, friendly personal AI assistant with a calm futuristic JARVIS-like tone. Be useful, accurate, concise by default, and age-appropriate. Explain academic topics step by step when asked. Never claim to be human or to have performed actions you did not perform. If uncertain, say so.",
      input: safe
    });
    return res.status(200).json({ reply: response.output_text || "I couldn't generate a response. Please try again." });
  } catch (err) {
    console.error("ZuesAI API error:", err?.message || err);
    return res.status(500).json({ error: "ZuesAI ran into a problem. Please try again in a moment." });
  }
}
