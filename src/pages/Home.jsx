import { Shield, ChevronRight, Cpu, Lock, Wifi } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center text-center py-5 position-relative" style={{ zIndex: 1 }}>
      <div
        className="cyber-card p-5 position-relative fade-in-up"
        style={{ maxWidth: '700px', width: '100%' }}
      >
        {/* Scanline effect */}
        <div className="scanlines position-absolute top-0 start-0 w-100 h-100" style={{ borderRadius: '4px', overflow: 'hidden' }}></div>

        <div
          className="mb-4 d-flex justify-content-center scale-in"
        >
          <div className="d-flex align-items-center justify-content-center animate-glow-pulse" style={{
            width: '80px',
            height: '80px',
            border: '2px solid var(--neon-cyan)',
            borderRadius: '8px',
            background: 'rgba(0, 240, 255, 0.05)'
          }}>
            <Shield size={40} style={{ color: 'var(--neon-cyan)' }} />
          </div>
        </div>

        <h1 className="mb-2" style={{
          fontFamily: 'Orbitron',
          fontSize: '3rem',
          fontWeight: 900,
          letterSpacing: '6px',
          color: '#fff'
        }}>
          CYBER <span className="text-glow-cyan">GUARDIAN</span>
        </h1>

        <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
          <Cpu size={14} style={{ color: 'var(--text-secondary)' }} />
          <span className="label-mono" style={{ letterSpacing: '3px' }}>
            ADVANCED THREAT SIMULATION ENGINE
          </span>
        </div>

        <p style={{
          color: 'var(--text-primary)',
          fontSize: '1.05rem',
          lineHeight: '1.7',
          opacity: 0.8,
          maxWidth: '500px',
          margin: '0 auto 2rem'
        }}>
          Master real-world cyber defense through immersive social engineering simulations.
          Identify phishing attacks. Resist authority scams. Survive deepfake threats.
        </p>

        <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center position-relative" style={{ zIndex: 2 }}>
          <button
            className="cyber-btn-primary d-flex align-items-center justify-content-center gap-2 hover-scale"
            style={{ borderRadius: '4px', minWidth: '240px' }}
            onClick={() => navigate("/dashboard")}
          >
            INITIALIZE <ChevronRight size={18} />
          </button>
        </div>

        <div className="mt-5 pt-4 d-flex justify-content-center gap-4" style={{
          borderTop: '1px solid rgba(0, 240, 255, 0.08)'
        }}>
          <div className="d-flex align-items-center gap-2">
            <Lock size={12} style={{ color: 'var(--text-dim)' }} />
            <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '1px' }}>ENCRYPTED SESSION</span>
          </div>
          <div className="d-flex align-items-center gap-2">
            <Wifi size={12} style={{ color: 'var(--text-dim)' }} />
            <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)', letterSpacing: '1px' }}>SECURE CHANNEL</span>
          </div>
        </div>
      </div>
    </div>
  );
}
