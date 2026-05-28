export default async function handler(req, res) {
  // Only allow POST for webhook
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    // Ensure body exists and parse JSON (Next.js auto-parses, but safeguard)
    if (!req.body) {
      return res.status(400).json({ error: "Missing request body" });
    }

    console.log("Vapi webhook received:", req.body);

    // Optional: validate required fields here
    // if (!req.body.event || !req.body.callId) { ... }

    return res.status(200).json({
      success: true,
      message: "Webhook received"
    });
  } catch (error) {
    console.error("Webhook error:", error);
    return res.status(500).json({
      success: false,
      error: "Internal server error"
    });
  }
      }
