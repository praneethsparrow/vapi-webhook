export default async function handler(req, res) {
  if (req.method === "POST") {
    const body = req.body;

    console.log("Vapi webhook:", body);

    return res.status(200).json({
      success: true,
      message: "Webhook received"
    });
  }

  res.status(200).send("Vapi webhook is running");
}
