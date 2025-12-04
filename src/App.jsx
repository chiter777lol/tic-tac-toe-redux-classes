import React, { Component } from 'react'
import Board from './components/Board'
import GameInfo from './components/GameInfo'

class App extends Component {
  render() {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 flex flex-col items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-6xl mx-auto">
          <header className="text-center mb-8 md:mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                🎮 Крестики-Нолики
              </span>
            </h1>
            <p className="text-gray-600 text-lg md:text-xl">
              Redux + Классовые компоненты + Tailwind CSS
            </p>
          </header>

          <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
            <div className="flex-1 flex justify-center">
              <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-2xl border border-white/20 w-full max-w-lg">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
                  Игровое поле
                </h2>
                <Board />
              </div>
            </div>

            <div className="flex-1 w-full max-w-lg">
              <GameInfo />
            </div>
          </div>

          <footer className="mt-12 text-center text-gray-500 text-sm md:text-base">
            <p>Используются классовые компоненты с connect() вместо хуков</p>
            <p className="mt-2">Tailwind CSS 4 • React 19 • Redux Toolkit</p>
          </footer>
        </div>
      </div>
    )
  }
}

export default App
