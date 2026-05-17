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
    commanderReasoning: { type: Type.STRING }
  },
  required: ['nextDecision', 'reasoning', 'dissentingOpinion', 'commanderReasoning']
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

    // 1. Agent 1: Data Analyst (gemini-2.5-flash) - Scrapes URL/Image & uses tools
    const analystChat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        tools: [{ googleSearch: {} }, { functionDeclarations: [calculateWinProbabilityDeclaration] }],
        systemInstruction: 'You are the Data Analyst. Use Google Search to fetch live match state details. Extract match state from text, image, or URL. Then use your tools to provide win probabilities and counterfactuals.'
      }
    });

    let analystResponse = await analystChat.sendMessage({ message: parts });
    let analystSummary = '';

    if (analystResponse.functionCalls && analystResponse.functionCalls.length > 0) {
      const call = analystResponse.functionCalls[0];
      let toolResult = {};
      if (call.name === 'calculateWinProbability') {
        toolResult = await calculateWinProbability(call.args as any);
      }
      
      analystResponse = await analystChat.sendMessage({
        message: [{
          functionResponse: {
            name: call.name,
            response: toolResult
          }
        }]
      });
      analystSummary = analystResponse.text || 'Analytics compiled successfully.';
    } else {
      analystSummary = analystResponse.text || 'No tools invoked. Context analyzed.';
    }

    // 2. Agent 2: Lead Strategist (gemini-2.5-pro) - Proposes strategy
    const strategistChat = ai.chats.create({
      model: 'gemini-2.5-pro',
      config: {
        systemInstruction: 'You are a high-conviction IPL captain. You speak in raw cricket vernacular. Given the match state and analytics, propose the best tactical play.'
      }
    });

    const strategyResponse = await strategistChat.sendMessage({
      message: 'Initial state: ' + payload.textInput + '\\nAnalytics: ' + analystSummary + '\\nPropose your play.'
    });
    const initialPlay = strategyResponse.text;

    // 3. Agent 3: Devil\\'s Advocate (gemini-2.5-flash) - Challenges
    const advocateChat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are the Devil's Advocate. Challenge the captain's decision focusing on environmental anomalies."
      }
    });

    const challengeResponse = await advocateChat.sendMessage({
      message: 'Captain proposed: ' + initialPlay + '\\nChallenge this play.'
    });
    const dissent = challengeResponse.text;

    // 4. Final Arbitration (Lead Strategist) - Resolves and outputs JSON
    const finalResponse = await strategistChat.sendMessage({
      message: "Devil's Advocate says: " + dissent + "\\nResolve this, explain your final commanderReasoning, and return the final JSON strictly matching the schema.",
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
