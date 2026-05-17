# 🏏 Technology Stack & Agent Tools Catalog — Captain Cool

This document provides a highly detailed list of the complete technology stack, specialized model configurations, and custom agentic tools engineered inside the **Captain Cool Multi-Agent IPL Strategist Workspace**.

---

## 🛠️ 1. Core Web Technology Stack

* **Next.js 16 (Turbopack)**: 
  * Leveraging the App Router architecture for seamless page loads.
  * Serverless API endpoints for secure, server-side Gemini API calls (`/api/live-matches` and `/api/strategy`).
  * Utilizes Turbopack for superfast multi-threaded build compilation.
* **TypeScript**: 
  * 100% static type coverage across multi-agent communication payloads, Cricbuzz API response models, and active squad variables, ensuring rock-solid type safety.
* **Vanilla CSS (Miro Whiteboard Archetype)**:
  * Customized using flexible CSS variables for canvas bases, hairline borders, and responsive design scales.
  * Employs Google Font's Outfit as a sleek, geometric typography fallback representing moderndisplay faces.
* **Web Speech API Suite**:
  * **SpeechRecognition (Input)**: Built-in microphone dictation allowing hands-free entry of tactical overrides directly inside the input panel.
  * **SpeechSynthesis (Output)**: High-fidelity browser speech playback that reads the captain's tactical decisions aloud in real-time.

---

## 🧠 2. Google Gemini AI Stack

* **Official `@google/genai` SDK**: Used exclusively to establish secure, low-latency connections to Google's model architecture.
* **Gemini 2.5 Pro (`gemini-2.5-pro`)**:
  * Enforced on reasoning-heavy nodes: the **Lead Strategist** and the **Commander (Arbitrator)**.
  * Excellent at handling multi-turn instructions, executing complex tool-calling calculations, and delivering structured JSON formats.
* **Gemini 2.5 Flash (`gemini-2.5-flash`)**:
  * Enforced on speed-sensitive and external nodes: the **Data Analyst** and the **Devil's Advocate**.
  * Optimized for rapid token throughput, real-time web crawlers, and critique checks.

---

## 🔧 3. Specialized Agentic Tools

### 🔍 A. Google Search Grounding (`{ googleSearch: {} }`)
* **Agent Owner**: *Data Analyst*
* **Purpose**: Searches Cricbuzz, ESPN Cricinfo, and weather reports. Retrieves the absolute latest pitch, wind, scores, required rates, and rosters.
* **Design Solution**: Fully decoupled from structured JSON outputs to bypass the Gemini API limitation where Search Grounding and JSON output schemas cannot be defined in the same generation config.

### 🧮 B. Custom Win Expectancy Calculator (Function Calling)
* **Agent Owner**: *Lead Strategist*
* **Declaration Schema**:
  ```typescript
  export const calculateWinProbabilityDeclaration = {
    name: 'calculateWinProbability',
    description: 'Calculate live win probability and projected scorecard analytics based on current status.',
    parameters: {
      type: 'OBJECT',
      properties: {
        runsNeeded: { type: 'NUMBER' },
        ballsRemaining: { type: 'NUMBER' },
        wicketsDown: { type: 'NUMBER' },
        targetScore: { type: 'NUMBER' }
      },
      required: ['runsNeeded', 'ballsRemaining', 'wicketsDown']
    }
  };
  ```
* **Execution Logic**: Returns projected wins, projected scores, and tactical counterfactual insights dynamically.

### 📐 C. Response Schema Validator (`responseMimeType: 'application/json'`)
* **Agent Owner**: *Commander (Arbitrator)* & *Match Scorecard Parser*
* **Purpose**: Enforces strict JSON structures for visual field coordinates, setup names, and structured textual decisions, avoiding UI parser crashes.
* **Commanders Response Schema**:
  ```typescript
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
  ```

### 👁️ D. Multimodal Vision Processor
* **Agent Owner**: *Data Analyst*
* **Purpose**: Processes base64 pitch conditions or scorecard images, integrating raw visual clues directly into the captain's war-room context.
