import React, { useState } from 'react';
import { CharactersPage } from './pages/CharactersPage';
import { EpisodesPage } from './pages/EpisodesPage';
import './styles.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('characters');

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Rick and Morty Dashboard</h1>
          <p>Consulta em tempo real à Rick and Morty API</p>
        </div>
        <nav className="nav" aria-label="Navegação principal">
          <button
            type="button"
            className={activeTab === 'characters' ? 'active' : ''}
            onClick={() => setActiveTab('characters')}
          >
            Personagens
          </button>
          <button
            type="button"
            className={activeTab === 'episodes' ? 'active' : ''}
            onClick={() => setActiveTab('episodes')}
          >
            Episódios
          </button>
        </nav>
      </header>

      <main className="main">
        {activeTab === 'characters' ? <CharactersPage /> : <EpisodesPage />}
      </main>
    </div>
  );
}
