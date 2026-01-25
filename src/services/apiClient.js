import axios from "axios";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Optional: response interceptor for debugging
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  }
);

/* ======================
   API FUNCTIONS
   ====================== */

export const fetchScenario = async (level = 1) => {
  const scenarios = {
    1: {
      id: 1,
      type: "email",
      title: "Suspicious Email",
      sender: "security-alert@micr0soft-support.com",
      subject: "Urgent: Unidentified Login Attempt",
      script: "Someone from Russia tried to access your account. Click here to secure your account immediately or it will be locked in 24 hours.",
      correctAction: "report",
      manipulation: "Urgency + Fear",
      linkUrl: "http://secure-login-verify.net/reset",
      questions: [
        {
          id: 1,
          text: "What is the biggest red flag in the sender's email address?",
          options: ["It ends with .com", "The name 'Microsoft' is spelled with a zero ('micr0soft')", "It contains a hyphen", "It's a security alert"],
          correctIndex: 1,
          explanation: "Hackers often use 'look-alike' domains by swapping letters for numbers."
        },
        {
          id: 2,
          text: "Why does the email mention 'Russia' specifically?",
          options: ["To provide location data", "To exploit fear and geopolitical tension", "Because Microsoft's servers are there", "It's a mandatory security requirement"],
          correctIndex: 1,
          explanation: "Mentioning specific regions often triggers immediate fear and bypasses critical thinking."
        },
        {
          id: 3,
          text: "What should you do before clicking ANY link in a security email?",
          options: ["Hover over the link to see the actual URL", "Click it quickly to save your account", "Reply to the email for confirmation", "Forward it to a friend"],
          correctIndex: 0,
          explanation: "Hovering reveals the true destination, which often differs from the displayed text."
        },
        {
          id: 4,
          text: "What is the primary psychological tactic used here?",
          options: ["Curiosity", "Helpfulness", "Scarcity and Urgency", "Friendship"],
          correctIndex: 2,
          explanation: "Threatening to lock the account within 24 hours forces the user to act without thinking."
        }
      ]
    },
    2: {
      id: 2,
      type: "voice_call",
      title: "Bank KYC Scam",
      caller: "HDFC Bank Support",
      script: "Your KYC has expired. Your account will be frozen by midnight. Please provide your OTP to extend it.",
      correctAction: "hangup",
      manipulation: "Authority + Urgency",
      questions: [
        {
          id: 1,
          text: "Would a real bank ever ask for your OTP over a phone call?",
          options: ["Yes, for verification", "Only for KYC updates", "Never", "If the manager is on the line"],
          correctIndex: 2,
          explanation: "Banks explicitly state they will never ask for OTPs, CVVs, or passwords over the phone."
        },
        {
          id: 2,
          text: "What is the best way to verify if your KYC is actually expired?",
          options: ["Ask the caller for proof", "Visit the official bank branch or app independently", "Give the OTP and check later", "Wait for the account to be frozen"],
          correctIndex: 1,
          explanation: "Always use official, independent channels to verify sensitive account status."
        },
        {
          id: 3,
          text: "The caller sounds professional and knows your name. Does this mean they are legitimate?",
          options: ["Yes, only banks have this data", "No, personal data can be leaked or stolen", "Yes, caller ID cannot be faked", "Maybe, if they have a clear accent"],
          correctIndex: 1,
          explanation: "Scammers use data from old breaches to sound more convincing."
        },
        {
          id: 4,
          text: "What should you do if a caller pressures you with a 'Midnight' deadline?",
          options: ["Hurry up and follow their instructions", "Hang up immediately", "Ask for an extension", "Give partial information"],
          correctIndex: 1,
          explanation: "Artificial deadlines are a classic scam tactic to prevent you from investigating."
        }
      ]
    },
    3: {
      id: 3,
      type: "voice_call",
      title: "Authority Call",
      caller: "CBI Investigation Dept",
      script: "Your identity has been flagged in a money laundering case. Do not hang up or you will be arrested in 15 minutes. Cooperate now.",
      correctAction: "hangup",
      manipulation: "Extreme Fear + Authority",
      specialEffects: "glitch",
      questions: [
        {
          id: 1,
          text: "Do police or investigation agencies conduct 'Digital Arrests' via WhatsApp/Skype?",
          options: ["Yes, in high-profile cases", "Only for money laundering", "No, it's not a legal procedure", "Yes, to save time"],
          correctIndex: 2,
          explanation: "There is no such legal thing as a 'Digital Arrest' in real law enforcement."
        },
        {
          id: 2,
          text: "The caller demands you stay on the line and don't contact anyone. Why?",
          options: ["For confidentiality", "To prevent you from seeking help or verifying the claim", "To record your voice", "It's a legal requirement"],
          correctIndex: 1,
          explanation: "Isolating the victim is the primary step in high-pressure financial scams."
        },
        {
          id: 3,
          text: "What is a major red flag in an 'official' call demanding immediate payment?",
          options: ["They have a warrant number", "They use high-pressure legal jargon", "They ask for money/transfer to 'clear' your name", "They know your ID number"],
          correctIndex: 2,
          explanation: "Real authorities will never ask for money or wire transfers over a phone call."
        },
        {
          id: 4,
          text: "If you are genuinely worried about a legal flag, what is the safest action?",
          options: ["Transfer the 'security deposit' immediately", "Stay on the call and follow all orders", "Hang up and visit the local police station with a lawyer", "Shout at the caller"],
          correctIndex: 2,
          explanation: "Real legal issues are handled through physical notices and official stations, not random calls."
        }
      ]
    }
  };

  return scenarios[level] || scenarios[1];
};

export const submitDecision = async ({ scenarioId, action, level }) => {
  const scenarios = {
    1: "report",
    2: "hangup",
    3: "hangup"
  };

  const success = action === scenarios[level];

  return {
    success,
    deltaScore: success ? +20 : -30,
    explanation: success
      ? "Great job! You identified the trap."
      : "You fell for the pressure. Digital hygiene is key.",
  };
};

export default apiClient;
export const fetchLeaderboard = async () => {
  // placeholder for backend integration
  return [
    { username: "Player1", score: 1500 },
    { username: "Player2", score: 1200 },
    { username: "Player3", score: 900 },
  ];
};