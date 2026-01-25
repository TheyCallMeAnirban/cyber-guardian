import { useSearchParams, useNavigate } from "react-router-dom";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";
import { submitDecision } from "../services/apiClient";
import { useGame } from "../context/GameContext";
import { useEffect, useState } from "react";

export default function Result() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { currentScenario, applyResult, level: currentContextLevel } = useGame();

  const action = params.get("action");
  const levelParam = parseInt(params.get("level") || currentContextLevel);
  const mcqScore = parseInt(params.get("mcqScore") || "0");
  const finalAction = action === "timeout" ? "continue" : action;
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!currentScenario || !action) return;

    let isMounted = true;

    const evaluate = async () => {
      // If we finished MCQs, we already passed the scam part correctly
      const evaluationAction = action === "success" ? currentScenario.correctAction : finalAction;

      const res = await submitDecision({
        scenarioId: currentScenario.id,
        action: evaluationAction,
        level: levelParam
      });

      if (isMounted) {
        applyResult(res.deltaScore, mcqScore);
        setResult({ ...res, mcqScore });
      }
    };

    evaluate();

    return () => {
      isMounted = false;
    };
  }, [currentScenario, action, applyResult, levelParam, finalAction, mcqScore]);

  if (!result) {
    return (
      <div className="container min-vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center">
          <div className="spinner-border text-success mb-3" role="status"></div>
          <p className="text-glow-green font-monospace">COMPILING MISSION REPORT...</p>
        </div>
      </div>
    );
  }

  const isWin = action === "success" || action === "ignore";

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center py-5">
      <motion.div
        className={`cyber-card p-5 text-center col-md-7 ${isWin ? 'border-success' : 'border-danger'}`}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        style={{ background: 'rgba(0, 0, 0, 0.9)', boxShadow: isWin ? '0 0 30px rgba(34, 197, 94, 0.2)' : '0 0 30px rgba(239, 68, 68, 0.2)' }}
      >
        {isWin ? (
          <ShieldCheck size={100} className="text-success mb-4 text-glow-green" />
        ) : (
          <AlertTriangle size={100} className="text-danger mb-4 text-glow-red" />
        )}

        <h1 className={`mb-4 ${isWin ? 'text-success' : 'text-danger'}`} style={{ fontWeight: 800, letterSpacing: '2px' }}>
          {isWin ? "MISSION ACCOMPLISHED" : "SECURITY BREACH"}
        </h1>

        {action === "success" && (
          <div className="mb-4 p-4 bg-black rounded border border-secondary shadow-sm">
            <h5 className="text-secondary font-monospace mb-3" style={{ fontSize: '0.9rem' }}>THREAT ANALYSIS ACCURACY</h5>
            <div className="d-flex justify-content-center gap-3 mt-2">
              {[1, 2, 3, 4].map(idx => (
                <div
                  key={idx}
                  className={`rounded-circle ${idx <= result.mcqScore ? 'bg-success shadow-glow' : 'bg-dark border border-secondary'}`}
                  style={{ width: '20px', height: '20px' }}
                ></div>
              ))}
            </div>
            <p className="mt-3 text-white fs-4" style={{ fontWeight: 700 }}>{result.mcqScore} / 4 Correct Vectors Identified</p>
          </div>
        )}

        {action === "ignore" && (
          <div className="mb-4 p-4 bg-black rounded border border-success border-opacity-25">
            <p className="text-success fs-4 mb-0" style={{ fontWeight: 600 }}>Decisive action: You ignored a potential threat.</p>
            <p className="text-secondary mt-2">While safe, next time try to <strong>ANALYZE</strong> the threat for deeper forensic training.</p>
          </div>
        )}

        <div className="bg-dark p-4 rounded mb-5 border border-secondary shadow-lg">
          <p className="text-white mb-0 font-monospace fs-5" style={{ lineHeight: '1.4' }}>
            {action === "ignore"
              ? "Your defensive protocol was sufficient. The threat has been neutralized by avoidance."
              : isWin
                ? "You successfully identified and analyzed all primary threat vectors."
                : result.explanation}
          </p>
        </div>

        <div className="d-flex flex-column gap-3 px-md-5">
          <button
            className="btn cyber-btn py-3 fs-5"
            style={{ fontWeight: 700 }}
            onClick={() => navigate("/dashboard")}
          >
            {isWin ? "RETURN TO COMMAND CENTER" : "RETRY MISSION"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
