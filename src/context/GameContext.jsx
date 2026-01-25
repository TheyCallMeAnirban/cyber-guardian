import React, { createContext, useContext, useState, useCallback } from "react";

const GameContext = createContext();

export function GameProvider({ children }) {
  const [riskScore, setRiskScore] = useState(0); // 0 corresponds to 100% integrity
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [currentScenario, setCurrentScenario] = useState(null);

  const applyResult = useCallback((delta, mcqScore = 0) => {
    setRiskScore((prev) => Math.min(100, Math.max(0, prev - delta)));

    // Strict XP Logic: 250 XP per correct MCQ question. Max 1000 XP per mission.
    let xpGain = 0;
    if (delta > 0) { // Success in scam part
      xpGain = Math.min(1000, mcqScore * 250);
    }

    setXp((prev) => prev + xpGain);

    // Next level unlocks ONLY if all 4 questions are correct
    if (delta > 0 && mcqScore === 4) {
      setLevel((prev) => Math.min(3, prev + 1));
    }
  }, []);

  const updateScenario = useCallback((scenario) => {
    setCurrentScenario(scenario);
  }, []);

  return (
    <GameContext.Provider value={{
      riskScore,
      xp,
      level,
      currentScenario,
      setCurrentScenario: updateScenario,
      applyResult
    }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
