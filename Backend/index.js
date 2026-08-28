import dotenv from "dotenv"
dotenv.config()

import express from "express"
import cors from "cors"
import { GoogleGenerativeAI } from "@google/generative-ai"

const app = express()
app.use(cors())
app.use(express.json())

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash-lite",
  generationConfig: { responseMimeType: "application/json" }
})

// Helper to sanitize & parse JSON response
async function generateJson(prompt) {
  const result = await model.generateContent(prompt)
  const text = result.response.text()
  return JSON.parse(text)
}

// 1. Problem Intelligence Engine: Problem DNA Extraction
app.post("/api/problem-dna", async (req, res) => {
  try {
    const { problem } = req.body
    if (!problem || !problem.trim()) {
      return res.status(400).json({ error: "Problem description is required" })
    }

    const prompt = `
      You are an elite Public Policy & Problem Intelligence Analyst.
      Analyze the following user input and decompose it into a structured Problem DNA.

      Problem statement: "${problem}"

      Output a JSON object with this exact structure:
      {
        "title": "A crisp, professional title for the core problem",
        "category": "e.g., Urban Mobility, Healthcare Economics, Energy Infrastructure, Personal Decision, etc.",
        "geography": "Identified geography or 'General / Cross-Regional'",
        "metrics": {
          "severity": number between 10 and 100,
          "complexity": number between 10 and 100,
          "urgency": number between 10 and 100,
          "economicImpactScore": number between 10 and 100
        },
        "stakeholders": ["list of 4-6 primary affected stakeholder groups or authorities"],
        "rootCauses": ["3-5 deep underlying root causes"],
        "symptoms": ["3-4 observable surface symptoms"],
        "constraints": ["3-4 key legal, financial, geographical or cultural constraints"],
        "economicImpact": "A 2-3 sentence assessment of the direct and indirect economic burden",
        "timeHorizon": "e.g., Immediate (0-1 yr), Medium-term (2-5 yrs), Decadal",
        "measurableKPIs": ["3-5 quantifiable KPIs to measure success/progress"]
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("Problem DNA Error:", err)
    res.status(500).json({ error: "Failed to extract Problem DNA" })
  }
})

// 2. Multi-Agent Reasoning Pipeline
app.post("/api/multi-agent-analyze", async (req, res) => {
  try {
    const { problem, problemDna } = req.body
    if (!problem || !problem.trim()) {
      return res.status(400).json({ error: "Problem is required" })
    }

    const prompt = `
      You are an orchestrator of a Multi-Agent Problem Intelligence Committee.
      Analyze this problem from distinct specialized agent perspectives.

      Problem: "${problem}"
      Context/DNA: ${JSON.stringify(problemDna || {})}

      Return a JSON object with this exact structure:
      {
        "agents": [
          {
            "name": "First Principles Analyst",
            "badge": "🔬",
            "thesis": "Core fundamental physics/incentive breakdown",
            "analysis": "2-3 sentences breaking down the foundational truth without assumptions"
          },
          {
            "name": "Country Policy Analyst",
            "badge": "🌐",
            "thesis": "Comparative international benchmark synthesis",
            "analysis": "2-3 sentences highlighting how top nations tackle this with systemic governance"
          },
          {
            "name": "Economist & Financial Strategist",
            "badge": "📊",
            "thesis": "Incentive alignment & capital efficiency",
            "analysis": "2-3 sentences on market mechanisms, externalities, and funding structures"
          },
          {
            "name": "Systems Architect",
            "badge": "⚙️",
            "thesis": "Feedback loops and network leverage",
            "analysis": "2-3 sentences on unintended consequences and systemic leverage points"
          },
          {
            "name": "Skeptic & Critic",
            "badge": "⚖️",
            "thesis": "Failure modes and implementation risks",
            "analysis": "2-3 sentences challenging naive optimism, political inertia, and corruption risks"
          }
        ],
        "judgeSynthesis": {
          "overallScore": number (60-95),
          "strategicConsensus": "Synthesized 3-sentence high-leverage strategic recommendation",
          "highestLeverageAction": "The single highest return-on-effort intervention",
          "biggestRisk": "The critical failure mode to safeguard against"
        }
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("Multi-Agent Error:", err)
    res.status(500).json({ error: "Multi-Agent analysis failed" })
  }
})

// 3. Country Intelligence & Country DNA (5 Countries)
app.post("/developed-thinking-ai", async (req, res) => {
  try {
    const { problem } = req.body
    if (!problem || !problem.trim()) {
      return res.status(400).json({ error: "Invalid problem" })
    }

    const prompt = `
      You are an expert in comparative public policy and national governance intelligence.
      Analyze the problem and produce a JSON object with keys exactly:
      "Japan", "Germany", "Singapore", "Sweden", and "Switzerland".

      Each country must have:
      {
        "title": "A short mindset/doctrine title (e.g. Kaizen & Transit-Oriented Discipline)",
        "governanceStyle": "e.g. Centralized Technocracy / Polycentric Federalism / Consensus Welfare",
        "strengths": ["2-3 key national strengths applied here"],
        "weaknesses": ["1-2 national bottlenecks or limitations"],
        "solution": "3-4 sentence comprehensive solution tailored to their institutional framework",
        "transferablePrinciples": [
          { "name": "Principle name", "description": "How this specific mechanism transfers to other environments" }
        ],
        "evidence": {
          "source": "e.g. World Bank / OECD / Ministry of Transport",
          "historicalCase": "A real-world project/policy precedent",
          "confidence": number between 75 and 98
        }
      }

      Problem: ${problem}
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("Country AI Error:", err)
    res.status(500).json({ error: "Country AI service unavailable" })
  }
})

// 4. "Adapt It To My City" Engine
app.post("/api/adapt-city", async (req, res) => {
  try {
    const { problem, country, state, city, budget, timeline, benchmarkCountry } = req.body

    const prompt = `
      You are an Urban Policy Adaptation & Implementation Engineer.
      Adapt the governance and infrastructure model of ${benchmarkCountry || "Singapore"} to solve the user's problem in the specific target jurisdiction.

      Problem: "${problem}"
      Target Location: ${city || "Bengaluru"}, ${state || "Karnataka"}, ${country || "India"}
      Budget Constraints: "${budget || "Moderate"}"
      Timeline: "${timeline || "2-3 Years"}"
      Benchmark Model: "${benchmarkCountry || "Singapore"}"

      Return JSON with structure:
      {
        "originalModel": {
          "country": "${benchmarkCountry || "Singapore"}",
          "coreMechanisms": ["3 core benchmark mechanisms"]
        },
        "localConstraints": {
          "jurisdictional": "Assessment of local legal/administrative constraints",
          "financial": "Assessment of budget feasibility",
          "social": "Public adoption & cultural hurdles"
        },
        "adaptedRoadmap": [
          {
            "phase": "Phase 1: 0-6 Months",
            "action": "Immediate tactical pilots & policy frameworks",
            "milestone": "Key deliverable"
          },
          {
            "phase": "Phase 2: 6-18 Months",
            "action": "Infrastructure scaling & operational rollout",
            "milestone": "Key deliverable"
          },
          {
            "phase": "Phase 3: 18-36 Months",
            "action": "Institutionalization & continuous feedback loops",
            "milestone": "Key deliverable"
          }
        ],
        "expectedOutcomes": {
          "estimatedCost": "Estimated budget bracket in local currency",
          "estimatedTimeline": "Real-world expected duration",
          "confidenceScore": number (50-95),
          "projectedImpact": ["3 specific quantifiable improvements"],
          "primaryRisks": ["2 critical local failure modes to mitigate"]
        }
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("City Adaptation Error:", err)
    res.status(500).json({ error: "Failed to adapt solution to city" })
  }
})

// 5. Dynamic AI Solution Simulator
app.post("/api/simulate-solution", async (req, res) => {
  try {
    const { problem, budgetLevel, govSupport, timelineYears, publicAcceptance } = req.body

    const prompt = `
      You are a Predictive Civic Dynamics Simulator.
      Simulate the impact of policy and infrastructure interventions for this problem given these interactive parameters:

      Problem: "${problem}"
      Parameters:
      - Budget Index (1-100): ${budgetLevel || 50}
      - Government Support (1-100): ${govSupport || 60}
      - Timeline Window (Years): ${timelineYears || 3}
      - Public Acceptance (1-100): ${publicAcceptance || 70}

      Return JSON with structure:
      {
        "simulationSummary": "2-3 sentence executive simulation summary",
        "impactMetrics": [
          { "label": "Primary Problem Relief", "value": "number with % (e.g. -24%)", "positive": true },
          { "label": "Carbon / Environmental Cost", "value": "number with % (e.g. -16%)", "positive": true },
          { "label": "Economic Productivity Boost", "value": "number with % (e.g. +18%)", "positive": true },
          { "label": "Public Satisfaction Index", "value": "number with % (e.g. +31%)", "positive": true }
        ],
        "costEstimate": "Projected capital expenditure estimate",
        "implementationWindow": "Estimated years based on current political/budget constraints",
        "confidence": number between 60 and 95,
        "bottlenecks": ["2 key bottlenecks preventing 100% resolution"],
        "sensitivities": "Which single slider parameter would unlock maximum upside"
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("Simulation Error:", err)
    res.status(500).json({ error: "Simulation failed" })
  }
})

// 6 & 9. Solution Battle Arena & AI Debate Room
app.post("/api/battle-arena", async (req, res) => {
  try {
    const { problem } = req.body
    if (!problem || !problem.trim()) {
      return res.status(400).json({ error: "Problem is required" })
    }

    const prompt = `
      You are an AI Strategy Referee & Debate Arena Engine.
      Generate 4 competing, viable solutions to the problem, orchestrate a multi-agent debate arguing their merits/flaws, and deliver a judged verdict.

      Problem: "${problem}"

      Return JSON with structure:
      {
        "solutions": [
          { "id": "A", "title": "Strategy A Name", "approach": "1-2 sentence core mechanism", "tag": "Infrastructure Heavy" },
          { "id": "B", "title": "Strategy B Name", "approach": "1-2 sentence core mechanism", "tag": "Pricing & Incentive" },
          { "id": "C", "title": "Strategy C Name", "approach": "1-2 sentence core mechanism", "tag": "Decentralization & Tech" },
          { "id": "D", "title": "Strategy D (Hybrid/Mixed)", "approach": "1-2 sentence blended strategy", "tag": "Synergistic Portfolio" }
        ],
        "debateRounds": [
          {
            "agent": "Economist",
            "avatar": "📊",
            "statement": "Argues economic efficiency, deadweight loss, and revenue generation of Strategy B vs A."
          },
          {
            "agent": "Urban Planner / Engineer",
            "avatar": "🏗️",
            "statement": "Counters with spatial bottlenecks, physical capacity, and feasibility of Strategy A vs C."
          },
          {
            "agent": "Citizen Advocate",
            "avatar": "👥",
            "statement": "Raises equity, affordability, and public acceptance concerns regarding Strategy B."
          },
          {
            "agent": "Skeptic / Realist",
            "avatar": "🔍",
            "statement": "Points out enforcement loopholes and administrative failure modes."
          }
        ],
        "finalVerdict": {
          "winningStrategyId": "D",
          "winningStrategyTitle": "Name of winning strategy",
          "overallScore": number (80-96),
          "rationale": "3 sentence judgment explaining why the winner balances speed, cost, equity, and resilience",
          "tradeoffs": "Key sacrifices accepted in this choice"
        }
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("Battle Arena Error:", err)
    res.status(500).json({ error: "Battle Arena failed" })
  }
})

// 7. First Principles & Problem Reframing
app.post("/api/first-principles", async (req, res) => {
  try {
    const { problem } = req.body
    if (!problem || !problem.trim()) {
      return res.status(400).json({ error: "Problem is required" })
    }

    const prompt = `
      You are a First Principles & Systems Thinking Master.
      Deconstruct the problem using 5-Whys, Inversion Thinking, and Systems Dynamics.

      Problem: "${problem}"

      Return JSON with structure:
      {
        "fiveWhys": [
          { "level": 1, "why": "Surface Level Why", "insight": "Direct observation" },
          { "level": 2, "why": "Mechanistic Why", "insight": "Operational bottleneck" },
          { "level": 3, "why": "Incentive / Resource Why", "insight": "Economic or policy misalignment" },
          { "level": 4, "why": "Institutional Why", "insight": "Structural or governance root cause" },
          { "level": 5, "why": "Foundational Truth / First Principle", "insight": "The irreducible law or base reality" }
        ],
        "inversion": {
          "antiGoal": "What would guarantee that this problem becomes 10x worse?",
          "destructiveActions": [
            "Destructive action 1 (and why it teaches us what to avoid)",
            "Destructive action 2",
            "Destructive action 3"
          ],
          "inversionRule": "Core counter-intuitive protective rule derived from inversion"
        },
        "systemsLoops": [
          { "from": "Node A (e.g. Infrastructure Gap)", "to": "Node B (Congestion)", "relationship": "reinforcing / compounding" },
          { "from": "Node B (Congestion)", "to": "Node C (Travel Time & Fuel Waste)", "relationship": "reinforcing" },
          { "from": "Node C (Economic Friction)", "to": "Node D (Decreased Tax Base)", "relationship": "feedback loop" },
          { "from": "Node D (Decreased Tax Base)", "to": "Node A (Infrastructure Gap)", "relationship": "vicious cycle" }
        ],
        "breakthroughReframing": "A bold reframed question that shifts the paradigm entirely"
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("First Principles Error:", err)
    res.status(500).json({ error: "First Principles engine failed" })
  }
})

// 8. High-Leverage Mindset & Mental Models
app.post("/api/mental-models", async (req, res) => {
  try {
    const { problem, persona } = req.body

    const prompt = `
      You are a Master Strategist applying high-leverage mental models.
      Analyze the problem through the lens of a "${persona || "Founder & Systems Architect"}".

      Problem: "${problem}"
      Selected Persona: "${persona || "Founder"}"

      Return JSON with structure:
      {
        "persona": "${persona || "Founder"}",
        "mindsetCore": "One powerful paragraph defining how this persona cuts through noise to find exponential leverage",
        "appliedModels": [
          {
            "modelName": "Asymmetric Upside & Convexity",
            "description": "How to structure solutions where downside is capped and upside is exponential",
            "application": "Concrete application to this problem"
          },
          {
            "modelName": "80/20 Leverage & Bottleneck Theory (TOC)",
            "description": "Identifying the single 20% constraint dictating 80% of system performance",
            "application": "Concrete application to this problem"
          },
          {
            "modelName": "Incentive Alignment & Game Theory",
            "description": "Aligning payoffs so self-interest drives the desired global outcome",
            "application": "Concrete application to this problem"
          },
          {
            "modelName": "Zero-Based Thinking",
            "description": "If we started from scratch today with current tech, how would this be built?",
            "application": "Concrete application to this problem"
          }
        ],
        "unfairAdvantagePlaybook": ["3 actionable unconventional high-leverage steps to take"]
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("Mental Models Error:", err)
    res.status(500).json({ error: "Mental Models analysis failed" })
  }
})

// 13. Personal Decision Solver
app.post("/api/personal-decision", async (req, res) => {
  try {
    const { decisionProblem, options, constraints } = req.body

    const prompt = `
      You are an Executive Decision Scientist & Personal Problem Strategist.
      Deconstruct the user's personal/career decision using multi-lens scoring, risk assessment, and decision matrices.

      Decision / Dilemma: "${decisionProblem}"
      Options Considered: "${options || "Option A vs Option B"}"
      Personal Constraints/Values: "${constraints || "Not specified"}"

      Return JSON with structure:
      {
        "decisionTitle": "Crisp decision summary",
        "scores": {
          "careerGrowth": number (30-99),
          "financialUpside": number (30-99),
          "learningVelocity": number (30-99),
          "riskTolerance": number (30-99),
          "workLifeHarmony": number (30-99),
          "overallScore": number (50-98)
        },
        "lensAnalysis": [
          { "lens": "Career & Compounding", "verdict": "2-3 sentences on 5-year trajectory" },
          { "lens": "Financial & Optionality", "verdict": "2-3 sentences on risk/reward asymmetry" },
          { "lens": "Regret Minimization (Jeff Bezos Framework)", "verdict": "Looking back at age 80, which path minimizes deep regret?" },
          { "lens": "Worst-Case Downside (Stoic Premeditatio Malorum)", "verdict": "The absolute worst outcome and how reversible it is" }
        ],
        "recommendation": {
          "action": "Definitive recommendation (e.g. Accept, Pivot, Negotiate)",
          "confidence": number (60-95),
          "criticalNextStep": "The immediate 48-hour experiment or validation step before full commitment"
        }
      }
    `
    const data = await generateJson(prompt)
    res.json(data)
  } catch (err) {
    console.error("Personal Decision Error:", err)
    res.status(500).json({ error: "Personal Decision analysis failed" })
  }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`ThinkShift Intelligence Server running on port ${PORT}`)
})