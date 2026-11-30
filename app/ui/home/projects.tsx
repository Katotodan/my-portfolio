import React from 'react';
import { projects, Project } from '@/app/lib/data';
import Image from 'next/image';
import Link from 'next/link';




const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
    <div className="project-card border border-[#eee] rounded-lg p-4 m-3 max-w-xs 
    shadow-[0_2px_8px_rgba(238, 238, 238,0.05)]" >
        {project.imageUrl && (
            <Image
                src={project.imageUrl}
                alt={project.title}
                width={400}
                height={350}
                className='object-cover w-[400px] h-[350px] rounded-md mb-3'
            />
            
        )}
        <h3 className='text-center text-[#03a9f4] font-semibold mb-1'>{project.title}</h3>
        <p className="overflow-hidden text-ellipsis line-clamp-2 h-12">
            Tech Stack: {project.stack}
        </p>
        {project.github && (
            <Link href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                Github       
            </Link>
            
        )}
        <br />
        {project.link && (
            <Link href={project.link} target="_blank" rel="noopener noreferrer" className="text-blue-500 underline">
                Demo   
            </Link>
        )}
        
    </div>
);

const Projects: React.FC = () => (
   
    <section className="section" id="work">
        <div className="wrap">
            <div className="section-head">
                <h2 className="kicker">Projects</h2>
                <div className="eyebrow secondary-title muted">Built · Improved · Contributed</div>
            </div>
        <div className="timeline reveal">
            <article className="card timeline-item">
                <div className="card-top">
                    <span className="tag glass">Open source · Cloud native</span>

                </div>
                
                <h3>Meshery</h3>
                <p>Contributions to the cloud-native management platform, including UI improvements, CLI workflows, end-to-end testing, and developer 
                    experience.
                </p>
                <div className="chips">
                    <span className="glass">JavaScript</span>
                    <span className="glass">Go</span>
                    <span className="glass">Kubernetes</span>
                    <span className="glass">Bats</span>
                    <span className="glass">OpenAPI</span>
                </div>
                <div className="card-links">
                    <a href="https://github.com/meshery/meshery" target="_blank" rel="noreferrer">Repository ↗</a>
                    <a href="https://github.com/Katotodan?tab=activity" target="_blank" rel="noreferrer">My GitHub activity ↗</a>
                </div>
            </article>
            <article className="card timeline-item">
                <div className="card-top">
                    <span className="glass">Open source · Web</span>
                </div>
                <h3>Meshery.io</h3>
                <p>Website and documentation-focused contributions, including improvements to the public web experience and content discoverability.</p>
                <div className="chips">
                    <span className="glass">Jekyll</span>
                    <span className="glass">Ruby</span>
                    <span className="glass">JavaScript</span>
                    <span className="glass">CSS</span>
                </div>
                <div className="card-links">
                    <a href="https://github.com/meshery/meshery.io" target="_blank" rel="noreferrer">Repository ↗</a>
                    <a href="https://meshery.io/" target="_blank" rel="noreferrer">Live website ↗</a>
                </div>
            </article>
            <article className="card timeline-item">
                <div className="card-top">
                    <span className="glass">Personal project</span>
                </div>
                <h3>Multiplayer typing game</h3>
                <p>A real-time multiplayer typing experience built around live interaction between players.</p>
                <div className="chips">
                    <span className="glass">React</span>
                    <span className="glass">Node.js</span>
                    <span className="glass">Socket.io</span>
                </div>
                <div className="card-links">
                    <a href="https://typing-game-client-pink.vercel.app" target="_blank" rel="noreferrer">Live demo ↗</a>
                </div>
            </article>
            <article className="card timeline-item">
                <div className="card-top">
                    <span className="glass">Personal project</span>
                </div>
                <h3>E-commerce application</h3>
                <p>A full-stack online shopping application built with a React frontend, Node.js and Express backend, and MongoDB.</p>
                <div className="chips">
                    <span className="glass">React</span>
                    <span className="glass">Node.js</span>
                    <span className="glass">Express</span>
                    <span className="glass">MongoDB</span>
                </div>
                <div className="card-links">
                    <a href="https://e-commerce-frontend-code.vercel.app" target="_blank" rel="noreferrer">Live demo ↗</a>
                </div>
            </article>
            <article className="card timeline-item">
                <div className="card-top">
                    <span className="glass">Personal project</span>
                </div>
                <h3>Recipe application</h3>
                <p>A recipe discovery application using Angular and TheMealDB API to retrieve and present meal ideas.</p>
                <div className="chips">
                    <span className="glass">Angular</span>
                    <span className="glass">REST API</span>
                    <span className="glass">TheMealDB</span>
                </div>
                <div className="card-links">
                    <a href="https://recipe-app-kohl-delta.vercel.app" target="_blank" rel="noreferrer">Live demo ↗</a>
                </div>
            </article>
            <article className="card timeline-item">
                <div className="card-top">
                    <span className="glass">Personal project</span>
                </div>
                <h3>V-Office</h3>
                <p>A web application project built with React, representing my earlier exploration of interactive web application development.</p>
                <div className="chips">
                    <span className="glass">React</span>
                    <span className="glass">JavaScript</span>
                </div>
                <div className="card-links">
                    <a href="https://v-office-seven.vercel.app" target="_blank" rel="noreferrer">Live demo ↗</a>
                </div>
            </article>
        </div>
        </div>
    </section>
);

export default Projects;