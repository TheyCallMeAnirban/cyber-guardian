import { motion } from "framer-motion";
import { Shield, Mail, Phone, UserCheck, Lock, Zap, Target, Activity, ChevronRight, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";

export default function Dashboard() {
    const navigate = useNavigate();
    const { level, riskScore, xp } = useGame();

    const missionsCompleted = Math.floor(xp / 1000);
    const integrity = 100 - riskScore;

    let roleName = "TIER 1 ANALYST";
    let roleColor = "var(--neon-cyan)";
    if (xp >= 3000) { roleName = "ELITE GUARDIAN"; roleColor = "var(--neon-green)"; }
    else if (xp >= 2000) { roleName = "TIER 3 OPERATIVE"; roleColor = "var(--neon-yellow)"; }
    else if (xp >= 1000) { roleName = "TIER 2 SPECIALIST"; roleColor = "var(--neon-blue)"; }

    const missions = [
        {
            id: 1, title: "EMAIL PHISHING", type: "email",
            desc: "Analyze a suspicious internship offer. Identify the scam before you fall for it.",
            icon: <Mail size={24} />, difficulty: "ENTRY", diffColor: "var(--neon-green)", minLevel: 1,
        },
        {
            id: 2, title: "BANK KYC SCAM", type: "voice_call",
            desc: "A financial fraud call is incoming. Identify the pressure tactics used by the attacker.",
            icon: <Phone size={24} />, difficulty: "INTERMEDIATE", diffColor: "var(--neon-yellow)", minLevel: 2,
        },
        {
            id: 3, title: "AUTHORITY CALL", type: "voice_call",
            desc: "Face a 'Digital Arrest' from a high-authority impersonator. Your composure is key.",
            icon: <UserCheck size={24} />, difficulty: "ADVANCED", diffColor: "var(--neon-magenta)", minLevel: 3,
        },
        {
            id: 4, title: "DEEPFAKE SCAM", type: "whatsapp_message",
            desc: "A chilling extortion via WhatsApp. Detect synthetic media and handle blackmail like a pro.",
            icon: <Shield size={24} />, difficulty: "EXPERT", diffColor: "var(--neon-magenta)", minLevel: 4,
        },
    ];

    return (
        <div className="container py-5 min-vh-100 position-relative" style={{ zIndex: 1 }}>
            {/* Header */}
            <div
                className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-5 pb-4 fade-in-up"
                style={{ borderBottom: '1px solid rgba(0, 240, 255, 0.1)' }}
            >
                <div>
                    <h1 className="mb-1" style={{
                        fontWeight: 800, letterSpacing: '4px', fontSize: '1.8rem',
                        color: '#fff'
                    }}>
                        COMMAND <span style={{ color: 'var(--neon-cyan)' }}>CENTER</span>
                    </h1>
                    <div className="d-flex align-items-center gap-2">
                        <div style={{
                            width: '8px', height: '8px', borderRadius: '50%',
                            background: 'var(--neon-green)',
                            boxShadow: '0 0 8px var(--neon-green)'
                        }}></div>
                        <span className="label-mono" style={{ color: 'var(--neon-green)' }}>
                            SYSTEMS ONLINE // OPERATOR ACTIVE
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats Row */}
            <div className="row g-3 mb-5">
                <div className="col-md-4">
                    <div
                        className="hud-panel d-flex align-items-center gap-3 fade-in-up"
                        style={{ animationDelay: '0.1s' }}
                    >
                        <div className="d-flex align-items-center justify-content-center" style={{
                            width: '40px', height: '40px',
                            border: `1px solid ${roleColor}`,
                            borderRadius: '4px',
                            background: `${roleColor}10`
                        }}>
                            <Zap size={20} style={{ color: roleColor }} />
                        </div>
                        <div>
                            <div className="label-mono">CLEARANCE</div>
                            <span style={{
                                fontFamily: 'Orbitron', fontWeight: 700, fontSize: '0.9rem',
                                color: roleColor
                            }}>
                                {roleName}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div
                        className="hud-panel-yellow d-flex align-items-center gap-3 fade-in-up"
                        style={{ animationDelay: '0.2s' }}
                    >
                        <div className="d-flex align-items-center justify-content-center" style={{
                            width: '40px', height: '40px',
                            border: '1px solid var(--neon-yellow)',
                            borderRadius: '4px',
                            background: 'rgba(255, 200, 0, 0.05)'
                        }}>
                            <Target size={20} style={{ color: 'var(--neon-yellow)' }} />
                        </div>
                        <div>
                            <div className="label-mono">MISSIONS NEUTRALIZED</div>
                            <span style={{
                                fontFamily: 'Orbitron', fontWeight: 700, fontSize: '0.9rem',
                                color: '#fff'
                            }}>
                                {missionsCompleted} / 4
                            </span>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div
                        className={`fade-in-up ${integrity > 50 ? 'hud-panel-green' : 'hud-panel-red'}`}
                        style={{ display: 'flex', alignItems: 'center', gap: '12px', animationDelay: '0.3s' }}
                    >
                        <div className="d-flex align-items-center justify-content-center" style={{
                            width: '40px', height: '40px',
                            border: `1px solid ${integrity > 50 ? 'var(--neon-green)' : 'var(--neon-magenta)'}`,
                            borderRadius: '4px',
                            background: integrity > 50 ? 'rgba(0, 255, 157, 0.05)' : 'rgba(255, 0, 64, 0.05)'
                        }}>
                            <Activity size={20} style={{ color: integrity > 50 ? 'var(--neon-green)' : 'var(--neon-magenta)' }} />
                        </div>
                        <div>
                            <div className="label-mono">THREAT OVERWATCH</div>
                            <span style={{
                                fontFamily: 'Orbitron', fontWeight: 700, fontSize: '0.9rem',
                                color: integrity > 50 ? 'var(--neon-green)' : 'var(--neon-magenta)'
                            }}>
                                {riskScore > 70 ? 'CRITICAL' : riskScore > 50 ? 'ELEVATED' : 'NOMINAL'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission Cards */}
            <div className="d-flex align-items-center gap-2 mb-4">
                <AlertTriangle size={16} style={{ color: 'var(--neon-cyan)' }} />
                <h3 className="mb-0" style={{
                    fontWeight: 700, letterSpacing: '3px', fontSize: '1.1rem',
                    color: 'var(--neon-cyan)'
                }}>
                    DEPLOYMENT MODULES
                </h3>
            </div>

            <div className="row g-4">
                {missions.map((m, index) => (
                    <div key={m.id} className="col-md-6 col-lg-3">
                        <div
                            className="cyber-card h-100 p-4 d-flex flex-column position-relative fade-in-up hover-scale"
                            style={{ overflow: 'hidden', animationDelay: `${0.1 * index + 0.3}s`, transition: 'transform 0.2s' }}
                        >
                            {/* Top bar */}
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div className="d-flex align-items-center justify-content-center" style={{
                                    width: '44px', height: '44px',
                                    border: `1px solid ${m.diffColor}`,
                                    borderRadius: '4px',
                                    background: `${m.diffColor}08`,
                                    color: m.diffColor
                                }}>
                                    {m.icon}
                                </div>
                                <span style={{
                                    fontFamily: 'Orbitron',
                                    fontSize: '0.6rem',
                                    fontWeight: 700,
                                    color: m.diffColor,
                                    letterSpacing: '2px',
                                    border: `1px solid ${m.diffColor}40`,
                                    padding: '4px 10px',
                                    borderRadius: '2px',
                                    background: `${m.diffColor}08`
                                }}>
                                    {m.difficulty}
                                </span>
                            </div>

                            <h4 className="mb-3" style={{
                                fontWeight: 800, fontSize: '1rem', letterSpacing: '2px',
                                color: '#fff'
                            }}>
                                {m.title}
                            </h4>

                            <p className="flex-grow-1 mb-4" style={{
                                color: 'var(--text-secondary)',
                                fontSize: '0.9rem',
                                lineHeight: '1.5'
                            }}>
                                {m.desc}
                            </p>

                            <button
                                className="cyber-btn w-100 d-flex align-items-center justify-content-center gap-2"
                                style={{ borderRadius: '4px', padding: '12px' }}
                                onClick={() => navigate(`/mission?level=${m.id}`)}
                            >
                                DEPLOY <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
