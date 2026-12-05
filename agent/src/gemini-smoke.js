
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("ERROR: GEMINI_API_KEY is not configured.");
  process.exit(1);
}

const ai = new GoogleGenAI({
  apiKey
});

const MODEL = "gemini-3.8-flash";

async function main() {
  try {
    console.log("Connecting to Gemini...");

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: `
        You are the AI brain of a self-healing DevOps platform.

        Explain in simple terms how you would investigate a Kubernetes
        pod in CrashLoopBackOff status.

        Do not execute any commands.
        Give an investigation plan only.
      `
    });

    console.log("\n========== GEMINI DEVOPS AI ==========\n");
    console.log(response.text);
  } catch (error) {
    console.error("Gemini request failed:");

    console.error(error.message);

    process.exitCode = 1;
  }
}

main();

