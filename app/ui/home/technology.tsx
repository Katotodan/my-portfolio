import React from "react";

const Technology = () => {
    return (
        <section className="section" id="skills">
            <div className="wrap">
                <div className="section-head">
                    <h2 className="kicker">Technical toolkit</h2>
                </div>
                <div className="timeline technology-reveal">
                    <div className="timeline-item">
                        <h3>Languages</h3>
                        <div className="chips">
                            <span className="glass">JavaScript (ES6+)</span>
                            <span className="glass">TypeScript</span>
                            <span className="glass">Python</span>
                            <span className="glass">Go</span>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <h3>Frontend</h3>
                        <div className="chips">
                            <span className="glass">React</span>
                            <span className="glass">Angular</span>
                            <span className="glass">Svelte</span>
                            <span className="glass">HTML</span>
                            <span className="glass">CSS</span>
                            <span className="glass">Hugo</span>
                            <span className="glass">Gatsby</span>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <h3>Backend & APIs</h3>
                        <div className="chips">
                            <span className="glass">Node.js</span>
                            <span className="glass">Express</span>
                            <span className="glass">REST APIs</span>
                            <span className="glass">Socket.io</span>
                            <span className="glass">OpenAPI</span>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <h3>Databases</h3>
                        <div className="chips">
                            <span className="glass">MongoDB</span>
                            <span className="glass">MySQL</span>
                            <span className="glass">PostgreSQL</span>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <h3>DevOps & infrastructure</h3>
                        <div className="chips">
                            <span className="glass">Linux</span>
                            <span className="glass">Docker</span>
                            <span className="glass">Kubernetes</span>
                            <span className="glass">Minikube</span>
                            <span className="glass">Nginx</span>
                            <span className="glass">AWS</span>
                            <span className="glass">Networking</span>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <h3>Engineering workflow</h3>
                        <div className="chips">
                            <span className="glass">Git</span>
                            <span className="glass">GitHub</span>
                            <span className="glass">CI/CD</span>
                            <span className="glass">GitHub Actions</span>
                            <span className="glass">Bats testing</span>
                            <span className="glass">Jest</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Technology;