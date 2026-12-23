
import express from "express";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";
import { z } from "zod";

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

function getGeminiClient() {
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

const requestSchema = z.object({
  request: z.string().trim().min(20).max(12000),
});

const resultSchema = z.object({
  confirmedRequirements: z.array(z.object({
    requirement: z.string(),
    sourceQuote: z.string(),
    interpretation: z.string(),
    unresolvedDetails: z.array(z.string()),
  })),
  unclearStatements: z.array(z.object({
    text: z.string(),
    whyUnclear: z.string(),
  })),
  missingDecisions: z.array(z.object({
    decision: z.string(),
    whyNeeded: z.string(),
  })),
  assumptions: z.array(z.object({
    possibility: z.string(),
    reason: z.string(),
    confirmed: z.boolean(),
  })),
  clarificationQuestions: z.array(z.object({
    question: z.string(),
    priority: z.enum(["High", "Medium", "Low"]),
    relatedTo: z.string(),
  })),
  deliverables: z.array(z.string()),
  acceptanceCriteria: z.array(z.string()),
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "EXIGO backend is running"
  });
});

app.post("/api/analyze", async (req, res) => {
  try {
    const validation = requestSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        error: "Please provide a request containing 20 to 12000 characters.",
      });
    }

    const originalRequest = validation.data.request;

    const response = await getGeminiClient().models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
You are EXIGO, an evidence-focused project requirement analyst.

Analyze this client request:

<client_request>
${originalRequest}
</client_request>

Return ONLY valid JSON with these exact fields:
{
  "confirmedRequirements": [
    {
      "requirement": "string",
      "sourceQuote": "exact quote copied from the client request",
      "interpretation": "string",
      "unresolvedDetails": ["string"]
    }
  ],
  "unclearStatements": [
    { "text": "string", "whyUnclear": "string" }
  ],
  "missingDecisions": [
    { "decision": "string", "whyNeeded": "string" }
  ],
  "assumptions": [
    {
      "possibility": "string",
      "reason": "string",
      "confirmed": false
    }
  ],
  "clarificationQuestions": [
    {
      "question": "string",
      "priority": "High",
      "relatedTo": "string"
    }
  ],
  "deliverables": ["string"],
  "acceptanceCriteria": ["string"]
}

IMPORTANT RULES:
1. Only explicitly stated requirements are confirmed.
2. Every sourceQuote MUST be copied exactly from the original request.
3. Never invent requirements, deadlines, budgets or features.
4. Unclear words like "modern", "quickly", and "user-friendly" need clarification.
5. Missing information must never be presented as confirmed.
6. All assumptions must have confirmed set to false.
7. Generate useful, specific questions for the client.
8. If information is insufficient, say so rather than guessing.
`,
    });

    const rawText = response.text;

    if (!rawText) {
      throw new Error("Gemini returned an empty response.");
    }

    const cleaned = rawText
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    const parsed = JSON.parse(cleaned);
    const result = resultSchema.parse(parsed);

    // Verify every confirmed requirement against the original request.
    const verified = [];
    const unverified = [];

    for (const item of result.confirmedRequirements) {
      if (
        item.sourceQuote &&
        originalRequest.includes(item.sourceQuote)
      ) {
        verified.push(item);
      } else {
        unverified.push({
          possibility: item.requirement,
          reason: "The AI could not verify an exact source quote.",
          confirmed: false,
        });
      }
    }

    result.confirmedRequirements = verified;
    result.assumptions.push(...unverified);

    res.json({
      success: true,
      analysis: result,
    });

  } catch (error) {
    console.error("Analysis error:", error instanceof Error ? error.name : "Unknown error");

    res.status(500).json({
      error: "Unable to analyze the request. Please try again.",
    });
  }
});
const finalizeSchema = z.object({
  request: z.string().trim().min(20).max(12000),
  analysis: z.object({
    confirmedRequirements: z.array(z.any()),
    clarificationQuestions: z.array(z.any()),
    assumptions: z.array(z.any()),
  }),
  answers: z.array(z.object({
    question: z.string(),
    answer: z.string(),
  })),
});

app.post("/api/finalize", async (req, res) => {
  try {
    const validation = finalizeSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        error: "Invalid clarification data.",
      });
    }

    const { request, analysis, answers } = validation.data;

    const response = await getGeminiClient().models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
You are EXIGO, a project scope finalization assistant.

Original client request:
${request}

Initial analysis:
${JSON.stringify(analysis)}

Client clarification answers:
${JSON.stringify(answers)}

Create a final project brief using ONLY information from the original
request and explicit client answers.

Rules:
1. Never treat an unanswered question as confirmed.
2. Never convert an assumption into a confirmed requirement.
3. Clearly identify unresolved questions.
4. Do not invent features, deadlines or budgets.

Return ONLY valid JSON:
{
  "finalRequirements": ["string"],
  "scopeInclusions": ["string"],
  "scopeExclusions": ["string"],
  "deliverables": ["string"],
  "acceptanceCriteria": ["string"],
  "remainingQuestions": ["string"],
  "unverifiedAssumptions": ["string"]
}
`,
    });

    const rawText = response.text;

    if (!rawText) {
      throw new Error("Gemini returned an empty response.");
    }

    const cleaned = rawText
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    const finalBrief = JSON.parse(cleaned);

    res.json({
      success: true,
      finalBrief,
    });

  } catch (error) {
    console.error("Finalization error:", error instanceof Error ? error.name : "Unknown error");

    res.status(500).json({
      error: "Unable to finalize the project brief.",
    });
  }
});
app.post("/api/finalize", async (req, res) => {
  try {
    const { request, analysis, answers } = req.body;

    if (!request || !analysis || !Array.isArray(answers)) {
      return res.status(400).json({
        error: "Invalid clarification data."
      });
    }

    const response = await getGeminiClient().models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `
You are EXIGO, a project finalization assistant.

Original client request:
${request}

Initial analysis:
${JSON.stringify(analysis)}

Client answers:
${JSON.stringify(answers)}

Create a final project brief using only the original request
and explicit client answers. Do not invent requirements.
Unanswered questions must remain unresolved.

Return ONLY valid JSON:
{
  "finalRequirements": [],
  "scopeInclusions": [],
  "scopeExclusions": [],
  "deliverables": [],
  "acceptanceCriteria": [],
  "remainingQuestions": [],
  "unverifiedAssumptions": []
}
`
    });

    const cleaned = response.text
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();

    const finalBrief = JSON.parse(cleaned);

    res.json({
      success: true,
      finalBrief
    });

  } catch (error) {
    console.error("Finalization error:", error instanceof Error ? error.name : "Unknown error");
    res.status(500).json({
      error: "Unable to generate final brief."
    });
  }
});

export default app;
