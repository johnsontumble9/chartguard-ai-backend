import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: "50mb" }));

const openai = new OpenAI({
  apiKey: "PASTE_YOUR_OPENAI_API_KEY_HERE"
});

app.post("/analyze", async (req, res) => {
  try {
    const { image, timeframe, tradeType } = req.body;

    const response = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: `
You are a professional Indian stock & options trader.
Analyze the chart screenshot.
Use multi-confirmation logic:
1. Trend
2. Breakout structure
3. Volume
4. Fake breakout detection
5. Option suitability

Give FINAL clear answer only.
`
        },
        {
          role: "user",
          content: [
            { type: "text", text: `Timeframe: ${timeframe}, Trade Type: ${tradeType}` },
            { type: "image_url", image_url: { url: image } }
          ]
        }
      ]
    });

    res.json({
      result: response.choices[0].message.content
    });

  } catch (e) {
    res.json({ result: "AI error or API key issue" });
  }
});

app.listen(5000, () => {
  console.log("ChartGuard AI backend running on port 5000");
});
