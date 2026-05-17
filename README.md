# 🏏 Captain Cool — The Multi-Agent IPL Match Strategist Workspace

**Captain Cool** is an elite, multi-agent AI-powered tactical workspace engineered on the **Google Gemini Stack** and **Next.js**. It replicates the strategic mastermind of legendary IPL captains like Dhoni, Rohit, or Hardik by analyzing real-time match variables, orchestrating agent debates, and generating high-conviction visual play calls.

Styled in a premium, responsive **Miro-style visual whiteboard architecture**, the workspace places crucial real-time stats and visual fielder configurations directly at your fingertips.

Live URL : https://captaincool-multiagents-3fbfhkj77-smits-projects-a19a4d08.vercel.app/

---

## 🚀 Key Architectural Features

### 🧠 1. Decoupled Multi-Agent Orchestration Loop
The strategist backend is built using a coordinated chat loop of three specialized Gemini agents:
1. **Data Analyst (Gemini 2.5 Flash)**: Connects to **Google Search Grounding** to search Cricbuzz / ESPN Cricinfo for pitch conditions, wind speed, boundaries, and active bowler figures.
2. **Lead Strategist (Gemini 2.5 Pro)**: Proposes the core play call. Integrates **Function Calling** (`calculateWinProbability`) to execute mathematical win-expectancy projections.
3. **Devil's Advocate (Gemini 2.5 Flash)**: Challenges the captain's call by pinpointing risks, friction factors, and environmental anomalies.
4. **Commander (Lead Strategist)**: Resolves the debate, compiles the arbitration resolution, and maps the final tactical setup into a structured JSON schema.

### 🏟️ 2. Interactive Fielding Setup Visualizer
Renders recommended field alignments in a stunning, graphical layout:
* **Turf Oval Field**: Styled green cricket lawn with custom boundary borders.
* **30-Yard Circle**: Visualizes inner-ring fielding constraints.
* **Central Wicket Strip**: Renders a central pitch with stenciled white wickets.
* **Active Fielder Nodes**: Interactive orange nodes representing the exact fielder coordinate list returned by Gemini.
* **Hover Tooltips**: Mouse-hovering over the nodes pops up sleek, readable overlays detailing the exact field positions (e.g. *"First Slip"*, *"Deep Mid Wicket"*, *"Third Man"*).

### ⚡ 3. Dense Cricbuzz Ticker with Whiteboard Sticky Tags
Compressed scorecard box taking up less than `150px` of vertical height:
* Shows live scores, run-rates, required run-rate, and match-status ticker inline.
* Renders playing rosters as **horizontally wrapped whiteboard sticky tags**.
* **Strike Batsman** is highlighted as a **Pastel Yellow** chip (`★ STRIKE`).
* **Non-Strike Batsman** is highlighted as a **Pastel Rose** chip (`☆ NON-STRIKE`).
* **Active Bowler** is highlighted as a **Pastel Teal** chip (`☉ BOWLING`).

### 🎙️ 4. Multimodal Accessibility
* **Voice Dictation**: Dictate tactical overrides using the Web Speech Recognition microphone inline.
* **Speech Synthesis**: Click **Play Audio** to hear the Commander's final decision and debate resolution read aloud in energetic captain/commentary vernacular.

---

## 🛠️ Installation & Setup

### 1. Prerequisites
Make sure you have Node.js (v18+) and npm installed.

### 2. Configure Environment Variables
Create a `.env` file at the root of the project:
```env
GEMINI_API_KEY=your_google_gemini_api_key
```

### 3. Run the Development Server
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📖 Manual Testing Guide (Step-by-Step)

Follow this precise manual walkthrough to experience the full capability of the Captain Cool strategist workspace:

### 📍 Step 1: Fetch Live Cricket Scores
1. Open the dashboard.
2. Locate the **Omni Input** panel on the left.
3. Click the dark pill button: **FETCH LIVE MATCHES**.
4. The dropdown selector will immediately load the dynamic IPL match states parsed from Cricbuzz.
   * *If no live matches are playing right now, it will load our highly detailed live finish simulator: `Punjab Kings (PBKS) vs Royal Challengers Bengaluru (RCB) [61st Match IPL 2026]`*.

### 📍 Step 2: Configure Match Variables
1. Select the live match from the dropdown. The Live Match Board ticker will instantly render at the top of the workspace.
2. In the **Match Variables Setup** box, customize your active players:
   * **Strike Batsman**: Select `Virat Kohli` or `Cooper Connolly`.
   * **Non-Strike Batsman**: Select `Faf du Plessis` or `Prabhsimran Singh`.
   * **Active Bowler**: Select the bowler you want to analyze (e.g. `Arshdeep Singh` or `Bhuvneshwar Kumar`).
3. Notice that the Live Match Board chips dynamically transition colors, adding `★ STRIKE`, `☆ NON-STRIKE`, and `☉ BOWLING` highlight tags to your selections!

### 📍 Step 3: Enter Tactical Overrides
1. In the **Tactical Overrides / State Context** text box, enter custom parameters like:
   * `"Heavy evening dew has settled on the turf. The outfield is slick, and spinners are struggling to grip the leather."`
   * *(Alternative)*: Click the **🎙️ (Microphone)** icon inside the text input to activate voice dictation and speak the conditions aloud!

### 📍 Step 4: Add URL or Vision Overrides (Optional)
1. Paste a custom Cricbuzz scorecard URL in the **Live Match URL (Overrides Grounding)** input to override default search grounding.
2. Upload an image of the current pitch condition or stadium scoreboard in the **Vision Context** loader to inject multi-modal analysis.

### 📍 Step 5: Initiate the Brain Orchestration
1. Click the large dark pill button: **INITIATE ENGINE**.
2. Watch the **Agent Orchestration Log** terminal display real-time progress:
   * *Data Analyst* parses the URL, scorecard, and web reports.
   * *Lead Strategist* computes win probability via custom tool calling.
   * *Devil's Advocate* raises environmental risk objections.
   * *Commander* resolves the debate and delivers final tactical instructions.

### 📍 Step 6: Inspect Visual & Commentary Outputs
1. Once compilation finishes, the right column **Tactical Strategy Readout** will automatically animate!
2. Inspect the **Field Placement Visualizer** to see exactly where the fielders are placed. Hover your mouse over the orange dots to verify positions like *Long On* or *First Slip*.
3. Read the beautifully formatted **Pastel Sticky Notes** displaying:
   * **1. Next Decision**: The immediate tactical instruction.
   * **2. Captain Strategy Reasoning**: Pitch and match commentary.
   * **3. Devil's Advocate Critique**: Risks identified.
   * **4. Arbitration Resolution**: The commander's final decision path.
4. Click the **▶ PLAY AUDIO** button to hear the arbitration resolution read aloud!

---

## 💎 Design System & Aesthetic Archetype
Built on the **Miro Visual Whiteboard** design philosophy:
* **Background**: Clean, stark white canvas (`#ffffff`) for readability.
* **Buttons**: Rounded black-pill buttons with smooth hover scaling transitions.
* **Sticky Boards**: Balanced pastel colors representing classic brainstorming sticky notes.
* **Borders**: Thin hairline borders (`1px solid var(--hairline)`) mimicking professional whiteboard frame layouts.
