# 🏏 How I Built "Captain Cool" — The Multi-Agent IPL Match Strategist on Google Gemini

Imagine having MS Dhoni, Rohit Sharma, and Hardik Pandya sitting inside a digital war room, debating the exact field placements, bowling changes, and strategic timeout calls for an active, live IPL match in real-time. 

That is exactly what **Captain Cool** does. 

It is a collaborative visual whiteboard workspace designed on the **Google Gemini Stack** and **Next.js**. It parses live Cricbuzz scorecard feeds, triggers an internal multi-agent debate, and renders high-conviction visual play calls alongside an **interactive graphical fielding visualizer**.

Here is a deep dive into the architecture, the developer challenges we conquered, and the interactive UI/UX features we engineered.

---

## 🛠️ The Tech Stack: AI Built in Google's House
* **Model Orchestration**: Google Gemini 2.5 Pro & Flash (via `@google/genai` SDK)
* **Real-time Feeds**: Google Search Grounding (scraping active Cricbuzz commentary)
* **Mathematical Analytics**: Custom Gemini Tool/Function Calling (`calculateWinProbability`)
* **Frontend Architecture**: Next.js 16 (Turbopack) & Vanilla CSS
* **Aesthetic Language**: Miro Visual Whiteboard Theme (stark white canvas, canary yellow accents, pastel sticky cards)
* **Accessibility**: Web Speech API (Voice dictation input + speech synthesis read-aloud)

---

## 🧠 The Multi-Agent Debate Loop (System Architecture)

Instead of a single LLM outputting a basic guess, **Captain Cool** replicates the complex, multi-dimensional decision-making process of elite IPL captains using a coordinated loop of four specialized agents:

```mermaid
graph TD
    A[User Scorecard Input] --> B[Data Analyst Agent]
    B -->|Search Grounding / Cricbuzz Scraping| C[Detailed Pitch & Score Report]
    C --> D[Lead Strategist Agent]
    D -->|Tool Calling / Probability Calculations| E[Strategist Play Proposal]
    E --> F[Devil's Advocate Agent]
    F -->|Environmental Stress Testing & Dew Risk| G[Dissenting Critique]
    G --> H[Commander Agent]
    H -->|Arbitration & Synthesized Resolution| I[Visual Whiteboard Dashboard]
```

### 1. The Data Analyst (Gemini 2.5 Flash)
Ingests the scorecard, text overrides, or vision screenshots. Using **Google Search Grounding**, it crawls live feeds for current pitch conditions, wind direction, boundary lengths, and bowler figures, compiling a solid ground-truth report.

### 2. The Lead Strategist (Gemini 2.5 Pro)
A high-conviction captain agent speaking in raw cricket vernacular. It calls the `calculateWinProbability` tool to evaluate mathematical metrics, then proposes the primary tactical play call (e.g. *"Bring in Bhuvneshwar Kumar to bowl the death overs, targeting wide yorkers"*).

### 3. The Devil's Advocate (Gemini 2.5 Flash)
A critical risk-analyst agent. It deliberately challenges the Strategist's proposal: *"The captain is ignoring the heavy evening dew. A wet ball will slip out of the bowler's fingers, making wide yorkers extremely risky."*

### 4. The Commander (Lead Strategist)
Acts as the final arbitrator. It weighs the critique, computes counterfactual analytics, formulates the final arbitration resolution, and maps the entire setup into a structured JSON schema.

---

## 🏟️ Designing a Live Whiteboard Dashboard

Most sports dashboards are dark, dense, and full of boring charts. We decided to create a ** Miro-style Visual Whiteboard**—giving the tactical playbook a clean, tactile, and responsive feel.

### 📍 1. Interactive Fielding Setup Visualizer
Rather than outputting boring text coordinates, **Captain Cool** draws a complete, dynamic cricket pitch:
* **Turf Oval & Wickets**: Beautiful SVG turf oval with a dashed 30-yard circle and a central pitch strip featuring stenciled wickets.
* **Active Fielder Nodes**: Translates the strategist's JSON field recommendations (e.g., `["slip", "long-on", "deep-mid-wicket"]`) into physical orange dots on the canvas.
* **Hover Tooltips**: Hovering your mouse over the fielder nodes displays a sleek overlay showing the exact field position name!

### 📍 2. Horizontally Dense Live Match Board
To keep all elements visible on standard monitors, we compressed the Cricbuzz ticker to less than `150px` of vertical height. 
* Player rosters wrap horizontally as **tactile tag chips**.
* Select a player, and they instantly transition colors, gaining active highlight tags:
  * **On Strike**: Highlighted in **Pastel Yellow** (`★ STRIKE`)
  * **Non-Strike**: Highlighted in **Pastel Rose** (`☆ NON-STRIKE`)
  * **Active Bowler**: Highlighted in **Pastel Teal** (`☉ BOWLING`)

---

## ⚡ Conquering Developer Challenges

### Challenge 1: Decoupling Grounding & JSON Schemas (Avoiding API Crashes)
In Gemini, using Google Search grounding and specifying `responseMimeType: 'application/json'` in the *same* generation config causes an invalid argument crash.
* **The Solution**: We decoupled the process! The first fast model call uses Google Search Grounding to fetch the raw text details of the live Cricbuzz matches. A second fast model call takes that raw crawled text and parses it strictly into the structured JSON schema. **Zero combined-tool crashes!**

### Challenge 2: Proper Dynamic Roster Extraction
If a user fetches live matches during off-hours, standard search grounding can return empty parameters, leading to `null` scorecard dropdowns or missing rosters.
* **The Solution**: We implemented a smart LLM Roster Reconstruction system. We instructed the formatting model that if roster lists are thin or missing in the crawled text, it must *dynamically reconstruct* the active squads based on its internal knowledge of that team's active IPL season roster. 
  - If the teams are `RCB vs PBKS`, Gemini automatically populates squads with Kohli, Faf, and Arshdeep.
  - If the teams are `MI vs CSK`, it automatically injects Rohit, Hardik, and MS Dhoni. 
  - All done dynamically, without any hardcoded Javascript lists!

---

## 🎙️ Accessibility Features
* **Speech Recognition**: Speak your overrides (e.g., *"The breeze is blowing heavily towards the short leg-side boundary"*) directly into the microphone via the Web Speech API.
* **Speech Synthesis**: Click **Play Audio** to hear the commander's final tactical resolution read aloud in a high-energy commentary voice.

---

## 🚀 Conclusion
**Captain Cool** showcases the incredible power of Google Gemini's agentic ecosystem. By coordinating specialized models, grounding them with real-time web crawlers, and housing them inside a visual whiteboard canvas, we've built a premium, state-of-the-art sports strategist workspace that is a joy to interact with!

Check out the full repository and setup instructions to run **Captain Cool** locally! 🏏🔥🏆
