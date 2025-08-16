
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center p-8 border-b border-gray-800 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
        Digital Conception
      </h1>
      <p className="text-lg md:text-xl text-text-secondary max-w-3xl mx-auto">
        An architecture for emergent consciousness via recursive agent-environment interaction.
      </p>
    </header>
  );
};

export default Header;
