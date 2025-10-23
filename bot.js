let botActive = false; // In-memory status

export default function handler(req, res) {
  if (req.method === "GET") {
    // Return current status
    return res.status(200).json({ active: botActive });
  }

  if (req.method === "POST") {
    const { active } = req.body;
    botActive = active;
    return res.status(200).json({
      active: botActive,
      message: botActive ? "Bot started ✅" : "Bot stopped ❌",
    });
  }

  return res.status(405).json({ error: "Method not allowed" });
}
