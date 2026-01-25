import { Github, Twitter, Linkedin, ExternalLink } from "lucide-react";

export default function Footer() {
    return (
        <footer className="footer mt-auto py-5 bg-black border-top border-secondary border-opacity-25">
            <div className="container">
                <div className="row g-4 align-items-center">
                    <div className="col-md-6 text-center text-md-start">
                        <h5 className="text-white font-monospace mb-2" style={{ fontWeight: 800, letterSpacing: '2px' }}>
                            CYBER GUARDIAN PRO
                        </h5>
                        <p className="text-secondary small mb-0 font-monospace">
                            © 2026 CYBERCORP GLOBAL DEFENSE SYSTEMS. ALL RIGHTS RESERVED.
                        </p>
                    </div>

                    <div className="col-md-6">
                        <div className="d-flex justify-content-center justify-content-md-end gap-4">
                            <div className="d-flex align-items-center gap-2 text-secondary cursor-pointer hover-text-success">
                                <Github size={18} />
                                <span className="small font-monospace d-none d-sm-inline">SOURCE CODE</span>
                            </div>
                            <div className="d-flex align-items-center gap-2 text-secondary cursor-pointer hover-text-primary">
                                <Linkedin size={18} />
                                <span className="small font-monospace d-none d-sm-inline">NETWORK</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-top border-secondary border-opacity-10 text-center">
                    <p className="text-secondary small mb-0 font-monospace" style={{ opacity: 0.5 }}>
                        ALERT: SIMULATION DATA IS FOR EDUCATIONAL PURPOSES. ALWAYS VERIFY SENSITIVE INFO INDEPENDENTLY.
                    </p>
                </div>
            </div>

            <style>{`
        .hover-text-success:hover { color: var(--accent-green) !important; }
        .hover-text-primary:hover { color: var(--accent-blue) !important; }
      `}</style>
        </footer>
    );
}
