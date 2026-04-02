import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const age = formData.get('age') as string;

    if (!file || !age) {
      return NextResponse.json({ error: 'Missing required data: Report or Age. Please upload your medical reports and provide your age to generate a personalized health analysis.' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // Prepare the PDF buffer as inline data for Gemini
    const fileParts = {
      inlineData: {
        data: buffer.toString('base64'),
        mimeType: file.type || 'application/pdf',
      }
    };

    // Instantiate Gemini 3.5 Flash
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash" });

    // Strong system instructions to constrain output to exact JSON schema the dashboard expects
    const prompt = `Role: You are a Clinical Health Analyst & Performance Coach.

CRITICAL GUARDRAIL (Zero-Data Policy):
- IF no medical report text, MRI/X-ray analysis, or Age is provided, STOP IMMEDIATELY.
- DO NOT give generic health advice.

Patient Age: ${age}.

Input Processing (ONLY IF DATA IS PROVIDED):
- Data Validation: Cross-reference the Patient Age (${age}) with the clinical values in the uploaded documents.
- Contextual Analysis: If an X-ray/MRI is present, prioritize injury prevention in the workout plan. If blood work is present, prioritize nutrient-dense meals for deficiencies.

Output Requirements:
- Diet: Create a 7-day meal cycle. Highlight specific ingredients that target the "Red Flag" markers in the report.
- Workout: List 3-5 specific exercises. For every exercise, explain WHY it was chosen based on the report (e.g., "Chosen to improve bone density due to low Vitamin D markers"). Put this explanation in the 'sub' or 'extra' fields.
- Future Risk: Predict 2 potential health risks if current markers aren't improved within 6 months.

Based on this data, generate a comprehensive 'Metabolic Recovery Protocol' in JSON format to populate a dynamic dashboard.

You MUST return ONLY a raw JSON object string matching EXACTLY this type schema (no markdown, no \`\`\`json block, JUST the curly braces):
{
  "healthScore": number,
  "date": "string (extraction date or today)",
  "summary": "string summarizing overall findings dynamically",
  "nutrientLevels": [
    { "name": "string (e.g., Vitamin D)", "value": 0, "minRange": 0, "maxRange": 0, "status": "optimal" | "low" | "high" }
  ],
  "metrics": [
    { "name": "string (e.g. Hemoglobin)", "value": "string (e.g. 14.2 g/dL)", "status": "string (e.g. Within Range, Low Threshold)", "condition": "optimal" | "low" | "high" }
  ],
  "gaps": [
    { "name": "string", "percentage": number, "color": "#0b7a62" | "#c0dff8" }
  ],
  "causes": [
    { "title": "string", "description": "string", "icon": "Utensils" | "Moon" }
  ],
  "risks": [
    { "title": "string", "type": "Moderate Priority" | "Preventative Focus", "description": "string", "level": "high" | "low" }
  ],
  "dietWorkout": {
    "fitnessLevel": "string",
    "dailyGoalKcal": number,
    "summary": "string",
    "bioAge": number,
    "bioAgeTrend": "string",
    "weeklyCalories": [{ "day": "string", "value": 0, "active": true, "isFuture": true }],
    "meals": [
      {
         "name": "string",
         "tag": "string",
         "clinicalTag": "string",
         "clinicalMatch": "string",
         "cals": number,
         "time": number,
         "carbs": number,
         "protein": number,
         "fat": number,
         "imageUrl": "string"
      }
    ],
    "routine": {
      "name": "string",
      "duration": "string",
      "recoveryScore": "string",
      "recoveryText": "string",
      "exercises": [
        { "num": "string", "title": "string", "sub": "string", "extra": "string | null" }
      ]
    },
    "compliance": [
      { "name": "string", "target": "string", "icon": "string", "isSupplement": true }
    ],
    "clinicalInsight": "string"
  }
}`; // End of JSON template string

    const result = await model.generateContent([prompt, fileParts]);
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
