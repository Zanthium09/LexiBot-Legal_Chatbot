const { OpenAI } = require("openai");

// 🔴 Paste your Hugging Face token here
const client = new OpenAI({
  baseURL: "https://router.huggingface.co/v1",
  apiKey: process.env.HUGGINGFACE_API_KEY,
});

async function testHF() {
  try {
    const completion = await client.chat.completions.create({
      model: "moonshotai/Kimi-K2-Instruct-0905",
      messages: [
        {
          role: "user",
          content: "Generate a list of 10 interesting facts about space.",
        },
      ],
    });

    console.log("✅ API Key is working!");
    console.log(completion.choices[0].message.content);

  } catch (error) {
    console.log("❌ API Key is NOT working");

    if (error.status === 401) {
      console.log("Reason: Invalid API Key");
    } else if (error.status === 429) {
      console.log("Reason: Rate limit / quota exceeded");
    } else {
      console.log("Full Error:", error.message);
    }
  }
}

testHF();