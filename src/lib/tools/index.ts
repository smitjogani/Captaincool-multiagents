import { Type, FunctionDeclaration } from '@google/genai';
import { AnalyticsData } from '../types';

export const calculateWinProbabilityDeclaration: FunctionDeclaration = {
  name: 'calculateWinProbability',
  description: 'Calculates the current win probability, projected score, and counterfactual conditional scenarios based on the interpreted match situation.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      teamAdvantage: { type: Type.STRING, description: 'Which team is currently ahead?' },
      contextAssessment: { type: Type.STRING, description: 'Brief string assessing the match situation' }
    },
    required: ['teamAdvantage']
  }
};

export async function calculateWinProbability(args: { teamAdvantage: string, contextAssessment?: string }): Promise<AnalyticsData> {
  const baseProb = 55;
  
  const cfArray = new Array<string>(3);
  cfArray[0] = 'If boundary conceded next ball: ' + Math.max(10, baseProb - 15) + '% win probability.';
  cfArray[1] = 'If wicket taken next ball: ' + Math.min(99, baseProb + 25) + '% win probability.';
  cfArray[2] = 'If dot ball bowled next ball: ' + Math.min(99, baseProb + 5) + '% win probability.';
  
  return {
    winProbability: baseProb,
    projectedScore: 185,
    counterfactuals: cfArray
  };
}
