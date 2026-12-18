import { handleContact } from "../server/contact.js";

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

export default async function handler(req, res) {
  const result = await handleContact({
    method: req.method,
    headers: req.headers,
    env: process.env,
    body: req.body,
    ip: clientIp(req),
  });

  res.setHeader("Cache-Control", "no-store");
  res.status(result.status).json(result.body);
}
