import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ VCASH Webhook Running");
});

app.post("/webhook", (req, res) => {
  console.log("📩 Incoming SMS:", req.body);

  const smsText = req.body.text || "";

  const amountMatch = smsText.match(/(\d+)/);

  let amount = null;
  if (amountMatch) amount = amountMatch[1];

  res.json({
    ok: true,
    received: smsText,
    amount: amount
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Running on port", PORT));
