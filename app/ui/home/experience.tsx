import React from "react";

const Experience: React.FC = () => (
    <section className="section" id="experience">
        <div className="wrap">
            <div className="section-head">
                <div>
                    <h2 className="kicker">Experience & recognition</h2>
                    <div className="eyebrow secondary-title muted">Learning in the open · Contributing in the real world</div>
                </div>
            </div>
            <div className="timeline reveal">
                 <article className="timeline-item">
                    <div>
                        <h3>Open-source contributor — Layer5</h3>
                        <p className="muted">February 2026 — Present</p>
                        <p>Contributing to projects across the Layer5 ecosystem, collaborating through issues and pull requests, and improving software used by the cloud-native community.</p>
                        <p className="card-links">
                            <a href="https://layer5.io" target="_blank" rel="noreferrer">Layer5 ↗</a>
                            <a href="https://github.com/layer5io" target="_blank" rel="noreferrer">Layer5 Org ↗</a>
                        </p>
                    </div>
                </article>
                <article className="timeline-item">
                    <div>
                        <h3>Linux Foundation LFX Mentee — Meshery</h3>
                        <p className="muted">Sept 2026 - Nov 2026 · Term 3</p>
                        <p>Selected for the Linux Foundation LFX Mentorship program, contributing to the project 
                            <strong> “Meshery Grounding AI in the Meshery Registry.”</strong> 
                            This work is part of my continued involvement in the cloud-native ecosystem.
                        </p>
                        <p className="card-links">
                            <a href="https://meshery.io/" target="_blank" rel="noreferrer">Meshery ↗</a>
                            <a href="https://mentorship.linuxfoundation.org/programs/45b2ab48-4925-41eb-b91d-87f2e74be320" target="_blank" rel="noreferrer">LFX Mentorship ↗</a>
                        </p>
                    </div>
                </article>
               
            </div>
        </div>
    </section>
);

export default Experience;