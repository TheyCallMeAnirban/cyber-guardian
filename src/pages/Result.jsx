import { useSearchParams, useNavigate } from "react-router-dom";
import { ShieldCheck, AlertTriangle, FileText, Target } from "lucide-react";
// import { motion } from "framer-motion";
import { fetchScenario, submitDecision } from "../services/apiClient";
import { useGame } from "../context/GameContext";
import { useEffect, useState, useRef, useMemo } from "react";

export default function Result() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { currentScenario: contextScenario, applyResult, level: currentContextLevel } = useGame();

  const action = params.get("action");
  const levelParam = parseInt(params.get("level") || currentContextLevel);
  const mcqScore = parseInt(params.get("mcqScore") || "0");
  const finalAction = action === "timeout" ? "continue" : action;
  const hasUpdated = useRef(false);

  const result = useMemo(() => {
    if (!action) return null;
    const scenarios = { 1: "report", 2: "hangup", 3: "hangup", 4: "block" };
    const isCorrect = action === "success" || action === scenarios[levelParam];
    const isIgnore = action === "ignore";

    return {
      success: isCorrect || isIgnore,
      deltaScore: isCorrect ? 20 : (isIgnore ? 0 : -30),
      explanation: isCorrect ? "Great job! You identified the trap." :
        (isIgnore ? "Neutral action. You played it safe." : "You fell for the pressure. Digital hygiene is key."),
      mcqScore
    };
  }, [action, levelParam, mcqScore]);

  useEffect(() => {
    if (result && !hasUpdated.current) {
      hasUpdated.current = true;
      applyResult(result.deltaScore, mcqScore);
    }
  }, [result, applyResult, mcqScore]);

  if (!action || !result) {
    navigate("/dashboard");
    return null;
  }

  const isWin = result.success || action === "ignore";

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5 position-relative" style={{ zIndex: 1 }}>
      <div className="cyber-card p-5 text-center col-md-7 fade-in-up"
      >
        {/* Status badge */}
        <div className="label-mono mb-4" style={{ letterSpacing: '3px', color: 'var(--text-dim)' }}>
          CLASSIFIED // REPORT ID: CG-{levelParam}-{Date.now().toString(36).slice(-4).toUpperCase()}
        </div>

        {/* Icon */}
        <div className="mb-4 d-flex justify-content-center scale-in"
        >
          <div className="d-flex align-items-center justify-content-center" style={{
            width: '80px', height: '80px',
            border: `2px solid ${isWin ? 'var(--neon-green)' : 'var(--neon-magenta)'}`,
            borderRadius: '8px',
            background: isWin ? 'rgba(0, 255, 157, 0.05)' : 'rgba(255, 0, 64, 0.05)',
            boxShadow: isWin ? 'var(--glow-green)' : 'var(--glow-magenta)'
          }}>
            {isWin ? (
              <ShieldCheck size={40} style={{ color: 'var(--neon-green)' }} />
            ) : (
              <AlertTriangle size={40} style={{ color: 'var(--neon-magenta)' }} />
            )}
          </div>
        </div>

        {/* Title */}
        <h1 className={`mb-2 ${isWin ? 'text-glow-green' : 'text-glow-red'}`} style={{
          fontWeight: 900, letterSpacing: '4px', fontSize: '1.8rem'
        }}>
          {isWin ? "MISSION ACCOMPLISHED" : "SECURITY BREACH"}
        </h1>
        <p className="label-mono mb-4" style={{ color: 'var(--text-secondary)' }}>
          {isWin ? "THREAT NEUTRALIZED SUCCESSFULLY" : "DEFENSIVE PERIMETER COMPROMISED"}
        </p>

        {/* MCQ Score */}
        {action === "success" && (
          <div className="hud-panel-green mb-4 text-start fade-in-up"
          >
            <div className="label-mono mb-2" style={{ color: 'var(--neon-green)' }}>
              <Target size={12} className="me-1" /> THREAT ANALYSIS ACCURACY
            </div>
            <div className="d-flex align-items-center gap-3 mt-2">
              <div className="d-flex gap-2">
                {[1, 2, 3, 4].map(idx => (
                  <div
                    key={idx}
                    style={{
                      width: '16px', height: '16px', borderRadius: '3px',
                      background: idx <= result.mcqScore ? 'var(--neon-green)' : 'rgba(0, 240, 255, 0.1)',
                      border: `1px solid ${idx <= result.mcqScore ? 'var(--neon-green)' : 'rgba(0, 240, 255, 0.15)'}`,
                      boxShadow: idx <= result.mcqScore ? '0 0 8px var(--neon-green)' : 'none'
                    }}
                  ></div>
                ))}
              </div>
              <span style={{
                fontFamily: 'Orbitron', fontWeight: 700, fontSize: '1rem',
                color: '#fff'
              }}>
                {result.mcqScore} / 4 Vectors Identified
              </span>
            </div>
          </div>
        )}

        {/* Ignore result */}
        {action === "ignore" && (
          <div className="hud-panel-yellow mb-4 text-start fade-in-up"
          >
            <p className="mb-1" style={{ color: '#fff', fontWeight: 600 }}>Defensive protocol: Threat ignored</p>
            <p className="mb-0" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              While safe, next time try to <strong style={{ color: 'var(--neon-cyan)' }}>ANALYZE</strong> the threat for deeper forensic training.
            </p>
          </div>
        )}

        {/* Explanation */}
        <div className="hud-panel mb-4 text-start">
          <div className="label-mono mb-2" style={{ color: 'var(--neon-cyan)' }}>
            <FileText size={12} className="me-1" /> DEBRIEF
          </div>
          <p className="mb-0" style={{ fontSize: '1.05rem', lineHeight: '1.6', color: 'var(--text-primary)' }}>
            {action === "ignore"
              ? "Your defensive protocol was sufficient. The threat has been neutralized by avoidance."
              : isWin
                ? "You successfully identified and analyzed all primary threat vectors."
                : result.explanation}
          </p>
        </div>

        {/* Action */}
        <button className="cyber-btn-primary w-100 py-3 mt-3 hover-scale"
          style={{ borderRadius: '4px' }}
          onClick={() => navigate("/dashboard")}
        >
          {isWin ? "RETURN TO COMMAND CENTER" : "RETRY MISSION"}
        </button>
      </div>
    </div>
  );
}
