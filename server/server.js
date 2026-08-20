const express = require("express");
const path = require("path");
const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "..")));

// Gemini client
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

console.log(
    "Gemini key loaded:",
    Boolean(process.env.GEMINI_API_KEY)
);
// AI explanation endpoint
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

        const explanation = response.text;

        res.json({
            explanation
        });

    } catch (error) {

        console.error("Gemini API error:", error);

        res.json({
            explanation:
                `Great work completing "${completedStep.title}"! ` +
                `"${nextStep.title}" comes next because it builds ` +
                `on the skills you have just learned.`
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});