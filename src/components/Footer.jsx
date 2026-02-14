import React from "react";
import { Terminal } from "lucide-react";

export default function Footer() {
    return (
        <footer className="mt-auto py-4 border-top" style={{
            background: 'rgba(5, 10, 18, 0.95)',
            borderColor: 'rgba(0, 240, 255, 0.08) !important'
        }}>
            <div className="container">
                <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
                    <div className="d-flex align-items-center gap-2">
                        <Terminal size={14} style={{ color: 'var(--neon-cyan)', opacity: 0.5 }} />
                        <span style={{
                            fontFamily: 'Share Tech Mono',
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)',
                            letterSpacing: '1px'
                        }}>
                            CYBER<span style={{ color: 'var(--neon-cyan)' }}>GUARD</span> v2.0.26
                        </span>
                    </div>

                    <div style={{
                        fontFamily: 'Share Tech Mono',
                        fontSize: '0.7rem',
                        color: 'var(--neon-magenta)',
                        letterSpacing: '1px',
                        opacity: 0.8
                    }}>
                        ⚠ SIMULATION DATA — FOR EDUCATIONAL PURPOSES ONLY
                    </div>

                    <span style={{
                        fontFamily: 'Share Tech Mono',
                        fontSize: '0.7rem',
                        color: 'var(--text-dim)',
                        letterSpacing: '1px'
                    }}>
                        © 2026 // ALL SYSTEMS NOMINAL<span className="typing-cursor"></span>
                    </span>
                </div>
            </div>
        </footer>
    );
}
