import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";
// import { motion } from "framer-motion";
import { Award, Unlock, Zap } from "lucide-react";

export default function GameWin() {
    const { resetGame, xp } = useGame();
    const navigate = useNavigate();

    useEffect(() => {
        const winAudio = new Audio("https://actions.google.com/sounds/v1/crowds/crowd_cheer.ogg");
        winAudio.volume = 0.6;
        winAudio.play().catch(err => console.error("Audio play failed", err));

        return () => {
            winAudio.pause();
            winAudio.currentTime = 0;
        };
    }, []);

    const handleReset = () => {
        resetGame();
        navigate("/");
    };

    return (
        <div className="w-100 min-vh-100 d-flex flex-column justify-content-center align-items-center position-relative overflow-hidden p-4"
            style={{ background: 'var(--bg-deep)' }}>

            {/* Background glow */}
            <div className="position-absolute start-50 top-50 translate-middle" style={{
                width: '100vw', height: '100vw',
                background: 'radial-gradient(circle, rgba(0, 255, 157, 0.06) 0%, transparent 60%)',
                pointerEvents: 'none',
                zIndex: 0
            }}></div>

            <div className="cyber-card text-center p-5 position-relative fade-in-up"
                style={{ maxWidth: '700px', width: '100%', zIndex: 1, borderColor: 'rgba(0, 255, 157, 0.3)' }}
            >
                {/* Badge */}
                <div className="mb-4 d-flex justify-content-center scale-in"
                >
                    <div className="d-flex align-items-center justify-content-center" style={{
                        width: '90px', height: '90px',
                        border: '2px solid var(--neon-green)',
                        borderRadius: '8px',
                        background: 'rgba(0, 255, 157, 0.05)',
                        boxShadow: '0 0 30px rgba(0, 255, 157, 0.3)'
                    }}>
                        <Award size={48} style={{ color: 'var(--neon-green)' }} />
                    </div>
                </div>

                <h1 className="text-glow-green mb-2" style={{
                    fontWeight: 900, letterSpacing: '5px', fontSize: '2.2rem'
                }}>
                    MISSION COMPLETE
                </h1>

                <span className="label-mono" style={{ color: 'var(--neon-green)', letterSpacing: '4px' }}>
                    ELITE STATUS ACHIEVED
                </span>

                {/* Stats */}
                <div className="row g-3 my-5 justify-content-center">
                    <div className="col-6">
                        <div className="hud-panel-green text-start">
                            <div className="label-mono mb-1" style={{ color: 'var(--neon-green)' }}>
                                <Zap size={12} className="me-1" /> FINAL SCORE
                            </div>
                            <span style={{
                                fontFamily: 'Orbitron', fontWeight: 800, fontSize: '1.4rem',
                                color: '#fff'
                            }}>
                                {xp} XP
                            </span>
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="hud-panel-green text-start">
                            <div className="label-mono mb-1" style={{ color: 'var(--neon-green)' }}>
                                <Award size={12} className="me-1" /> RANK
                            </div>
                            <span style={{
                                fontFamily: 'Orbitron', fontWeight: 800, fontSize: '1rem',
                                color: 'var(--neon-green)'
                            }}>
                                CYBER GUARDIAN
                            </span>
                        </div>
                    </div>
                </div>

                {/* Reality Check */}
                <div className="hud-panel-yellow text-start mb-5">
                    <div className="d-flex align-items-center gap-2 mb-2">
                        <Unlock size={16} style={{ color: 'var(--neon-yellow)' }} />
                        <span className="label-mono" style={{ color: 'var(--neon-yellow)' }}>REALITY CHECK</span>
                    </div>
                    <p className="mb-0" style={{ color: 'var(--text-primary)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                        Congratulations on mastering the simulation. However, remember: <strong style={{ color: '#fff' }}>This is just a game.</strong>
                        <br /><br />
                        In the real world, cyber threats don't have a "Try Again" button. One mistake can lead to permanent data loss, financial ruin, or identity theft.
                        <br />
                        <strong style={{ color: 'var(--neon-cyan)' }}>Stay vigilant. Verify everything. Trust no one implicitly.</strong>
                    </p>
                </div>

                <button className="cyber-btn-primary px-5 py-3 w-100 hover-scale"
                    style={{ borderRadius: '4px' }}
                    onClick={handleReset}
                >
                    RETURN TO BASE
                </button>
            </div>
        </div>
    );
}
