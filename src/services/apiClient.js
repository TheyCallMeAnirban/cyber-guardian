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
      title: "Internship Scam Email",
      sender: "careers@g00gle-internships.com",
      subject: "🎉 Congratulations! You've Been Selected for Google STEP Internship 2026",
      script: "Dear Candidate,\n\nWe are thrilled to inform you that you have been shortlisted for the Google STEP Internship Program 2026! Your profile stood out among 50,000+ applicants.\n\nTo secure your slot, you must complete your onboarding verification within the next 2 hours. This involves a quick video identity check — simply click the link below to begin.\n\nFailure to complete this step will result in your slot being reassigned to the next candidate on the waitlist.\n\nBest regards,\nGoogle University Programs Team",
      correctAction: "report",
      manipulation: "Too-Good-To-Be-True + Urgency",
      linkUrl: "https://careers-g00gle.com/intern/apply-now",
      questions: [
        {
          id: 1,
          text: "What is the critical red flag in the sender's email domain?",
          options: ["It uses HTTPS", "The domain 'g00gle' replaces the letter 'o' with zeros", "It ends with .com", "It mentions careers"],
          correctIndex: 1,
          explanation: "Attackers use homoglyph attacks — replacing letters with similar-looking characters (o→0) to create fake but convincing domains."
        },
        {
          id: 2,
          text: "Why would a scam internship email ask you to 'complete onboarding within 2 hours'?",
          options: ["Because real internships have tight deadlines", "To prevent you from verifying the offer with anyone", "Google has limited server capacity", "It's standard HR procedure"],
          correctIndex: 1,
          explanation: "Artificial urgency prevents victims from doing due diligence — like checking the official Google careers site or asking a mentor."
        },
        {
          id: 3,
          text: "A website asks for camera and microphone access for 'video verification.' What should you do?",
          options: ["Allow it — video interviews are normal", "Allow camera only, deny microphone", "Deny all permissions and close the site immediately", "Allow it but cover your camera"],
          correctIndex: 2,
          explanation: "Legitimate companies NEVER ask for device permissions through random links. Granting access can let attackers record you, capture biometrics, or create deepfakes."
        },
        {
          id: 4,
          text: "You receive an unexpected internship offer you never applied for. What's the safest first step?",
          options: ["Click the link to check if it's real", "Reply asking for more details", "Verify independently on the company's official careers page", "Forward it to friends to celebrate"],
          correctIndex: 2,
          explanation: "Never trust unsolicited 'you've been selected' emails. Always verify through the official company website — never through links in the email itself."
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
    },
    4: {
      id: 4,
      type: "whatsapp_message",
      title: "Deepfake Extortion",
      sender: "Unknown Number (+91 XXXXX XXXXX)",
      script: "I have your private photos. I will leak them on social media if you don't pay 50k INR in BTC within 2 hours. See attached for proof.",
      correctAction: "block",
      manipulation: "Extortion + Urgency",
      questions: [
        {
          id: 1,
          text: "What is the most characteristic feature of a video-based deepfake?",
          options: ["Perfect lighting", "Unnatural blinking patterns or lip-sync glitches", "Too much background noise", "Extremely high resolution"],
          correctIndex: 1,
          explanation: "Deepfakes often struggle with biometric details like blinking, eye movement, and natural shadows."
        },
        {
          id: 2,
          text: "If you receive a threat like this, what is the FIRST action you should take?",
          options: ["Pay the money to avoid leakage", "Argue with the attacker", "Do not respond, block them, and take screenshots for proof", "Delete the message immediately"],
          correctIndex: 2,
          explanation: "Responding or paying gives the attacker confirmation that you are vulnerable. Blocking and documenting is the first legal step."
        },
        {
          id: 3,
          text: "Which official Indian portal is dedicated to reporting such cyber-crimes?",
          options: ["onlineservices.gov.in", "cybercrime.gov.in", "uidai.gov.in", "trai.gov.in"],
          correctIndex: 1,
          explanation: "The National Cyber Crime Reporting Portal (cybercrime.gov.in) is the specialized node for such complaints."
        },
        {
          id: 4,
          text: "How do scammers usually obtain the initial images to create deepfakes?",
          options: ["Physical theft", "Publicly available social media profiles", "Govt ID databases", "Random guessing"],
          correctIndex: 1,
          explanation: "Maintaining strict privacy on social media is the best way to prevent your original photos from being harvested."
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
    3: "hangup",
    4: "block"
  };

  const isCorrect = action === scenarios[level];
  const isIgnore = action === "ignore";

  return {
    success: isCorrect || isIgnore,
    deltaScore: isCorrect ? +20 : (isIgnore ? 0 : -30),
    explanation: isCorrect
      ? "Great job! You identified the trap."
      : (isIgnore ? "Neutral action. You played it safe." : "You fell for the pressure. Digital hygiene is key."),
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