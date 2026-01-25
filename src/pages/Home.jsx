import { Shield, Lock, Terminal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="container min-vh-100 d-flex flex-column justify-content-center align-items-center text-center py-5">

      {/* Hero Section */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="cyber-card p-5 col-md-8 col-lg-6 backdrop-blur shadow-glow-green border-success border-opacity-25 bg-black bg-opacity-80"
      >
        <div className="mb-4 d-flex justify-content-center gap-3">
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="bg-success p-3 rounded-circle shadow-glow"
          >
            <Shield size={48} className="text-black" />
          </motion.div>
        </div>

        <h1 className="fw-black text-white mb-3" style={{ fontSize: '3.5rem', letterSpacing: '4px', fontWeight: 900 }}>
          CYBER<span className="text-success">GUARD</span>
        </h1>

        <div className="d-flex align-items-center justify-content-center gap-2 mb-4">
          <Terminal size={18} className="text-secondary" />
          <p className="text-secondary font-monospace mb-0" style={{ letterSpacing: '2px', fontWeight: 600 }}>ADVANCED THREAT SIMULATOR</p>
        </div>

        <p className="text-white fs-5 mb-5 opacity-75" style={{ fontWeight: 500, lineHeight: '1.6' }}>
          Master the art of digital defense. Our high-fidelity simulations prepare you to survive
          real-world social engineering and phishing attacks.
        </p>

        <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
          <button
            className="btn btn-primary px-5 py-3 fs-5 shadow-glow"
            style={{ fontWeight: 800, fontFamily: 'Orbitron' }}
            onClick={() => navigate("/dashboard")}
          >
            INITIALZE COMMAND
          </button>
          <button
            className="btn btn-outline-secondary px-5 py-3 fs-5"
            style={{ fontWeight: 600, fontFamily: 'Orbitron' }}
            onClick={() => window.open('https://github.com', '_blank')}
          >
            DOCUMENTATION
          </button>
        </div>

        <div className="mt-5 pt-4 border-top border-secondary border-opacity-10 d-flex justify-content-center gap-4">
          <div className="d-flex align-items-center gap-2 text-secondary small">
            <Lock size={14} /> <span>SECURE SESSION</span>
          </div>
          <div className="d-flex align-items-center gap-2 text-secondary small">
            <Shield size={14} /> <span>COMPLIANCE READY</span>
          </div>
        </div>
      </motion.div>

      <style>{`
        .fw-black { font-weight: 900; }
        .backdrop-blur { backdrop-filter: blur(10px); }
        .shadow-glow-green { box-shadow: 0 0 30px rgba(34, 197, 94, 0.1); }
      `}</style>
    </div>
  );
}
