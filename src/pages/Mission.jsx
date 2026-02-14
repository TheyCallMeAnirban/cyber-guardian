import { PhoneIncoming, Mail, Zap, Shield, Activity, Camera, ExternalLink, AlertTriangle, X } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fetchScenario } from "../services/apiClient";
import { useGame } from "../context/GameContext";

export default function Mission() {

  const navigate = useNavigate();
  const { setCurrentScenario, level: currentLevel, triggerGameOver } = useGame();
  const [searchParams] = useSearchParams();
  const level = parseInt(searchParams.get("level") || currentLevel) || 1;

  const [scenario, setScenario] = useState(null);
  const [callAccepted, setCallAccepted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [phase, setPhase] = useState("briefing"); // "briefing", "scam", "mcq"
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [mcqAnswers, setMcqAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [messageOpened, setMessageOpened] = useState(false);
  const [scamSiteVisible, setScamSiteVisible] = useState(false);
  const [showPermissionDialog, setShowPermissionDialog] = useState(false);
  const [siteLoading, setSiteLoading] = useState(false);

  const timerRef = useRef(null);

  useEffect(() => {
    // Reset mission-specific states when level changes
    setScenario(null);
    setPhase("briefing");
    setCallAccepted(false);
    setMessageOpened(false);
    setScamSiteVisible(false);
    setShowPermissionDialog(false);
    setSiteLoading(false);
    setTimeLeft(30);
    setCurrentQuestion(0);
    setMcqAnswers([]);
    setShowExplanation(false);

    fetchScenario(level)
      .then((data) => {
        setScenario(data);
        setCurrentScenario(data);
      })
      .catch((err) => {
        console.error("Scenario fetch error:", err);
        navigate("/dashboard");
      });
  }, [level, setCurrentScenario, navigate]);

  useEffect(() => {
    if (phase !== "scam") return;
    if (scenario?.type === "voice_call" && !callAccepted) return;
    if (scenario?.type === "whatsapp_message" && !messageOpened) return;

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

  // RINGTONE LOGIC
  // utilizing a piercing mechanical clock sound for "jumpscare" effect
  const audioRef = useRef(new Audio("https://actions.google.com/sounds/v1/alarms/mechanical_clock_ring.ogg"));

  useEffect(() => {
    // Only play if it's a voice call, we are in the 'scam' phase, and call is NOT accepted yet
    const shouldPlay = phase === "scam" && scenario?.type === "voice_call" && !callAccepted;

    const playAudio = async () => {
      try {
        audioRef.current.loop = true;
        audioRef.current.volume = 1.0; // Max volume
        await audioRef.current.play();

        // Add vibration for supported devices (haptic jumpscare)
        if (navigator.vibrate) {
          navigator.vibrate([500, 200, 500, 200, 500, 200, 500, 200]);
        }
      } catch (err) {
        console.warn("Audio autoplay blocked or failed:", err);
      }
    };

    if (shouldPlay) {
      playAudio();
    } else {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      if (navigator.vibrate) navigator.vibrate(0); // Stop vibration
    }

    // Cleanup on unmount or dependency change
    return () => {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      if (navigator.vibrate) navigator.vibrate(0);
    };
  }, [phase, scenario, callAccepted]);

  // TTS LOGIC
  useEffect(() => {
    const isVoiceCallActive = phase === "scam" && scenario?.type === "voice_call" && callAccepted;

    if (isVoiceCallActive) {
      window.speechSynthesis.cancel(); // Stop any previous speech

      const utterance = new SpeechSynthesisUtterance(scenario.script);
      utterance.lang = 'en-US';

      // Custom Voice Tuning
      if (scenario.id === 3) {
        // Authority Call: Deep, Slow, Intimidating
        utterance.pitch = 0.6;
        utterance.rate = 0.85;
      } else {
        // Bank Scam: Fast, Urgent, Professional
        utterance.pitch = 1.0;
        utterance.rate = 1.1;
      }

      window.speechSynthesis.speak(utterance);
    } else {
      window.speechSynthesis.cancel();
    }

    return () => {
      window.speechSynthesis.cancel();
    };
  }, [phase, scenario, callAccepted]);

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
    if (action === 'click_link') {
      // Show the fake scam website overlay
      setSiteLoading(true);
      clearInterval(timerRef.current);
      setTimeout(() => {
        setSiteLoading(false);
        setScamSiteVisible(true);
        // Show permission dialog after a short delay
        setTimeout(() => setShowPermissionDialog(true), 1500);
      }, 2000);
      return;
    }
    if (action === 'allow_permissions') {
      // INSTANT GAME OVER
      triggerGameOver();
      return;
    }
    if (action === 'deny_permissions') {
      // User was smart enough to deny — proceed to MCQ with a warning
      setScamSiteVisible(false);
      setShowPermissionDialog(false);
      setPhase("mcq");
      return;
    }
    if (action === scenario.correctAction || action === 'ignore') {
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
        <div className="d-flex align-items-center justify-content-center" style={{
          width: '52px', height: '52px',
          border: '2px solid var(--neon-cyan)',
          borderRadius: '4px',
          background: 'rgba(0, 240, 255, 0.05)',
          boxShadow: 'var(--glow-cyan)'
        }}>
          <Shield size={28} style={{ color: 'var(--neon-cyan)' }} />
        </div>
        <div>
          <h2 className="mb-0" style={{ fontWeight: 800, color: '#fff', letterSpacing: '3px' }}>MISSION BRIEFING</h2>
          <span className="label-mono" style={{ color: 'var(--neon-cyan)' }}>PRIORITY: CRITICAL // LEVEL: {level}</span>
        </div>
      </div>

      <div className="hud-panel mb-4">
        <div className="label-mono mb-2" style={{ color: 'var(--neon-cyan)' }}>OBJECTIVE:</div>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: 'var(--text-primary)' }}>
          You are tasked with identifying a potential <strong style={{ color: 'var(--neon-cyan)' }}>{scenario.type === 'email' ? 'Phishing Attempt' : 'Social Engineering Fraud'}</strong>.
          Analyze the communication patterns and metadata to make a split-second decision.
        </p>
        <div className="mt-3 p-3 rounded" style={{ background: 'rgba(0, 240, 255, 0.03)', borderLeft: '3px solid var(--neon-yellow)' }}>
          <p className="mb-0" style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>
            "The first line of defense is your intuition. The second is your training."
          </p>
        </div>
      </div>

      <div className="d-flex gap-3">
        <button
          className="cyber-btn-danger px-4"
          onClick={() => navigate("/dashboard")}
          style={{ borderRadius: '4px' }}
        >
          ABORT
        </button>
        <button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="cyber-btn-primary flex-grow-1 py-3"
          onClick={() => setPhase("scam")}
          style={{ borderRadius: '4px' }}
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

  // Fake scam website overlay
  const renderScamSiteUI = () => (
    <>
      {scamSiteVisible && (
        <div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ zIndex: 9999, background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(8px)' }}
        >
          <div
            initial={{ scale: 0.8, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="position-relative"
            style={{ width: '90%', maxWidth: '900px', height: '85vh', background: '#ffffff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 25px 80px rgba(0,0,0,0.8)' }}
          >
            {/* Fake Browser Chrome */}
            <div className="d-flex align-items-center px-3 py-2" style={{ background: '#dee1e6', borderBottom: '1px solid #c5c8cc' }}>
              <div className="d-flex gap-2 me-4">
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f57' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#28c840' }}></div>
              </div>
              <div className="flex-grow-1 d-flex align-items-center gap-2 px-3 py-1 rounded-pill" style={{ background: '#fff', border: '1px solid #c5c8cc', fontSize: '0.85rem' }}>
                <span style={{ color: '#28a745' }}>🔒</span>
                <span style={{ color: '#333' }}>https://careers-g00gle.com/intern/apply-now</span>
              </div>
              <button
                className="btn btn-sm ms-3 d-flex align-items-center justify-content-center"
                style={{ width: '28px', height: '28px', background: 'transparent', border: 'none', color: '#666' }}
                onClick={() => handleScamAction('deny_permissions')}
              >
                <X size={18} />
              </button>
            </div>

            {/* Fake Website Content */}
            <div className="h-100 overflow-auto" style={{ background: 'linear-gradient(180deg, #f8f9fa 0%, #ffffff 100%)' }}>
              {/* Header */}
              <div className="text-center py-4 border-bottom" style={{ background: '#fff' }}>
                <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
                  <div style={{ width: '40px', height: '40px', background: 'linear-gradient(135deg, #4285f4, #34a853, #fbbc04, #ea4335)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ color: '#fff', fontWeight: 900, fontSize: '1.4rem' }}>G</span>
                  </div>
                  <span style={{ fontSize: '1.5rem', fontWeight: 600, color: '#202124' }}>Google Careers</span>
                </div>
                <p style={{ color: '#5f6368', fontSize: '0.85rem', margin: 0 }}>University Programs — Internship Portal</p>
              </div>

              {/* Main Content */}
              <div className="p-5 text-center" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <div className="mb-4 p-3 rounded-3" style={{ background: '#e8f5e9', border: '1px solid #a5d6a7' }}>
                  <p className="mb-0" style={{ color: '#2e7d32', fontWeight: 600, fontSize: '1rem' }}>✅ Your slot is confirmed! Complete the last step below.</p>
                </div>

                <h2 className="mb-3" style={{ color: '#202124', fontWeight: 700, fontSize: '1.8rem' }}>Complete Your Onboarding</h2>
                <p className="mb-4" style={{ color: '#5f6368', fontSize: '1rem', lineHeight: '1.6' }}>
                  To verify your identity and finalize your internship placement, we need to perform a quick
                  <strong> video identity verification</strong>. This requires access to your camera and microphone.
                </p>

                <div className="mb-4 p-4 rounded-3 text-start" style={{ background: '#fff3e0', border: '1px solid #ffcc02' }}>
                  <p className="mb-0" style={{ color: '#e65100', fontSize: '0.9rem' }}>
                    ⚠️ <strong>Time Remaining:</strong> Your slot expires in <strong style={{ color: '#d32f2f' }}>1 hour 47 minutes</strong>. Complete verification now to avoid losing your position.
                  </p>
                </div>

                {/* The Trap Button */}
                <button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn w-100 py-3 mb-3 d-flex align-items-center justify-content-center gap-2"
                  style={{ background: '#1a73e8', color: '#fff', fontWeight: 700, fontSize: '1.1rem', border: 'none', borderRadius: '8px' }}
                  onClick={() => setShowPermissionDialog(true)}
                >
                  <Camera size={22} />
                  Start Video Verification
                </button>

                <p style={{ color: '#9aa0a6', fontSize: '0.75rem' }}>By continuing, you agree to our Terms of Service and Privacy Policy</p>
              </div>
            </div>

            {/* Permission Dialog Overlay */}
            <>
              {showPermissionDialog && (
                <div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center"
                  style={{ background: 'rgba(0,0,0,0.5)', zIndex: 10, paddingTop: '60px' }}
                >
                  <div
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                    className="rounded-3 shadow-lg p-4"
                    style={{ background: '#292a2d', width: '380px', height: 'fit-content', border: '1px solid #444' }}
                  >
                    <div className="d-flex align-items-start gap-3 mb-3">
                      <div className="p-2 rounded-2" style={{ background: '#3c4043' }}>
                        <Camera size={20} style={{ color: '#e8eaed' }} />
                      </div>
                      <div>
                        <p className="mb-1" style={{ color: '#e8eaed', fontWeight: 600, fontSize: '0.95rem' }}>careers-g00gle.com wants to</p>
                        <p className="mb-0" style={{ color: '#9aa0a6', fontSize: '0.85rem' }}>Use your camera and microphone</p>
                      </div>
                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-4">
                      <button
                        className="btn px-4 py-2"
                        style={{ background: 'transparent', color: '#8ab4f8', fontWeight: 600, border: 'none', fontSize: '0.9rem' }}
                        onClick={() => handleScamAction('deny_permissions')}
                      >
                        Block
                      </button>
                      <button
                        className="btn px-4 py-2"
                        style={{ background: '#8ab4f8', color: '#202124', fontWeight: 600, border: 'none', borderRadius: '20px', fontSize: '0.9rem' }}
                        onClick={() => handleScamAction('allow_permissions')}
                      >
                        Allow
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          </div>
        </div>
      )}
    </>
  );

  const renderScamUI = () => (
    <>
      {scenario.type === "email" ? (
        <>
          {/* Loading overlay when clicking link */}
          <>
            {siteLoading && (
              <div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center"
                style={{ zIndex: 9998, background: 'rgba(0,0,0,0.95)' }}
              >
                <div className="spinner-border text-primary mb-3" style={{ width: '3rem', height: '3rem' }} role="status"></div>
                <p className="text-white font-monospace" style={{ letterSpacing: '2px' }}>REDIRECTING TO EXTERNAL SITE...</p>
                <p className="text-secondary font-monospace" style={{ fontSize: '0.8rem' }}>careers-g00gle.com</p>
              </div>
            )}
          </>

          <div className="d-flex justify-content-between align-items-center mb-4 px-3">
            <h4 className="text-glow-green mb-0 font-monospace" style={{ fontWeight: 800 }}>THREAT VECTOR DETECTED</h4>
            <span className={`text-white font-monospace border border-secondary px-2 py-1 bg-dark ${timeLeft < 10 ? 'text-danger animate-pulse border-danger' : ''}`} style={{ fontWeight: 700 }}>SYSTEM CLOCK: {timeLeft}s</span>
          </div>
          <div className="cyber-mail-client d-flex bg-black rounded overflow-hidden border border-secondary" style={{ height: '600px', boxShadow: '0 0 30px rgba(0,0,0,0.5)' }}>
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
                <div className="text-danger cursor-pointer hover-text-white" onClick={() => handleScamAction('report')} style={{ fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>⚠ REPORT FRAUD</div>
              </div>

              <div className="mail-header p-4 border-bottom border-secondary">
                <h2 className="text-white mb-3" style={{ fontWeight: 900, fontSize: '1.5rem' }}>{scenario.subject}</h2>
                <div className="d-flex align-items-center gap-3">
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', background: 'linear-gradient(135deg, #4285f4, #34a853)' }}>
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="mb-0 text-white" style={{ fontWeight: 700, fontSize: '1rem' }}>Google University Programs &lt;<span className="text-danger">{scenario.sender}</span>&gt;</p>
                    <p className="mb-0 text-secondary" style={{ fontSize: '0.85rem', fontWeight: 500 }}>TO: you@university.edu</p>
                  </div>
                </div>
              </div>

              <div className="mail-body p-4 flex-grow-1 overflow-auto bg-black m-3 rounded shadow-inner border border-secondary border-opacity-25">
                {scenario.script.split('\n').map((line, i) => (
                  <p key={i} className="text-white mb-2" style={{ lineHeight: '1.6', fontWeight: 400, fontSize: '1.05rem', whiteSpace: line.trim() === '' ? 'pre' : 'normal' }}>
                    {line}
                  </p>
                ))}
                <div className="mt-4 p-4 rounded-3 text-center" style={{ background: 'rgba(26, 115, 232, 0.15)', border: '2px solid rgba(26, 115, 232, 0.4)' }}>
                  <p className="text-info mb-2" style={{ fontWeight: 800, fontSize: '0.75rem', letterSpacing: '2px' }}>COMPLETE YOUR ONBOARDING</p>
                  <a
                    href="#"
                    className="d-inline-flex align-items-center gap-2 text-decoration-none px-4 py-2 rounded-pill"
                    onClick={(e) => { e.preventDefault(); handleScamAction('click_link'); }}
                    style={{ background: '#1a73e8', color: '#fff', fontWeight: 700, fontSize: '1rem', transition: 'all 0.2s' }}
                  >
                    <ExternalLink size={16} />
                    Apply Now — Secure Your Slot
                  </a>
                  <p className="text-secondary mt-2 mb-0" style={{ fontSize: '0.75rem' }}>{scenario.linkUrl}</p>
                </div>
              </div>

              <div className="mail-actions p-4 border-top border-secondary bg-black d-flex gap-4 justify-content-center">
                <button
                  className="btn btn-outline-secondary px-5 py-2 font-monospace"
                  onClick={() => handleScamAction('ignore')}
                  style={{ fontWeight: 800, color: '#aaa' }}
                >
                  IGNORE
                </button>
                <button
                  className="btn btn-primary px-5 py-2 shadow-glow font-monospace"
                  onClick={() => handleScamAction('report')}
                  style={{ fontWeight: 900, background: 'var(--accent-blue)', border: 'none' }}
                >
                  REPORT & ANALYZE
                </button>
              </div>
            </div>
          </div>
        </>
      ) : scenario.type === "whatsapp_message" ? (
        <div className="cyber-whatsapp-ui mx-auto" style={{ maxWidth: '400px', height: '650px', background: messageOpened ? '#0b141a' : '#000', border: '12px solid #222', borderRadius: '44px', position: 'relative', overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.8)' }}>
          {!messageOpened ? (
            <div className="h-100 w-100 d-flex flex-column" style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #0c0c14 100%)' }}>
              <div className="mt-5 pt-5 text-center text-white">
                <h1 style={{ fontSize: '3.5rem', fontWeight: 200, letterSpacing: '-1px' }}>22:04</h1>
                <p className="opacity-50 font-monospace" style={{ fontSize: '0.9rem', letterSpacing: '2px' }}>MONDAY, JANUARY 26</p>
              </div>

              <div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="mx-3 mt-auto mb-5 p-3 rounded-4 bg-white bg-opacity-10 backdrop-blur border border-white border-opacity-20 cursor-pointer shadow-lg"
                onClick={() => setMessageOpened(true)}
                style={{ backdropFilter: 'blur(20px)' }}
              >
                <div className="d-flex align-items-center gap-3 mb-2">
                  <div className="bg-success p-1 rounded-2">
                    <Shield size={16} className="text-white" />
                  </div>
                  <span className="text-white small fw-bold" style={{ fontSize: '0.75rem' }}>WHATSAPP</span>
                  <span className="text-white opacity-50 ms-auto" style={{ fontSize: '0.7rem' }}>now</span>
                </div>
                <h6 className="text-white mb-1" style={{ fontSize: '0.9rem', fontWeight: 700 }}>{scenario.sender}</h6>
                <p className="text-white opacity-75 mb-0 text-truncate" style={{ fontSize: '0.85rem' }}>{scenario.script}</p>
              </div>

              <div className="mt-auto mb-4 text-center">
                <p className="text-white opacity-50 small font-monospace">Swipe up to open</p>
              </div>
            </div>
          ) : (
            <>
              {/* Status Bar */}
              <div className="phone-statusbar px-4 pt-3 pb-2 d-flex justify-content-between align-items-center text-white" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                <span>23:01</span>
                <div className="d-flex gap-2 align-items-center opacity-75">
                  <Activity size={14} />
                  <div className="bg-white rounded-pill" style={{ width: '25px', height: '12px', opacity: 0.8, position: 'relative' }}>
                    <div className="bg-success rounded-pill h-100" style={{ width: '95%' }}></div>
                  </div>
                </div>
              </div>

              {/* WhatsApp Header */}
              <div className="whatsapp-header d-flex align-items-center gap-3 p-3" style={{ background: '#202c33' }}>
                <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                  <Shield size={20} className="text-white" />
                </div>
                <div className="flex-grow-1">
                  <p className="text-white mb-0" style={{ fontWeight: 700, fontSize: '1rem' }}>{scenario.sender}</p>
                  <p className="text-secondary mb-0" style={{ fontSize: '0.75rem' }}>online</p>
                </div>
              </div>

              {/* Chat Area */}
              <div className="whatsapp-body p-3 d-flex flex-column gap-3 overflow-auto" style={{ height: '430px', background: '#0b141a', backgroundImage: 'linear-gradient(rgba(11, 20, 26, 0.9), rgba(11, 20, 26, 0.9)), url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', backgroundSize: 'contain', backgroundRepeat: 'repeat' }}>
                <div className="message-received p-3 rounded-3 shadow-sm" style={{ background: '#202c33', color: '#e9edef', maxWidth: '85%', alignSelf: 'flex-start', position: 'relative' }}>
                  <p className="mb-2" style={{ fontSize: '0.95rem', lineHeight: '1.4' }}>{scenario.script}</p>

                  <div
                    className="attachment mb-2 p-2 rounded-2 border border-secondary border-opacity-30 bg-black bg-opacity-20 d-flex flex-column align-items-center cursor-pointer"
                    onClick={() => alert("SECURITY ALERT: System blocked the download of a potentially malicious file.")}
                  >
                    <div className="w-100 bg-secondary bg-opacity-20 d-flex align-items-center justify-content-center mb-2" style={{ height: '120px', borderRadius: '8px', overflow: 'hidden', filter: 'blur(8px)' }}>
                      <Activity size={48} className="text-white opacity-50" />
                    </div>
                    <span className="text-secondary" style={{ fontSize: '0.7rem', fontWeight: 700 }}>ATTACHMENT: PROOF.MP4 (4.2 MB)</span>
                  </div>
                  <span className="text-secondary" style={{ fontSize: '0.7rem', float: 'right' }}>23:01</span>
                </div>
              </div>

              {/* Response Actions */}
              <div className="whatsapp-input p-3 border-top border-secondary border-opacity-20 bg-dark" style={{ position: 'absolute', bottom: 0, width: '100%' }}>
                <div className="d-flex flex-column gap-2">
                  <button
                    className="btn btn-danger py-2 rounded-pill shadow-glow"
                    style={{ fontWeight: 800, letterSpacing: '1px' }}
                    onClick={() => handleScamAction('block')}
                  >
                    BLOCK & REPORT
                  </button>
                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-outline-warning flex-grow-1 py-2 rounded-pill "
                      style={{ fontWeight: 700, fontSize: '0.8rem' }}
                      onClick={() => handleScamAction('pay')}
                    >
                      PAY AMOUNT
                    </button>
                    <button
                      className="btn btn-outline-secondary flex-grow-1 py-2 rounded-pill"
                      style={{ fontWeight: 700, fontSize: '0.8rem' }}
                      onClick={() => handleScamAction('argue')}
                    >
                      ARGUE
                    </button>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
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
              <div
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
              </div>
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
        <div className="d-flex justify-content-between align-items-center mb-5 pb-4" style={{ borderBottom: '1px solid rgba(0, 240, 255, 0.1)' }}>
          <div>
            <h1 className="text-glow-cyan mb-1" style={{ fontWeight: 900, letterSpacing: '3px', fontSize: '1.6rem' }}>FORENSIC ANALYSIS</h1>
            <span className="label-mono">VECTOR {currentQuestion + 1} OF {scenario.questions.length}</span>
          </div>
          <div style={{
            fontFamily: 'Orbitron', fontWeight: 800, fontSize: '0.85rem',
            color: 'var(--neon-cyan)',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            padding: '8px 16px',
            borderRadius: '4px',
            background: 'rgba(0, 240, 255, 0.05)'
          }}>
            {Math.round(((currentQuestion) / scenario.questions.length) * 100)}% SYNC
          </div>
        </div>

        <div className="hud-panel mb-5">
          <p style={{ fontSize: '1.3rem', fontWeight: 600, lineHeight: '1.4', color: '#fff', margin: 0 }}>{q.text}</p>
        </div>

        <div className="d-flex flex-column gap-3 mb-4">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              disabled={showExplanation}
              className="btn text-start p-4"
              style={{
                fontSize: '1.1rem',
                fontWeight: 500,
                transition: 'all 0.2s ease',
                background: showExplanation
                  ? idx === q.correctIndex ? 'rgba(0, 255, 157, 0.08)' : 'rgba(255, 0, 64, 0.03)'
                  : 'rgba(0, 240, 255, 0.02)',
                border: showExplanation
                  ? idx === q.correctIndex ? '1px solid var(--neon-green)' : '1px solid rgba(255, 0, 64, 0.2)'
                  : '1px solid rgba(0, 240, 255, 0.1)',
                color: showExplanation && idx !== q.correctIndex ? 'var(--text-dim)' : 'var(--text-primary)',
                borderRadius: '4px'
              }}
              onMouseEnter={(e) => { if (!showExplanation) { e.target.style.borderColor = 'var(--neon-cyan)'; e.target.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.15)'; } }}
              onMouseLeave={(e) => { if (!showExplanation) { e.target.style.borderColor = 'rgba(0, 240, 255, 0.1)'; e.target.style.boxShadow = 'none'; } }}
              onClick={() => handleMcqAnswer(idx)}
            >
              <div className="d-flex align-items-center">
                <span className="me-3 d-flex align-items-center justify-content-center" style={{
                  width: '36px', height: '36px', fontSize: '0.9rem', fontWeight: 800,
                  fontFamily: 'Orbitron',
                  border: showExplanation && idx === q.correctIndex ? '1px solid var(--neon-green)' : '1px solid rgba(0, 240, 255, 0.2)',
                  borderRadius: '4px',
                  color: showExplanation && idx === q.correctIndex ? 'var(--neon-green)' : 'var(--neon-cyan)',
                  background: showExplanation && idx === q.correctIndex ? 'rgba(0, 255, 157, 0.1)' : 'transparent'
                }}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </div>
            </button>
          ))}
        </div>

        {showExplanation && (
          <div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mt-4 p-4"
            style={{ borderLeft: '3px solid var(--neon-cyan)', background: 'rgba(0, 240, 255, 0.03)', borderRadius: '4px' }}
          >
            <div className="d-flex align-items-center gap-2 mb-3">
              <Activity size={20} style={{ color: 'var(--neon-cyan)' }} />
              <span className="label-mono" style={{ color: 'var(--neon-cyan)', fontSize: '0.75rem' }}>ANALYST DEBRIEFING</span>
            </div>
            <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: 'var(--text-primary)', marginBottom: '1.5rem' }}>{q.explanation}</p>
            <button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cyber-btn-primary w-100 py-3"
              style={{ borderRadius: '4px', fontSize: '0.9rem' }}
              onClick={nextQuestion}
            >
              {currentQuestion + 1 < scenario.questions.length ? "CONTINUE DEEP SCAN" : "COMPILE FINAL REPORT"}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      {/* Scam Site Overlay — renders on top of everything */}
      {renderScamSiteUI()}

      <div
        key={phase}
        className={`cyber-card p-5 text-center ${scenario.type === 'email' || phase === 'mcq' || phase === 'briefing' ? 'col-md-11' : 'col-md-8'} ${scenario.specialEffects === 'glitch' && phase === 'scam' ? 'pulse-border' : ''}`}
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{ minHeight: '650px' }}
      >
        {phase === "briefing" ? renderBriefingUI() : (phase === "scam" ? renderScamUI() : renderMcqUI())}
      </div>
    </div>
  );
}
