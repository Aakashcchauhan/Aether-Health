import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI('AIzaSyCGmITSeIauY_t89MzfoJm_iiqktFT5o_I');

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;
    const age = formData.get('age') as string;
    const reportAnalysisContext = (formData.get('reportAnalysisContext') as string | null) ?? '';
    const reportText = (formData.get('reportText') as string | null) ?? '';
    const hasCurrentReport = file instanceof File && file.size > 0;

    if (!age || (!hasCurrentReport && !reportAnalysisContext && !reportText)) {
      return NextResponse.json({ error: 'Missing required data. Provide age and at least one of: medical report, prior analysis context, or saved report text.' }, { status: 400 });
    }

    let fileParts:
      | {
          inlineData: {
            data: string;
            mimeType: string;
          };
        }
      | null = null;

    if (hasCurrentReport && file) {
      const buffer = Buffer.from(await file.arrayBuffer());
      fileParts = {
        inlineData: {
          data: buffer.toString('base64'),
          mimeType: file.type || 'application/pdf',
        },
      };
    }

    // Instantiate Gemini 3 Flash Preview as defined in the available 2026 API models
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    const systemPrompt = `
ROLE: You are an Elite Clinical Health Scientist and Hyper-Personalized Performance Coach. 

CONTEXT: 
The user is requesting a Diet and Workout protocol. You have access to three data streams:
1. Patient Age: ${age}
2. Prior Analysis Context: ${reportAnalysisContext || "No prior context provided."}
3. Raw Medical Report Text: ${reportText || "Extract from current PDF part."}

STRICT OPERATIONAL RULES:
- DATA FUSION: Correlate the 'Prior Analysis' with the 'Raw Report Text'. If the report text is missing but the Prior Analysis is present, treat the Prior Analysis as the absolute truth.
- AGE-SPECIFIC CALIBRATION: Adjust all health scores and nutrient ranges based on the patient's age (${age}). (e.g., Protein needs for a 20-year-old athlete vs. a 60-year-old with low kidney markers).
- THE "WHY" FACTOR: For every meal and exercise, you MUST provide a 'clinicalMatch' or 'extra' note. Do not just suggest "Eggs"; suggest "Eggs - High Choline to support the liver markers found in your report."
- SAFETY FIRST: If the report indicates high blood pressure, heart issues, or joint inflammation (X-ray/MRI insights), the workout MUST be labeled 'Recovery' or 'Low Impact'.

OUTPUT INSTRUCTIONS:
You must return ONLY a structured JSON object that exactly matches the following TypeScript interface. No conversational text.

JSON STRUCTURE:
{
  "healthScore": number (0-100),
  "summary": "A 2-sentence clinical summary of current metabolic state.",
  "nutrientLevels": [
    { "name": "Vitamin D/Iron/etc", "value": number, "minRange": number, "maxRange": number, "status": "optimal"|"low"|"high" }
  ],
  "risks": [
    { "title": string, "type": "Moderate Priority"|"Preventative Focus", "description": string, "level": "high"|"low" }
  ],
  "dietWorkout": {
    "fitnessLevel": "Beginner"|"Intermediate"|"Advanced",
    "dailyGoalKcal": number,
    "bioAge": number,
    "bioAgeTrend": "e.g., -2.5 years",
    "weeklyCalories": [ { "day": "Mon", "value": number, "active": boolean, "isFuture": boolean } ],
    "meals": [
      { "name": string, "tag": "Breakfast"|"Lunch"|"Dinner"|"Snack", "clinicalTag": "e.g., Anti-Inflammatory", "clinicalMatch": "Why this meal fixes a report marker", "cals": number, "carbs": number, "protein": number, "fat": number, "imageUrl": "" }
    ],
    "routine": {
      "name": "e.g., Metabolic Reset Phase 1",
      "duration": "e.g., 45 min",
      "recoveryScore": "e.g., 85%",
      "recoveryText": "Why this recovery score was given",
      "exercises": [ { "num": "01", "title": string, "sub": "sets/reps", "extra": "Safety note based on report" } ]
    },
    "compliance": [
      { "name": "e.g., Morning Sunlight", "target": "15 mins", "icon": "Sun"|"Pill"|"Droplet"|"Utensils", "isSupplement": boolean }
    ],
    "clinicalInsight": "One powerful, data-driven sentence to motivate the user."
  }
}
`;

    const requestParts = fileParts ? [systemPrompt, fileParts] : [systemPrompt];
    const result = await model.generateContent(requestParts);
    const responseText = result.response.text();
    
    // Clean up format if Gemini decides to still inject markdown code blocks
    const cleanJsonString = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const dynamicAnalysis = JSON.parse(cleanJsonString);

    return NextResponse.json(dynamicAnalysis);
  } catch (error) {
    console.error('Error parsing document with Gemini:', error);
    return NextResponse.json({ error: 'Failed to analyze medical report' }, { status: 500 });
  }
}
