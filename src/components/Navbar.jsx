import { Shield, Zap, Activity, Crosshair } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";

export default function Navbar() {
    const navigate = useNavigate();
    const { riskScore, xp } = useGame();

    const integrity = 100 - riskScore;

    return (
        <nav className="border-bottom py-2 px-4 sticky-top" style={{
            background: 'rgba(5, 10, 18, 0.95)',
            backdropFilter: 'blur(12px)',
            borderColor: 'rgba(0, 240, 255, 0.1)',
            zIndex: 1000
        }}>
            <div className="container-fluid d-flex align-items-center justify-content-between">
                {/* Logo */}
                <div
                    className="d-flex align-items-center gap-2"
                    onClick={() => navigate("/")}
                    style={{ cursor: 'pointer' }}
                >
                    <div className="d-flex align-items-center justify-content-center" style={{
                        width: '36px',
                        height: '36px',
                        border: '2px solid var(--neon-cyan)',
                        borderRadius: '4px',
                        boxShadow: 'var(--glow-cyan)'
                    }}>
                        <Shield size={20} style={{ color: 'var(--neon-cyan)' }} />
                    </div>
                    <span style={{
                        fontFamily: 'Orbitron',
                        fontWeight: 800,
                        fontSize: '1rem',
                        letterSpacing: '3px',
                        color: '#fff'
                    }}>
                        CYBER<span style={{ color: 'var(--neon-cyan)' }}>GUARD</span>
                    </span>
                </div>

                {/* Stats HUD */}
                <div className="d-flex align-items-center gap-4">
                    {/* Integrity */}
                    <div className="d-none d-md-block" style={{ minWidth: '160px' }}>
                        <div className="d-flex justify-content-between mb-1">
                            <span className="label-mono">SYS INTEGRITY</span>
                            <span style={{
                                fontFamily: 'Orbitron',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                color: integrity > 50 ? 'var(--neon-green)' : 'var(--neon-magenta)'
                            }}>
                                {integrity}%
                            </span>
                        </div>
                        <div className="neon-progress">
                            <div
                                className={`neon-progress-bar ${integrity <= 30 ? 'danger' : ''}`}
                                style={{ width: `${integrity}%` }}
                            ></div>
                        </div>
                    </div>

                    {/* XP */}
                    <div className="d-none d-md-flex align-items-center gap-2" style={{
                        borderLeft: '1px solid rgba(0, 240, 255, 0.1)',
                        paddingLeft: '16px'
                    }}>
                        <Zap size={16} style={{ color: 'var(--neon-cyan)' }} />
                        <div>
                            <div className="label-mono" style={{ lineHeight: 1 }}>XP</div>
                            <span style={{
                                fontFamily: 'Orbitron',
                                fontSize: '1rem',
                                fontWeight: 700,
                                color: '#fff'
                            }}>
                                {xp.toLocaleString()}
                            </span>
                        </div>
                    </div>

                    {/* Threat Status */}
                    <div className="d-flex align-items-center gap-2" style={{
                        borderLeft: '1px solid rgba(0, 240, 255, 0.1)',
                        paddingLeft: '16px'
                    }}>
                        <div className="d-flex align-items-center justify-content-center" style={{
                            width: '30px',
                            height: '30px',
                            border: `1px solid ${riskScore > 50 ? 'var(--neon-magenta)' : 'var(--neon-green)'}`,
                            borderRadius: '4px',
                            background: riskScore > 50 ? 'rgba(255, 0, 64, 0.1)' : 'rgba(0, 255, 157, 0.1)'
                        }}>
                            <Crosshair size={16} style={{
                                color: riskScore > 50 ? 'var(--neon-magenta)' : 'var(--neon-green)'
                            }} />
                        </div>
                        <div className="d-none d-sm-block">
                            <div className="label-mono" style={{ lineHeight: 1 }}>THREAT</div>
                            <span style={{
                                fontFamily: 'Orbitron',
                                fontSize: '0.75rem',
                                fontWeight: 700,
                                color: riskScore > 50 ? 'var(--neon-magenta)' : 'var(--neon-green)'
                            }}>
                                {riskScore > 70 ? 'CRITICAL' : riskScore > 50 ? 'ELEVATED' : 'STABLE'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}
