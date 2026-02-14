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

    setXp((prev) => Math.min(4000, prev + xpGain));
  }, []);

  const updateScenario = useCallback((scenario) => {
    setCurrentScenario(scenario);
  }, []);

  const resetGame = useCallback(() => {
    setRiskScore(0);
    setXp(0);
    setLevel(1);
    setCurrentScenario(null);
  }, []);

  const triggerGameOver = useCallback(() => {
    setRiskScore(100);
  }, []);

  return (
    <GameContext.Provider value={{
      riskScore,
      xp,
      level,
      currentScenario,
      setCurrentScenario: updateScenario,
      applyResult,
      resetGame,
      triggerGameOver
    }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
