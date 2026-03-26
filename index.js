import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:"AIzaSyDWmloxmAy_1uEFPv4Fn2KLqZwsC-BNHXE"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
        {
            role:"user",
            parts: [{text:"what is my name"}]
        },
        {
            role:"model",
            parts:[{text:"I don’t know your name yet! As an AI, I don’t have access to your personal information or identity unless you tell me.What would you like me to call you?"}]
        },
        {
            role:"user",
            parts:[{text:"my name is akash sehgal"}]
        },
        {
            role:"user",
            parts: [{text:"what is my name"}]
        }
    ],
  });
  console.log(response.text);
}

await main();