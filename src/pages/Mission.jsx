import { PhoneIncoming, Mail, Zap, Shield, Activity } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fetchScenario } from "../services/apiClient";
import { useGame } from "../context/GameContext";

export default function Mission() {

  const navigate = useNavigate();
  const { setCurrentScenario, level: currentLevel } = useGame();
  const [searchParams] = useSearchParams();
  const level = parseInt(searchParams.get("level") || currentLevel);

  const [scenario, setScenario] = useState(null);
  const [callAccepted, setCallAccepted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [phase, setPhase] = useState("briefing"); // "briefing", "scam", "mcq"
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    fetchScenario(level).then((data) => {
      setScenario(data);
      setCurrentScenario(data);
    });
  }, [level, setCurrentScenario]);

  useEffect(() => {
    if (phase !== "scam") return;
    if (scenario?.type === "voice_call" && !callAccepted) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          navigate(`/result?action=timeout&level=${level}`);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [callAccepted, navigate, scenario, level, phase]);

  if (!scenario) {
    return (
      <div className="container min-vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center">
          <div className="spinner-border text-success mb-3" role="status"></div>
          <p className="text-glow-green font-monospace">INITIALIZING MISSION DATA...</p>
        </div>
      </div>
    );
  }

  const handleScamAction = (action) => {
    if (action === scenario.correctAction) {
      setPhase("mcq");
      clearInterval(timerRef.current);
    } else {
      navigate(`/result?level=${level}&action=${action}`);
    }
  };

  const handleMcqAnswer = (index) => {
    const isCorrect = index === scenario.questions[currentQuestion].correctIndex;
    setMcqAnswers([...mcqAnswers, isCorrect]);
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setShowExplanation(false);
    if (currentQuestion + 1 < scenario.questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // All questions done
      const score = mcqAnswers.filter(a => a).length;
      navigate(`/result?level=${level}&action=success&mcqScore=${score}`);
    }
  };

  const renderBriefingUI = () => (
    <div className="text-start">
      <div className="d-flex align-items-center gap-3 mb-4">
        <div className="bg-success p-3 rounded shadow-glow">
          <Shield size={32} className="text-black" />
        </div>
        <div>
          <h2 className="text-white mb-0" style={{ fontWeight: 800 }}>MISSION BRIEFING</h2>
          <p className="text-success font-monospace mb-0" style={{ fontWeight: 600 }}>PRIORITY: CRITICAL // LEVEL: {level}</p>
        </div>
      </div>

      <div className="bg-black p-4 rounded border border-secondary mb-4 shadow-sm">
        <h5 className="text-primary font-monospace mb-3" style={{ letterSpacing: '2px', fontWeight: 700 }}>OBJECTIVE:</h5>
        <p className="text-white fs-5" style={{ lineHeight: '1.6' }}>
          You are tasked with identifying a potential <strong>{scenario.type === 'email' ? 'Phishing Attempt' : 'Social Engineering Fraud'}</strong>.
          Analyze the communication patterns and metadata to make a split-second decision.
        </p>
        <div className="mt-4 p-3 bg-dark rounded border-start border-4 border-warning">
          <p className="mb-0 text-white italic" style={{ fontWeight: 500 }}>
            "The first line of defense is your intuition. The second is your training."
          </p>
        </div>
      </div>

      <div className="d-flex gap-4">
        <button
          className="btn btn-outline-secondary px-4 font-monospace"
          onClick={() => navigate("/dashboard")}
          style={{ fontWeight: 700 }}
        >
          ABORT MISSION
        </button>
        <button
          className="btn btn-primary flex-grow-1 py-3 shadow-glow"
          onClick={() => setPhase("scam")}
          style={{ fontFamily: 'Orbitron', fontWeight: 800, letterSpacing: '1px' }}
        >
          START DEPLOYMENT
        </button>
      </div>
    </div>
  );

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const renderScamUI = () => (
    <>
      {scenario.type === "email" ? (
        <>
          <div className="d-flex justify-content-between align-items-center mb-4 px-3">
            <h4 className="text-glow-green mb-0 font-monospace" style={{ fontWeight: 800 }}>THREAT VECTOR DETECTED</h4>
            <span className="text-white font-monospace border border-secondary px-2 py-1 bg-dark" style={{ fontWeight: 700 }}>SYSTEM CLOCK: {timeLeft}s</span>
          </div>
          <div className="cyber-mail-client d-flex bg-black rounded overflow-hidden border border-secondary" style={{ height: '520px', boxShadow: '0 0 30px rgba(0,0,0,0.5)' }}>
            <div className="mail-sidebar col-3 border-end border-secondary p-3 d-none d-md-block text-start bg-dark">
              <button className="btn btn-sm btn-outline-success w-100 mb-4 font-monospace" style={{ fontWeight: 700 }}>COMPOSE</button>
              <div className="mail-nav d-flex flex-column gap-2 text-secondary font-monospace" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                <div className="p-2 bg-black text-white rounded border border-secondary border-opacity-50">INBOX (1)</div>
                <div className="p-2">SENT</div>
                <div className="p-2 text-danger opacity-75">SPAM (42)</div>
                <div className="p-2">DELETED</div>
              </div>
            </div>

            <div className="col-12 col-md-9 d-flex flex-column text-start" style={{ background: '#0a0a0c' }}>
              <div className="mail-toolbar border-bottom border-secondary p-2 d-flex gap-4 bg-black">
                <div className="text-secondary cursor-pointer hover-text-white" style={{ fontSize: '0.8rem', fontWeight: 700 }}>← INBOX</div>
                <div className="text-secondary cursor-pointer hover-text-white" style={{ fontSize: '0.8rem', fontWeight: 700 }}>ARCHIVE</div>
                <div className="text-danger cursor-pointer hover-text-white" style={{ fontSize: '0.8rem', fontWeight: 700 }}>REPORT FRAUD</div>
              </div>

              <div className="mail-header p-4 border-bottom border-secondary">
                <h2 className="text-white mb-3" style={{ fontWeight: 900, fontSize: '1.75rem' }}>{scenario.subject}</h2>
                <div className="d-flex align-items-center gap-3">
                  <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                    <Mail size={24} className="text-black" />
                  </div>
                  <div>
                    <p className="mb-0 text-white" style={{ fontWeight: 700, fontSize: '1.1rem' }}>SYSTEM SECURITY &lt;<span className="text-danger">{scenario.sender}</span>&gt;</p>
                    <p className="mb-0 text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>TO: agent@secure.net</p>
                  </div>
                </div>
              </div>

              <div className="mail-body p-4 flex-grow-1 overflow-auto bg-black m-3 rounded shadow-inner border border-secondary border-opacity-25">
                <p className="text-white fs-4 mb-4" style={{ lineHeight: '1.6', fontWeight: 500 }}>
                  {scenario.script}
                </p>
                <div className="mt-5 p-4 border-start border-4 border-primary bg-dark rounded shadow-sm">
                  <p className="text-primary mb-2" style={{ fontWeight: 800, fontSize: '0.8rem', letterSpacing: '1px' }}>EXTERNAL VERIFICATION POINT:</p>
                  <a href="#" className="text-primary text-break fs-5" onClick={(e) => { e.preventDefault(); handleScamAction('click_link'); }} style={{ fontWeight: 600 }}>{scenario.linkUrl}</a>
                </div>
              </div>

              <div className="mail-actions p-4 border-top border-secondary bg-black d-flex gap-4 justify-content-center">
                <button
                  className="btn btn-outline-secondary px-5 py-2 font-monospace"
                  onClick={() => navigate(`/result?level=${level}&action=ignore`)}
                  style={{ fontWeight: 800, color: '#aaa' }}
                >
                  IGNORE
                </button>
                <button
                  className="btn btn-primary px-5 py-2 shadow-glow font-monospace"
                  onClick={() => handleScamAction(scenario.correctAction)}
                  style={{ fontWeight: 900, background: 'var(--accent-blue)', border: 'none' }}
                >
                  PROCEED TO ANALYSIS
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="cyber-phone-ui mx-auto" style={{ maxWidth: '400px', height: '650px', background: '#0a0a0c', border: '12px solid #1a1a1e', borderRadius: '44px', position: 'relative', overflow: 'hidden', boxShadow: '0 0 60px rgba(0,0,0,0.9)' }}>
          {/* Real Status Bar */}
          <div className="phone-statusbar px-4 pt-3 pb-2 d-flex justify-content-between align-items-center text-white" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
            <span>17:28</span>
            <div className="d-flex gap-2 align-items-center opacity-75">
              <Activity size={14} />
              <div className="bg-white rounded-pill" style={{ width: '25px', height: '12px', opacity: 0.8, position: 'relative' }}>
                <div className="bg-success rounded-pill h-100" style={{ width: '80%' }}></div>
              </div>
            </div>
          </div>

          <div className="phone-content h-100 p-4 d-flex flex-column align-items-center">
            {!callAccepted ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-100 text-center d-flex flex-column h-100"
              >
                <div className="mt-5">
                  <h2 className="text-white mb-1" style={{ fontWeight: 800, fontSize: '2rem', letterSpacing: '1px' }}>{scenario.caller}</h2>
                  <p className="text-secondary font-monospace" style={{ fontSize: '0.9rem', letterSpacing: '2px' }}>Calling...</p>
                </div>

                <div className="avatar bg-dark rounded-circle mx-auto my-auto d-flex align-items-center justify-content-center shadow-lg border border-secondary border-opacity-20" style={{ width: '140px', height: '140px' }}>
                  <PhoneIncoming size={64} className={`${scenario.specialEffects === 'glitch' ? 'text-glow-red animate-pulse' : 'text-glow-green'}`} />
                </div>

                <div className="mb-5 pb-4">
                  <div className="d-flex justify-content-around align-items-center w-100 px-4">
                    <div className="text-center">
                      <button
                        className="rounded-circle bg-danger border-0 d-flex align-items-center justify-content-center shadow-lg hover-scale"
                        onClick={() => handleScamAction('hangup')}
                        style={{ width: '75px', height: '75px', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
                      >
                        <PhoneIncoming size={32} className="text-white" style={{ transform: 'rotate(135deg)' }} />
                      </button>
                      <span className="text-secondary font-monospace mt-3 d-block small" style={{ fontWeight: 800, fontSize: '0.7rem' }}>DECLINE</span>
                    </div>

                    <div className="text-center">
                      <button
                        className="rounded-circle bg-success border-0 d-flex align-items-center justify-content-center shadow-lg hover-scale animate-pulse-fast"
                        onClick={() => setCallAccepted(true)}
                        style={{ width: '75px', height: '75px', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)' }}
                      >
                        <PhoneIncoming size={32} className="text-white" />
                      </button>
                      <span className="text-success font-monospace mt-3 d-block small" style={{ fontWeight: 800, fontSize: '0.7rem' }}>ACCEPT</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="w-100 h-100 d-flex flex-column">
                <div className="text-center mt-4 mb-4">
                  <h3 className="text-white mb-0" style={{ fontWeight: 800, fontSize: '1.75rem' }}>{scenario.caller}</h3>
                  <div className="d-flex align-items-center justify-content-center gap-2 mt-1">
                    <span className="text-danger font-monospace fw-bold" style={{ fontSize: '1rem' }}>{formatTime(timeLeft)}</span>
                  </div>
                </div>

                <div className="call-transcript bg-black bg-opacity-40 p-3 rounded-4 border border-white border-opacity-10 mb-3 flex-grow-1 d-flex align-items-center justify-content-center shadow-inner mt-2">
                  <p className="text-white font-monospace italic fs-5 text-center mb-0" style={{ lineHeight: '1.4', opacity: 0.9 }}>
                    "{scenario.script}"
                  </p>
                </div>

                <div className="d-flex flex-column gap-2 mb-4 pb-2 w-100 px-3 mt-auto">
                  <button className="btn btn-danger py-3 fs-5 rounded-pill shadow-glow" style={{ fontWeight: 900, background: '#e11d48', border: 'none', letterSpacing: '1px' }} onClick={() => handleScamAction('hangup')}>END CALL & ANALYZE</button>
                  <button className="btn btn-outline-secondary py-2 fs-6 rounded-pill border-opacity-25" style={{ fontWeight: 700, opacity: 0.6 }} onClick={() => handleScamAction('continue')}>CONTINUE COMMUNICATION</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );

  const renderMcqUI = () => {
    const q = scenario.questions[currentQuestion];
    return (
      <div className="text-start p-2">
        <div className="d-flex justify-content-between align-items-center mb-5 border-bottom border-secondary pb-4">
          <div>
            <h1 className="text-success mb-1" style={{ fontWeight: 900, letterSpacing: '2px' }}>FORENSIC ANALYSIS</h1>
            <p className="text-secondary font-monospace mb-0" style={{ fontWeight: 700 }}>VEC STEP: {currentQuestion + 1} OF {scenario.questions.length}</p>
          </div>
          <div className="bg-primary text-black px-4 py-2 rounded shadow-glow-blue font-monospace" style={{ fontWeight: 900, fontSize: '1.1rem' }}>
            {Math.round(((currentQuestion) / scenario.questions.length) * 100)}% SYNC
          </div>
        </div>

        <div className="mb-5 p-4 bg-black border-start border-4 border-success rounded shadow-sm">
          <p className="text-white fs-3" style={{ fontWeight: 700, lineHeight: '1.3' }}>{q.text}</p>
        </div>

        <div className="d-flex flex-column gap-3 mb-4">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              disabled={showExplanation}
              className={`btn text-start p-4 border-2 shadow-sm ${showExplanation
                ? idx === q.correctIndex ? 'border-success bg-dark text-white' : 'border-danger opacity-40'
                : 'border-secondary bg-dark text-white hover-border-primary'
                }`}
              style={{ fontSize: '1.4rem', transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)' }}
              onClick={() => handleMcqAnswer(idx)}
            >
              <div className="d-flex align-items-center">
                <span className={`me-3 font-monospace border rounded-circle d-flex align-items-center justify-content-center ${showExplanation && idx === q.correctIndex ? 'border-success text-success bg-success bg-opacity-10' : 'border-primary text-primary'}`} style={{ width: '40px', height: '40px', fontSize: '1.2rem', fontWeight: 800 }}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span style={{ fontWeight: 600 }}>{opt}</span>
              </div>
            </button>
          ))}
        </div>

        {showExplanation && (
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mt-5 p-5 bg-dark border border-primary rounded shadow-lg"
            style={{ borderLeftWidth: '8px' }}
          >
            <div className="d-flex align-items-center gap-3 mb-3">
              <Activity size={28} className="text-primary shadow-glow-blue" />
              <h4 className="text-primary mb-0 font-monospace" style={{ letterSpacing: '3px', fontWeight: 900 }}>ANALYST DEBRIEFING</h4>
            </div>
            <p className="text-white fs-4 mb-4" style={{ lineHeight: '1.6', fontWeight: 500 }}>{q.explanation}</p>
            <button
              className="btn btn-primary w-100 py-3 shadow-glow fs-5"
              style={{ fontFamily: 'Orbitron', letterSpacing: '2px', fontWeight: 900 }}
              onClick={nextQuestion}
            >
              {currentQuestion + 1 < scenario.questions.length ? "CONTINUE DEEP SCAN" : "COMPILE FINAL SECURITY REPORT"}
            </button>
          </motion.div>
        )}
      </div>
    );
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      <motion.div
        key={phase}
        className={`cyber-card p-5 text-center ${scenario.type === 'email' || phase === 'mcq' || phase === 'briefing' ? 'col-md-11' : 'col-md-8'} ${scenario.specialEffects === 'glitch' && phase === 'scam' ? 'pulse-border' : ''}`}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ minHeight: '650px', background: 'linear-gradient(180deg, rgba(20,20,25,0.95) 0%, rgba(10,10,12,0.98) 100%)' }}
      >
        {phase === "briefing" ? renderBriefingUI() : (phase === "scam" ? renderScamUI() : renderMcqUI())}
      </motion.div>

      <style>{`
        .hover-border-primary:hover { border-color: var(--accent-blue) !important; box-shadow: 0 0 20px rgba(59, 130, 246, 0.5); transform: translateX(5px); }
        .bg-success-subtle { background: rgba(34, 197, 94, 0.1); }
        .cursor-pointer { cursor: pointer; }
        .shadow-glow { box-shadow: 0 0 15px rgba(34, 197, 94, 0.4); }
        .shadow-glow:hover { box-shadow: 0 0 30px rgba(34, 197, 94, 0.8); }
        .shadow-glow-blue { box-shadow: 0 0 15px rgba(59, 130, 246, 0.4); }
        .shadow-glow-green { box-shadow: 0 0 15px rgba(34, 197, 94, 0.3); }
        .bg-scanlines { background: repeating-linear-gradient(0deg, rgba(0,0,0,0.1), rgba(0,0,0,0.1) 1px, transparent 1px, transparent 2px); background-size: 100% 2px; }
      `}</style>
    </div>
  );
}
