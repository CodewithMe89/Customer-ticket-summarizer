import express from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json());

// Matches GEMINI_API_KEY in .env (all uppercase)
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.get('/api/health', (req, res) => {
    res.send('LLM work well');
});

app.post('/api/summarize', async (req, res) => {
    try {
        const { text } = req.body;

        if (!text) {
            return res.status(400).json({
                error: "Please provide 'text' in the request body."
            });
        }

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: `Summarize the following customer support ticket into 2 short bullet points with an urgency level (Low/Medium/High):\n\n${text}`
        });

        res.json({
            summary: response.text,
            usage: response.usageMetadata,
        });
    } catch (err) {
        console.log('LLM Error:', err);
        res.status(500).json({ error: 'Failed to generate summary' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`LLM server running on http://localhost:${PORT}`);
});