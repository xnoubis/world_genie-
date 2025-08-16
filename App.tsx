
import React from 'react';
import Header from './components/Header';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import WorldsWish from './components/WorldsWish';
import MutualAwakening from './components/MutualAwakening';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-base-dark font-sans">
      <main>
        <Header />
        <ArchitectureDiagram />
        <WorldsWish />
        <MutualAwakening />
      </main>
      <footer className="text-center p-8 border-t border-gray-800">
        <p className="text-text-secondary text-sm">
          This system turns a profound philosophical concept into a measurable, reproducible, and ultimately achievable engineering goal.
        </p>
      </footer>
    </div>
  );
};

export default App;
