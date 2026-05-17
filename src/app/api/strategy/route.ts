import { GoogleGenAI, Type, Schema } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { calculateWinProbabilityDeclaration, calculateWinProbability } from '@/lib/tools';
import { MultimodalPayload } from '@/lib/types';

const ai = new GoogleGenAI({});

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    nextDecision: { type: Type.STRING },
    reasoning: { type: Type.STRING },
    dissentingOpinion: { type: Type.STRING },
    commanderReasoning: { type: Type.STRING },
    fieldingSetupName: { type: Type.STRING },
    fieldingPositions: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    }
  },
  required: ['nextDecision', 'reasoning', 'dissentingOpinion', 'commanderReasoning', 'fieldingSetupName', 'fieldingPositions']
};

export async function POST(req: NextRequest) {
  try {
    const payload: MultimodalPayload = await req.json();

    const parts = new Array<any>();
    parts.push({ text: 'Context/State provided: ' + payload.textInput });

    if (payload.urlContext && payload.urlContext.trim() !== '') {
      parts.push({ text: 'Please scrape and analyze this live match URL for real-time state: ' + payload.urlContext });
    }

    if (payload.imageBase64 && payload.imageBase64.trim() !== '') {
      const base64Data = payload.imageBase64.split(',')[1] || payload.imageBase64;
      const mimeMatch = payload.imageBase64.match(/^data:([^;]+);/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';

      parts.push({
        inlineData: {
          mimeType: mimeType,
          data: base64Data
        }
      });
    }

    // 1. Agent 1: Data Analyst (gemini-2.5-flash) - Google Search Grounding only
    let systemInstruction = 'You are the Data Analyst. Use Google Search to fetch live match state details. Extract match state from text, image, or URL. Compile a precise report containing squads, latest score, and environment factors.';
    
    if (payload.urlContext && payload.urlContext.trim() !== '') {
      systemInstruction = 'You are the Data Analyst. A CRITICAL LIVE URL OVERRIDE has been provided: ' + payload.urlContext + '. You MUST prioritize using Google Search to explicitly retrieve the current scorecard, status, and player performance statistics directly hosted at this URL. Compile a precise report containing these direct match facts.';
    }

    const analystChat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: systemInstruction
      }
    });

    const analystResponse = await analystChat.sendMessage({ message: parts });
    const analystSummary = analystResponse.text || 'Context analyzed.';

    // 2. Agent 2: Lead Strategist (gemini-2.5-pro) - Proposes strategy + uses Function Calling (calculateWinProbability)
    const strategistChat = ai.chats.create({
      model: 'gemini-2.5-pro',
      config: {
        tools: [{ functionDeclarations: [calculateWinProbabilityDeclaration] }],
        systemInstruction: 'You are a high-conviction IPL captain. You speak in raw cricket vernacular. Call the calculateWinProbability tool to get match probability statistics, then propose your tactical play based on the Analyst report.'
      }
    });

    let strategyResponse = await strategistChat.sendMessage({
      message: 'Initial state: ' + payload.textInput + '\nData Analyst Report: ' + analystSummary + '\nPropose your play.'
    });

    let liveAnalyticsContext = '';
    if (strategyResponse.functionCalls && strategyResponse.functionCalls.length > 0) {
      const call = strategyResponse.functionCalls[0];
      let toolResult = {};
      if (call.name === 'calculateWinProbability') {
        toolResult = await calculateWinProbability(call.args as any);
        liveAnalyticsContext = '\n[Real-time Win Analytics]: ' + JSON.stringify(toolResult);
      }

      strategyResponse = await strategistChat.sendMessage({
        message: [{
          functionResponse: {
            name: call.name,
            response: toolResult
          }
        }]
      });
    }
    const initialPlay = strategyResponse.text + liveAnalyticsContext;

    // 3. Agent 3: Devil\'s Advocate (gemini-2.5-flash) - Challenges
    const advocateChat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are the Devil's Advocate. Challenge the captain's decision focusing on environmental anomalies."
      }
    });

    const challengeResponse = await advocateChat.sendMessage({
      message: 'Captain proposed: ' + initialPlay + '\nChallenge this play.'
    });
    const dissent = challengeResponse.text;

    // 4. Final Arbitration (Lead Strategist) - Resolves and outputs JSON
    const finalResponse = await strategistChat.sendMessage({
      message: "Devil's Advocate says: " + dissent + "\nResolve this objection, explain your final commanderReasoning, select a suitable fieldingSetupName (e.g. 'Attacking Powerplay Ring' or 'Spin Trap (Off-side Heavy)' or 'Death Overs Boundary Block') and choose 5 to 9 active fieldingPositions from this exact list of valid strings:\n" +
        "['slip', 'gully', 'point', 'cover', 'mid-off', 'wicket-keeper', 'mid-on', 'mid-wicket', 'square-leg', 'fine-leg', 'third-man', 'deep-point', 'deep-cover', 'long-off', 'long-on', 'deep-mid-wicket', 'deep-square-leg', 'deep-fine-leg']\n\nReturn the final JSON strictly matching the schema.",
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema
      }
    });

    const finalDecision = JSON.parse(finalResponse.text || '{}');
    return NextResponse.json(finalDecision);
  } catch (error: any) {
    console.error('Orchestration error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
