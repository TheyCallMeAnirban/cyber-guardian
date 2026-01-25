import { motion } from "framer-motion";
import { Shield, Mail, Phone, UserCheck, Lock, Zap, Target, Activity } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useGame } from "../context/GameContext";

export default function Dashboard() {
    const navigate = useNavigate();
    const { level, riskScore, xp } = useGame();

    const missions = [
        {
            id: 1,
            title: "EMAIL PHISHING",
            description: "A high-priority alert has appeared in the corporate inbox. Analyze the headers and sender credibility before taking action.",
            icon: <Mail className="text-primary" size={32} />,
            difficulty: "ENTRY",
            type: "email",
            minLevel: 1,
        },
        {
            id: 2,
            title: "BANK KYC SCAM",
            description: "A simulation of a standard financial fraud call. Identify the psychological pressure points used by the attacker.",
            icon: <Phone className="text-warning" size={32} />,
            difficulty: "INTERMEDIATE",
            type: "voice_call",
            minLevel: 2,
        },
        {
            id: 3,
            title: "AUTHORITY CALL",
            description: "The most advanced social engineering tactic. Face a 'Digital Arrest' scenario from a high-authority impersonator.",
            icon: <UserCheck className="text-danger" size={32} />,
            difficulty: "ADVANCED",
            type: "voice_call",
            minLevel: 3,
        },
    ];

    const handleStartMission = (missionLevel) => {
        if (level >= missionLevel) {
            navigate(`/mission?level=${missionLevel}`);
        }
    };

    return (
        <div className="container py-5 min-vh-100">
            <div className="d-flex justify-content-between align-items-center mb-5 border-bottom border-secondary pb-4">
                <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                >
                    <h1 className="text-white mb-1" style={{ fontWeight: 800, letterSpacing: '4px', textShadow: '0 0 20px rgba(34, 197, 94, 0.4)' }}>COMMAND CENTER</h1>
                    <p className="text-success font-monospace" style={{ fontSize: '0.9rem', fontWeight: 600 }}>[ STATUS: ACTIVE ] [ ENCRYPTION: SECURE ] [ USER: ANALYST ]</p>
                </motion.div>

                <div className="d-flex gap-5">
                    <div className="text-end">
                        <p className="text-secondary mb-0 label-small" style={{ fontWeight: 700 }}>SYSTEM INTEGRITY</p>
                        <h2 className={riskScore > 70 ? 'text-danger' : 'text-success'} style={{ fontWeight: 800 }}>{100 - riskScore}%</h2>
                    </div>
                    <div className="text-end">
                        <p className="text-secondary mb-0 label-small" style={{ fontWeight: 700 }}>ANALYST XP</p>
                        <h2 className="text-primary" style={{ fontWeight: 800 }}>{xp}</h2>
                    </div>
                </div>
            </div>

            <div className="row g-4 mb-5">
                <div className="col-md-4">
                    <div className="cyber-card p-4 d-flex align-items-center gap-3 bg-black border-primary border-opacity-50 shadow-sm">
                        <div className="bg-dark p-3 rounded border border-primary shadow-glow-blue">
                            <Zap size={28} className="text-primary" />
                        </div>
                        <div>
                            <p className="text-secondary mb-0 label-small">CLEARANCE LEVEL</p>
                            <h4 className="mb-0 text-white" style={{ fontWeight: 700 }}>TIER {level} ANALYST</h4>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="cyber-card p-4 d-flex align-items-center gap-3 bg-black border-warning border-opacity-50 shadow-sm">
                        <div className="bg-dark p-3 rounded border border-warning shadow-glow-yellow">
                            <Target size={28} className="text-warning" />
                        </div>
                        <div>
                            <p className="text-secondary mb-0 label-small">MISSIONS NEUTRALIZED</p>
                            <h4 className="mb-0 text-white" style={{ fontWeight: 700 }}>{level - 1} / 3</h4>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="cyber-card p-4 d-flex align-items-center gap-3 bg-black border-success border-opacity-50 shadow-sm">
                        <div className="bg-dark p-3 rounded border border-success shadow-glow-green">
                            <Activity size={28} className="text-success" />
                        </div>
                        <div>
                            <p className="text-secondary mb-0 label-small">THREAT OVERWATCH</p>
                            <h4 className="mb-0 text-white" style={{ fontWeight: 700 }}>{riskScore > 50 ? 'ELEVATED' : 'STABLE'}</h4>
                        </div>
                    </div>
                </div>
            </div>

            <h3 className="mb-4 font-monospace text-white" style={{ letterSpacing: '2px', fontWeight: 700 }}>DEPLOYMENT MODULES</h3>
            <div className="row g-4">
                {missions.map((m) => (
                    <div key={m.id} className="col-md-4">
                        <motion.div
                            whileHover={{ y: -8, scale: 1.02 }}
                            className={`cyber-card h-100 p-4 d-flex flex-column bg-black ${level < m.minLevel ? 'opacity-40 grayscale border-secondary' : 'border-success border-opacity-25'}`}
                            style={{ transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', minHeight: '350px' }}
                        >
                            <div className="d-flex justify-content-between align-items-start mb-4">
                                <div className="bg-dark p-3 rounded-circle border border-secondary shadow-sm">
                                    {m.icon}
                                </div>
                                <span className={`badge px-3 py-2 ${m.difficulty === 'ENTRY' ? 'bg-success' : m.difficulty === 'INTERMEDIATE' ? 'bg-warning' : 'bg-danger'}`} style={{ fontSize: '0.7rem', fontWeight: 800 }}>
                                    {m.difficulty}
                                </span>
                            </div>

                            <h3 className="text-white mb-3" style={{ fontWeight: 800 }}>{m.title}</h3>
                            <p className="text-secondary flex-grow-1" style={{ fontSize: '1.05rem', lineHeight: '1.5' }}>{m.description}</p>

                            {level >= m.minLevel ? (
                                <button
                                    className="btn cyber-btn w-100 mt-4 py-3"
                                    style={{ fontWeight: 800, fontSize: '1rem' }}
                                    onClick={() => handleStartMission(m.id)}
                                >
                                    INITIALIZE MISSION
                                </button>
                            ) : (
                                <div className="d-flex align-items-center justify-content-center gap-3 text-secondary mt-4 py-3 border border-secondary border-dashed rounded bg-dark">
                                    <Lock size={20} />
                                    <span className="font-monospace" style={{ fontWeight: 700, letterSpacing: '2px' }}>ENCRYPTED</span>
                                </div>
                            )}
                        </motion.div>
                    </div>
                ))}
            </div>

            <style>{`
                .label-small { font-size: 0.75rem; letter-spacing: 1.5px; opacity: 0.7; }
                .grayscale { filter: grayscale(1); }
                .shadow-glow-blue { box-shadow: 0 0 15px rgba(59, 130, 246, 0.2); }
                .shadow-glow-yellow { box-shadow: 0 0 15px rgba(234, 179, 8, 0.2); }
                .shadow-glow-green { box-shadow: 0 0 15px rgba(34, 197, 94, 0.2); }
                .border-dashed { border-style: dashed !important; }
            `}</style>
        </div>
    );
}
