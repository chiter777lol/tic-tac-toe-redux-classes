import React, { Component } from 'react'
import { connect } from 'react-redux'
import { jumpToStep, resetGame } from '../redux/actions'

class GameInfo extends Component {
  calculateWinner(squares) {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ]

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  render() {
    const { history, stepNumber, xIsNext, jumpToStep, resetGame } = this.props
    const current = history[stepNumber]
    const winner = this.calculateWinner(current.squares)

    const moves = history.map((step, move) => {
      const location = step.moveLocation ?
        `(строка ${step.moveLocation[0]}, столбец ${step.moveLocation[1]})` : ''
      const desc = move ?
        `Ход #${move} ${location}` :
        'Начало игры'

      return (
        <li key={move} className="mb-3">
          <button
            onClick={() => jumpToStep(move)}
            className={`w-full text-left px-5 py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02] ${
              move === stepNumber
                ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white font-bold shadow-xl -translate-x-1'
                : 'bg-white/80 hover:bg-white border border-gray-200 hover:border-purple-300 hover:shadow-lg'
            }`}
          >
            <span className="flex items-center">
              {move === stepNumber && (
                <span className="mr-2">👉</span>
              )}
              {desc}
            </span>
          </button>
        </li>
      )
    })

    let status
    let statusClass = "text-2xl md:text-3xl font-bold text-center mb-6 p-5 rounded-2xl shadow-lg "

    if (winner) {
      status = `🎉 Победитель: ${winner}! 🎉`
      statusClass += "bg-gradient-to-r from-emerald-500 to-green-600 text-white animate-pulse-slow"
    } else if (stepNumber === 9 && !winner) {
      status = '🤝 Ничья!'
      statusClass += "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
    } else {
      status = `Следующий ход: ${xIsNext ? '❌ X' : '⭕ O'}`
      statusClass += "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white"
    }

    return (
      <div className="bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-2xl border border-white/20 w-full">
        <div className={statusClass}>
          {status}
        </div>

        {!winner && stepNumber < 9 && (
          <div className="mb-8">
            <div className="text-gray-700 font-medium mb-2">Прогресс хода:</div>
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
              <div
                className={`h-full transition-all duration-700 ease-out ${
                  xIsNext
                    ? 'bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 w-1/2'
                    : 'bg-gradient-to-r from-blue-500 to-blue-600 w-full'
                }`}
              ></div>
            </div>
          </div>
        )}

        <button
          onClick={resetGame}
          className="w-full mb-8 bg-gradient-to-r from-red-500 via-rose-500 to-pink-600 hover:from-red-600 hover:via-rose-600 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 text-lg flex items-center justify-center gap-3"
        >
          <span>🔄</span>
          <span>Новая игра</span>
        </button>

        <div className="mb-4">
          <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span>📜</span>
            История ходов:
          </h3>
          <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl p-5 shadow-inner max-h-96 overflow-y-auto border border-gray-100">
            <ul className="space-y-2">{moves}</ul>
          </div>
        </div>

        <div className="mt-8 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
          <h4 className="font-bold text-gray-700 mb-2">Статистика:</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-white rounded-lg shadow">
              <div className="text-2xl font-bold text-red-500">{stepNumber}</div>
              <div className="text-sm text-gray-600">Сделанных ходов</div>
            </div>
            <div className="text-center p-3 bg-white rounded-lg shadow">
              <div className="text-2xl font-bold text-blue-500">
                {stepNumber === 0 ? '-' : Math.floor(stepNumber / 2)}
              </div>
              <div className="text-sm text-gray-600">Ходов на игрока</div>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({
  history: state.history,
  stepNumber: state.stepNumber,
  xIsNext: state.xIsNext,
})

const mapDispatchToProps = {
  jumpToStep,
  resetGame,
}

export default connect(mapStateToProps, mapDispatchToProps)(GameInfo)
