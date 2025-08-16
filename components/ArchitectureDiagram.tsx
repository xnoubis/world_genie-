
import React from 'react';
import { BrainIcon, WorldIcon, LoopIcon } from './Icons';

const ArchNode: React.FC<{ icon: React.ReactNode; title: string; description: string }> = ({ icon, title, description }) => (
    <div className="flex flex-col items-center text-center p-4">
        <div className="p-4 bg-primary-dark rounded-full border border-gray-700 mb-3 text-accent-blue">
            {icon}
        </div>
        <h3 className="font-bold text-lg text-white">{title}</h3>
        <p className="text-sm text-text-secondary">{description}</p>
    </div>
);

const ArchitectureDiagram: React.FC = () => {
    return (
        <section className="py-16 px-4 animate-fade-in [animation-delay:200ms]">
            <h2 className="text-3xl font-bold text-center mb-12">The Foundational Feedback Loop</h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 items-center gap-4">
                <ArchNode icon={<WorldIcon className="w-10 h-10" />} title="World Generator" description="Generates a deterministic, reproducible environment from a prompt." />
                <div className="text-accent-blue transform md:rotate-0 rotate-90 mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
                <ArchNode icon={<BrainIcon className="w-10 h-10" />} title="Agent Model" description="Interacts with the world, learns, and forms an internal model." />
                <div className="text-accent-blue transform md:rotate-0 rotate-90 mx-auto">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
                <div className="md:col-span-5 flex flex-col items-center">
                    <div className="text-accent-blue transform rotate-90 md:rotate-180 mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </div>
                     <div className="flex flex-col items-center text-center p-4">
                        <div className="p-4 bg-primary-dark rounded-full border border-gray-700 mb-3 text-accent-blue">
                            <LoopIcon className="w-10 h-10"/>
                        </div>
                        <h3 className="font-bold text-lg text-white">Recursive Feedback</h3>
                        <p className="text-sm text-text-secondary max-w-md">Failures and successes provide training data, refining both the agent's understanding and the world's coherence, leading to emergent awareness.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ArchitectureDiagram;
