import { handleDemo } from "./_lib/demo-ia-core.js";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "metodo" });
  }
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = null;
    }
  }
  const ip =
    String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "anon";
  const result = await handleDemo({
    body,
    ip,
    origin: req.headers.origin || req.headers.referer,
    apiKey: process.env.DEEPSEEK_API_KEY,
  });
  return res.status(result.status).json(result.body);
}
