const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(path.join(__dirname, "..")));

const { GoogleGenAI } = require("@google/genai");

const apiKey = process.env.GEMINI_API_KEY;

console.log("Gemini key loaded:", Boolean(apiKey));

if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from environment variables");
}

const ai = new GoogleGenAI({
    apiKey: apiKey.trim()
});

app.post("/api/explain", async (req, res) => {
    const { goal, completedStep, nextStep } = req.body;

    console.log("AI request received:", {
        goal,
        completedStep: completedStep?.title,
        nextStep: nextStep?.title
    });

    if (!completedStep || !nextStep) {
        return res.status(400).json({
            explanation: "Complete the current step to continue."
        });
    }

    try {
        const prompt = `
You are a Microsoft learning guide.

The learner's goal is:
${goal}

They just completed:
${completedStep.title}

Their next learning step is:
${nextStep.title}

Explain briefly why the next step is a logical progression.

Rules:
- Be encouraging.
- Be beginner-friendly.
- Be practical.
- Do not invent prerequisites.
- Do not invent certifications.
- Keep the response under 80 words.
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: prompt
        });

        console.log("Gemini response received");

        res.json({
            explanation: response.text
        });

    } catch (error) {
        console.error("========== GEMINI ERROR ==========");
        console.error(error);
        console.error("==================================");

        res.status(500).json({
            error: "Gemini API request failed",
            details: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});