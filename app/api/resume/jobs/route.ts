import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { role, skills, summary, selectedProjectCount } = await req.json();

    const groqKey = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;

    if (groqKey) {
      const prompt = `Analyze this candidate profile and return a JSON array of 5 top matched job titles.
Candidate Role: ${role}
Candidate Skills: ${Array.isArray(skills) ? skills.join(", ") : ""}
Candidate Summary: ${summary}
Selected Projects Count: ${selectedProjectCount}

Respond ONLY with a valid JSON array of objects with this schema:
[
  {
    "title": "Job Title",
    "matchScore": 95,
    "companies": ["Company A", "Company B", "Company C"],
    "rationale": "Why this candidate is a great match based on their skills and background.",
    "recommendedSkills": ["Skill 1", "Skill 2"]
  }
]`;

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content: "You are an expert technical recruiter and talent advisor.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          response_format: { type: "json_object" },
          temperature: 0.3,
        }),
      });

      if (response.ok) {
        const groqData = await response.json();
        const content = groqData.choices?.[0]?.message?.content;
        if (content) {
          const parsed = JSON.parse(content);
          const recommendations = Array.isArray(parsed)
            ? parsed
            : parsed.recommendations || parsed.jobs || [];
          return NextResponse.json({ recommendations });
        }
      }
    }

    // Curated high-relevance fallback tailored to Chirayu's background
    const defaultRecommendations = [
      {
        title: "Full-Stack Engineer (React / Next.js / TypeScript)",
        matchScore: 96,
        companies: ["Vercel", "Ramp", "Stripe", "Linear", "Supabase"],
        rationale:
          "Strong proficiency in TypeScript, React, Next.js App Router, and database integration (Prisma, Postgres) fits high-velocity web product teams.",
        recommendedSkills: ["GraphQL", "Docker / CI/CD", "Redis / BullMQ"],
      },
      {
        title: "Frontend Engineer / UI Systems Architect",
        matchScore: 94,
        companies: ["Figma", "Retool", "Raycast", "Postman"],
        rationale:
          "Demonstrated capability in building complex desktop-grade OS interfaces, canvas animations, and responsive interactive web tools.",
        recommendedSkills: ["Web Audio API", "WebAssembly", "WAI-ARIA Accessibility"],
      },
      {
        title: "Associate Product Manager / Technical PM",
        matchScore: 91,
        companies: ["CRED", "Razorpay", "Swiggy", "Zomato", "BrowserStack"],
        rationale:
          "Background in preparing PRDs, user flows, backlog prioritization, combined with direct hands-on engineering makes an ideal technical PM profile.",
        recommendedSkills: ["Product Analytics (Mixpanel)", "A/B Testing Frameworks", "SQL Deep-Dives"],
      },
      {
        title: "Backend / Platform Engineer (Node.js & Real-time APIs)",
        matchScore: 89,
        companies: ["LiveKit", "Agora", "Twilio", "Daily.co"],
        rationale:
          "Hands-on experience with WebSocket streaming, backend transcription pipelines, and relational schema management.",
        recommendedSkills: ["gRPC", "Kafka / Event Streams", "Kubernetes"],
      },
    ];

    return NextResponse.json({ recommendations: defaultRecommendations });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to process recommendations";
    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
