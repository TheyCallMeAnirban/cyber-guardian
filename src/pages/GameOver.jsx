import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";
// import { motion } from "framer-motion";
import { Skull } from "lucide-react";

export default function GameOver() {
    const { resetGame } = useGame();
    const navigate = useNavigate();

    useEffect(() => {
        const audio = new Audio("https://actions.google.com/sounds/v1/alarms/dosimeter_alarm.ogg");
        audio.loop = true;
        audio.volume = 0.5;
        audio.play().catch(err => console.error("Audio play failed", err));

        return () => {
            audio.pause();
            audio.currentTime = 0;
        };
    }, []);

    const handleReset = () => {
        resetGame();
        navigate("/");
    };

    return (
        <div className="w-100 vh-100 d-flex flex-column justify-content-center align-items-center position-relative overflow-hidden"
            style={{ background: 'var(--bg-deep)' }}>

            {/* Scanline overlay */}
            <div className="position-absolute w-100 h-100 start-0 top-0" style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0), rgba(255,255,255,0) 50%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.15))',
                backgroundSize: '100% 4px',
                animation: 'scan-scroll 0.2s linear infinite',
                opacity: 0.5,
                pointerEvents: 'none',
                zIndex: 2
            }}></div>

            {/* Red pulse background */}
            <div className="position-absolute w-100 h-100" style={{
                background: 'radial-gradient(circle, rgba(255, 0, 64, 0.08) 0%, transparent 70%)',
                animation: 'glow-pulse 2s infinite',
                pointerEvents: 'none'
            }}></div>

            <div className="text-center position-relative p-5 scale-in"
                style={{
                    zIndex: 3,
                    border: '2px solid var(--neon-magenta)',
                    borderRadius: '4px',
                    background: 'rgba(255, 0, 64, 0.03)',
                    boxShadow: '0 0 60px rgba(255, 0, 64, 0.2), inset 0 0 30px rgba(255, 0, 64, 0.03)',
                    maxWidth: '600px'
                }}
            >
                <div className="mb-4 animate-glow-pulse-red">
                    <div className="d-flex justify-content-center">
                        <div className="d-flex align-items-center justify-content-center" style={{
                            width: '90px', height: '90px',
                            border: '2px solid var(--neon-magenta)',
                            borderRadius: '8px',
                            background: 'rgba(255, 0, 64, 0.08)',
                            boxShadow: '0 0 30px rgba(255, 0, 64, 0.3)'
                        }}>
                            <Skull size={50} style={{ color: 'var(--neon-magenta)' }} />
                        </div>
                    </div>
                </div>

                <h1 className="text-glow-red mb-2" style={{
                    fontWeight: 900, letterSpacing: '5px', fontSize: '2.5rem'
                }}>
                    SYSTEM FAILURE
                </h1>

                <div className="d-inline-block px-3 py-1 mb-4" style={{
                    background: 'var(--neon-magenta)',
                    color: '#000',
                    fontFamily: 'Orbitron',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    letterSpacing: '2px'
                }}>
                    INTEGRITY COMPROMISED: 0%
                </div>

                <div className="mb-5" style={{ fontFamily: 'Share Tech Mono' }}>
                    <p className="mb-1" style={{ color: 'var(--text-secondary)' }}>
                        ROOT ACCESS: <span style={{ color: 'var(--neon-magenta)' }}>LOST</span>
                    </p>
                    <p className="mb-1" style={{ color: 'var(--text-secondary)' }}>
                        USER DATA: <span style={{ color: 'var(--neon-magenta)' }}>EXFILTRATED</span>
                    </p>
                    <p className="mb-0" style={{ color: 'var(--text-secondary)' }}>
                        IDENTITY: <span style={{ color: 'var(--neon-magenta)' }}>STOLEN</span>
                    </p>
                </div>

                <button className="cyber-btn-danger px-5 py-3 hover-scale position-relative"
                    onClick={handleReset}
                    style={{ borderRadius: '4px', fontSize: '0.9rem', zIndex: 10, cursor: 'pointer' }}
                >
                    INITIATE FACTORY RESET
                </button>
            </div>

            <style>{`
                @keyframes scan-scroll {
                    0% { background-position: 0 0; }
                    100% { background-position: 0 4px; }
                }
            `}</style>
        </div>
    );
}
