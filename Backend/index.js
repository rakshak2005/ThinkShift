import dotenv from "dotenv"
dotenv.config()

import express from "express"
import cors from "cors"
import { GoogleGenerativeAI } from "@google/generative-ai"

const app = express()
app.use(cors())
app.use(express.json())

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash-lite",
  generationConfig: { responseMimeType: "application/json" }
})

app.post("/developed-thinking-ai", async (req, res) => {
  try {
    const { problem } = req.body

    if (!problem || problem.trim() === "") {
      return res.status(400).json({ error: "Invalid problem" })
    }

    const prompt = `
      You are an expert in public policy. 
      Analyze the following problem and provide a JSON object where the keys are exactly: 
      "Japan", "Germany", "Singapore", "Sweden", and "Switzerland".
      
      Each value must be an object containing:
      - "title": A short mindset-based title.
      - "solution": A 3-4 sentence specific solution.

      Problem: ${problem}
    `

    const result = await model.generateContent(prompt)
    const responseText = result.response.text()
    const structuredData = JSON.parse(responseText)

    res.json(structuredData)

  } catch (err) {
    console.error(err)
    if (err.status === 503) {
      return res.status(503).json({ error: "The AI is currently overloaded. Please try again in a few moments." })
    }
    res.status(500).json({ error: "AI service unavailable" })
  }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})