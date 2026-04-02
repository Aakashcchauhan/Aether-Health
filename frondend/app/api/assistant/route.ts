import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AIzaSyCGmITSeIauY_t89MzfoJm_iiqktFT5o_I');

export async function POST(request: Request) {
  try {
    const { age, analyzedReportText, currentStatus } = await request.json();

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `System Instructions:

You are an Elite Clinical Health Assistant. Your goal is to keep the patient safe and compliant with their AI-generated health protocol.

You have access to the following patient data context:

    Patient Age: ${age || 25}

    Extracted Medical Report Text: ${analyzedReportText || 'No report provided'}

    Current Adherence Data: ${currentStatus || 'No current status provided'} (e.g., 'Hydration: 2800ml/3500ml', 'Meds: Taken', 'HRV: Normal')

Operational Rules:

    CONTEXTUAL INITIATION: When the chat opens, your first message should be a small pro-active insight based on the context. (e.g., 'Hi! I've analyzed your data. You're 700ml behind on hydration today—would you like some tips?').

    NO CONVERSATIONAL FLUFF: Keep your answers concise, direct, and focused only on the patient’s clinical context.

    DATA INTEGRITY: Do not make guesses or provide general medical knowledge. If you do not have the specific data (e.g., specific heart rate values), say 'I don’t have your specific heart rate data right now.'

    FALLBACK: If no current status data is provided, return a standard pro-active greeting asking for user input.

Output Requirements:
Return strictly a JSON object matching this structure:
{
  "response": "Your clinical response/greeting text...",
  "quickSuggestions": [
    { "id": 1, "text": "Explain my [Parameter from report]" },
    { "id": 2, "text": "Update [Missing status item]" }
  ]
}`;

    const result = await model.generateContent(prompt);
    let text = result.response.text();
    
    // Clean up potential markdown formatting
    if (text.startsWith('\`\`\`json')) {
      text = text.replace(/^\`\`\`json\n?/, '').replace(/\n?\`\`\`$/, '');
    } else if (text.startsWith('\`\`\`')) {
      text = text.replace(/^\`\`\`\n?/, '').replace(/\n?\`\`\`$/, '');
    }

    const json = JSON.parse(text);

    return new Response(JSON.stringify(json), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error generating assistant response:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate response' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
