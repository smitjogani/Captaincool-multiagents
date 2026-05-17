import { GoogleGenAI, Type, Schema } from '@google/genai';
import { NextResponse } from 'next/server';

const ai = new GoogleGenAI({});

const liveMatchesSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    matches: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          teams: { type: Type.STRING },
          liveScore: { type: Type.STRING },
          status: { type: Type.STRING },
          venue: { type: Type.STRING },
          battingTeam: { type: Type.STRING },
          bowlingTeam: { type: Type.STRING },
          battingSquad: { type: Type.ARRAY, items: { type: Type.STRING } },
          bowlingSquad: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ['id', 'teams', 'liveScore', 'status', 'battingSquad', 'bowlingSquad']
      }
    }
  },
  required: ['matches']
};

export async function GET() {
  try {
    // Step 1: Perform the grounded search query (No JSON formatting to avoid API conflicts)
    const searchResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Search for the absolute latest, live ongoing or very recent IPL matches today. Retrieve their scores, status, venue, batting team, bowling team, and full squads (player lists) for both teams currently playing.',
      config: {
        tools: [{ googleSearch: {} }]
      }
    });

    const rawSearchText = searchResponse.text || 'No live match data found.';

    // Step 2: Format the search text into a clean JSON structure strictly following the schema
    const formatResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Based on the following live match search results, extract the detailed match info and format it strictly matching the JSON schema. Ensure squad arrays are fully populated:\n\n' + rawSearchText,
      config: {
        responseMimeType: 'application/json',
        responseSchema: liveMatchesSchema
      }
    });

    const jsonText = formatResponse.text || '{"matches":[]}';
    return NextResponse.json(JSON.parse(jsonText));
  } catch (error: any) {
    console.error('Error fetching live matches:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
