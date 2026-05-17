export interface MultimodalPayload {
  textInput: string;
  urlContext?: string;
  imageBase64?: string; // e.g. "data:image/jpeg;base64,..."
}

export interface EngineResponse {
  nextDecision: string;
  reasoning: string;
  dissentingOpinion: string;
  commanderReasoning: string; // The final resolution reasoning
}

export interface AnalyticsData {
  winProbability: number;
  projectedScore: number;
  counterfactuals: string[];
}
