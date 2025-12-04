import React, { Component } from 'react'

class Square extends Component {
  render() {
    const { value, onClick, isWinner } = this.props

    let className = "w-20 h-20 md:w-24 md:h-24 border-2 text-4xl md:text-5xl font-bold flex items-center justify-center transition-all duration-300 "

    if (isWinner) {
      className += "bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-xl scale-105 animate-pulse-slow border-emerald-300 "
    } else {
      className += "bg-white/90 hover:bg-white border-gray-200 hover:border-gray-300 hover:shadow-lg active:scale-95 "
    }

    if (value === 'X') {
      className += "text-red-500 "
    } else if (value === 'O') {
      className += "text-blue-500 "
    }

    return (
      <button
        className={className}
        onClick={onClick}
        aria-label={`Клетка ${value || 'пустая'}`}
      >
        {value}
      </button>
    )
  }
}

export default Square
