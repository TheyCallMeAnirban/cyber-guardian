🛡️ Cyber Guard Pro: Advanced Threat Simulator
Cyber Guard Pro is a high-fidelity, gamified training platform designed to educate users on modern cybersecurity threats. Through immersive simulations of phishing emails and high-stakes social engineering calls, users learn to identify forensic indicators and defend digital assets.

🚀 Key Features
Premium Security Dashboard: Real-time tracking of System Integrity, Analyst XP, and Clearance Tier.
Mission-Based Learning: Tiered difficulty levels ranging from Bank KYC scams to "Digital Arrest" authority simulations.
Forensic Analysis Mode (MCQ): A rigorous post-mission evaluation phase where users must identify specific threat vectors.
Smartphone Dialer Interface: Realistic voice call simulations with formatted duration timers and professional UI.
Progressive Difficulty: Tier-locking system that requires perfect mastery (4/4 correct answers) to advance.

🛠️ Technology Stack
Frontend: React (Vite)
Styling: Vanilla CSS (Cyber-Industrial Theme) + Bootstrap 5
Animations: Framer Motion (State-driven transitions & glitch effects)
Icons: Lucide React
State Management: React Context API (Global Game State)

src/
├── components/     # Global UI elements (Navbar, Footer, Layout)
├── context/        # GameContext.jsx (XP, Risk Score, and Level logic)
├── pages/
│   ├── Home.jsx      # Landing page & Hero section
│   ├── Dashboard.jsx # Mission Hub & Stats
│   ├── Mission.jsx   # Core gameplay (Briefing, Scam, MCQ phases)
│   └── Result.jsx    # Forensic report & score calculation
├── services/       # apiClient.js (Scenario data & logic)
└── styles/         # global.css (Design system & glassmorphism)

🎮 Game Mechanics for Developers
1. XP & Scoring System
Logic: Strictly 250 XP per correct forensic question.
Cap: Maximum 1000 XP per level.
Stability: The applyResult function is memoized to prevent infinite score loops during mission completion.
2. Level Progression
Requirement: A mission is considered "Mastered" only if the user gets 4 out of 4 forensic questions right.
Unlocking: The next Tier in the 
Dashboard
 remains locked until this perfect score is achieved.
3. UI Guidelines
Design Language: Deep blacks, vibrant success greens (#22c55e), and high-stakes reds (#e11d48).
Terminology: All user-facing text must use professional spacing. Avoid technical underscores (e.g., use MISSION BRIEFING, not MISSION_BRIEFING).

⚙️ Getting Started
Prerequisites
->Node.js (v16.0.0 or higher)
->npm or yarn

Installation:-
bash
# Clone the repository
git clone https://github.com/TheyCallMeAnirban/cyber-guardian.git
# Navigate to project
cd cyber-guardian
# Install dependencies
npm install
# Start the development server
npm run dev


