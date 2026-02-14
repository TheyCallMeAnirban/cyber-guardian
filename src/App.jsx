import { BrowserRouter, Routes, Route, useNavigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import Home from "./pages/Home";
import Mission from "./pages/Mission";
import Result from "./pages/Result";
import Dashboard from "./pages/Dashboard";
import GameOver from "./pages/GameOver";
import GameWin from "./pages/GameWin";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useGame } from "./context/GameContext";

function GameMonitor() {
  const { riskScore, xp } = useGame();
  const navigate = useNavigate();

  useEffect(() => {
    if (riskScore >= 100) {
      navigate('/game-over');
    } else if (xp >= 4000) {
      navigate('/game-win');
    }
  }, [riskScore, xp, navigate]);

  return null;
}

function MainLayout() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-black text-white">
      <Navbar />
      <main className="flex-grow-1 position-relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <GameMonitor />
      <Routes>
        <Route path="/game-over" element={<GameOver />} />
        <Route path="/game-win" element={<GameWin />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/result" element={<Result />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
