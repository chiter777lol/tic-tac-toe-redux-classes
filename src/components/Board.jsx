import React, { Component } from 'react'
import { connect } from 'react-redux'
import { makeMove } from '../redux/actions'
import Square from './Square'

class Board extends Component {
  calculateWinner(squares) {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ]

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] }
      }
    }
    return null
  }

  handleClick(i) {
    const { history, stepNumber, makeMove } = this.props
    const current = history[stepNumber]

    if (this.calculateWinner(current.squares) || current.squares[i]) {
      return
    }

    makeMove(i)
  }

  renderSquare(i) {
    const { history, stepNumber } = this.props
    const current = history[stepNumber]
    const winnerInfo = this.calculateWinner(current.squares)
    const isWinnerSquare = winnerInfo && winnerInfo.line.includes(i)

    return (
      <Square
        key={i}
        value={current.squares[i]}
        onClick={() => this.handleClick(i)}
        isWinner={isWinnerSquare}
      />
    )
  }

  render() {
    return (
      <div className="flex flex-col gap-2 bg-gradient-to-br from-gray-900 to-black p-4 md:p-6 rounded-2xl shadow-2xl">
        <div className="flex gap-2">
          {this.renderSquare(0)}
          {this.renderSquare(1)}
          {this.renderSquare(2)}
        </div>
        <div className="flex gap-2">
          {this.renderSquare(3)}
          {this.renderSquare(4)}
          {this.renderSquare(5)}
        </div>
        <div className="flex gap-2">
          {this.renderSquare(6)}
          {this.renderSquare(7)}
          {this.renderSquare(8)}
        </div>
      </div>
    )
  }
}

const mapStateToProps = (state) => ({
  history: state.history,
  stepNumber: state.stepNumber,
})

const mapDispatchToProps = {
  makeMove,
}

export default connect(mapStateToProps, mapDispatchToProps)(Board)
