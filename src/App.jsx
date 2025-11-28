import React from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import ResetButton from './components/ResetButton';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Крестики-Нолики</h1>
      <div className="game">
        <div className="game-board">
          <Board />
        </div>
        <div className="game-controls">
          <GameStatus />
          <ResetButton />
        </div>
      </div>
    </div>
  );
}

export default App;
