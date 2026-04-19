import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });

  try {
    const { methodsProtocol, studyDesign } = await req.json();

    if (!methodsProtocol && !studyDesign) {
      return NextResponse.json(
        { error: "Methods or protocol description is required" },
        { status: 400 }
      );
    }

    const prompt = `You are an expert in scientific reproducibility, meta-science, and research methodology with deep knowledge of registered reports, replication studies, and reporting standards (ARRIVE, MIAME, etc.). Assess the replication difficulty of the following scientific experiment/protocol.

METHODS / PROTOCOL DESCRIPTION:
${methodsProtocol || "Not provided"}

STUDY DESIGN CONTEXT:
${studyDesign || "Not provided"}

Please provide:

**1. OVERALL REPRODUCIBILITY SCORE** (1–10, where 10 = trivial to replicate, 1 = essentially impossible)

**2. REPLICATION DIFFICULTY BREAKDOWN** (rate each factor 1–10):
- Data availability requirements
- Equipment & reagent accessibility
- Technical expertise requirements
- Cost of replication (materials + personnel time)
- Time requirements
- Institutional/ethical approvals needed

**3. REPRODUCIBILITY BOTTLENECKS** (specific issues ranked by severity):
- Missing details in methods
- Custom reagents or proprietary materials
- Complex multi-step protocols with drift potential
- Equipment-specific effects
- Data analysis variability

**4. MINIMUM REPORTING STANDARDS CHECKLIST** — What information must be disclosed for independent replication? (structured checklist)

**5. SUCCESSOR REPLICATION STUDIES** — What existing or planned registered reports have tried to replicate this? What's been the outcome?

**6. CONFIDENCE INTERVAL FOR REPLICATION** — Estimated % of labs that could replicate with available resources

**7. RECOMMENDED PROTOCOL STANDARDIZATION** — Specific steps to make this more reproducible

Format as a rigorous technical assessment. Use precise scoring and specific gap identification.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert in scientific reproducibility, meta-science, and research methodology with deep knowledge of registered reports, replication studies, and reporting standards (ARRIVE, MIAME, etc.)." },
        { role: "user", content: prompt },
      ],
      temperature: 0.3,
      max_tokens: 2000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json(
      { error: "Failed to assess replication difficulty. Please try again." },
      { status: 500 }
    );
  }
}