import { Shield, Zap, Target, Menu, Home, Activity } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useGame } from "../context/GameContext";
import { motion } from "framer-motion";

export default function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();
    const { riskScore, xp, level } = useGame();

    const isHome = location.pathname === "/";

    return (
        <nav className="navbar navbar-expand-lg border-bottom border-secondary py-3 px-4 bg-black sticky-top shadow-lg">
            <div className="container-fluid">
                <div
                    className="navbar-brand d-flex align-items-center gap-2 cursor-pointer"
                    onClick={() => navigate("/")}
                    style={{ cursor: 'pointer' }}
                >
                    <div className="bg-success p-2 rounded shadow-glow">
                        <Shield size={24} className="text-black" />
                    </div>
                    <span className="text-white font-monospace" style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '2px' }}>
                        CYBER GUARDIAN
                    </span>
                </div>

                <button
                    className="navbar-toggler border-secondary"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMain"
                >
                    <Menu className="text-secondary" />
                </button>

                <div className="collapse navbar-collapse" id="navbarMain">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-4">
                        <li className="nav-item">
                            <button
                                className={`btn nav-link font-monospace ${location.pathname === '/' ? 'text-success' : 'text-secondary'}`}
                                onClick={() => navigate("/")}
                            >
                                HOME
                            </button>
                        </li>
                        <li className="nav-item">
                            <button
                                className={`btn nav-link font-monospace ${location.pathname === '/dashboard' ? 'text-success' : 'text-secondary'}`}
                                onClick={() => navigate("/dashboard")}
                            >
                                DASHBOARD
                            </button>
                        </li>
                    </ul>

                    <div className="d-flex align-items-center gap-4">
                        <div className="stat-item d-none d-md-block text-end">
                            <p className="text-secondary mb-0" style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px' }}>SYSTEM INTEGRITY</p>
                            <h6 className={`${riskScore > 70 ? 'text-danger' : 'text-success'} mb-0`} style={{ fontWeight: 800 }}>{100 - riskScore}%</h6>
                        </div>

                        <div className="stat-item d-none d-md-block text-end border-start border-secondary ps-4">
                            <p className="text-secondary mb-0" style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '1px' }}>ANALYST XP</p>
                            <h6 className="text-primary mb-0" style={{ fontWeight: 800 }}>{xp}</h6>
                        </div>

                        <div className="stat-item d-flex align-items-center gap-2 border-start border-secondary ps-4">
                            <div className="bg-dark border border-primary p-2 rounded d-flex align-items-center justify-content-center">
                                <Zap size={18} className="text-primary" />
                            </div>
                            <div>
                                <p className="text-secondary mb-0" style={{ fontSize: '0.65rem', fontWeight: 700 }}>TIER</p>
                                <h6 className="text-white mb-0" style={{ fontWeight: 800 }}>{level}</h6>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
