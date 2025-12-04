import { ACTION_TYPES } from './types'

const initialState = {
  history: [{
    squares: Array(9).fill(null),
    moveLocation: null,
  }],
  stepNumber: 0,
  xIsNext: true,
}

const calculateWinner = (squares) => {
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

const getMoveLocation = (index) => {
  const locations = [
    [1, 1], [1, 2], [1, 3],
    [2, 1], [2, 2], [2, 3],
    [3, 1], [3, 2], [3, 3]
  ]
  return locations[index]
}

const gameReducer = (state = initialState, action) => {
  switch (action.type) {
    case ACTION_TYPES.MAKE_MOVE: {
      const { squareIndex } = action.payload
      const history = state.history.slice(0, state.stepNumber + 1)
      const current = history[history.length - 1]
      const squares = current.squares.slice()

      if (calculateWinner(squares) || squares[squareIndex]) {
        return state
      }

      squares[squareIndex] = state.xIsNext ? 'X' : 'O'
      const moveLocation = getMoveLocation(squareIndex)

      return {
        ...state,
        history: history.concat([{
          squares,
          moveLocation,
        }]),
        stepNumber: history.length,
        xIsNext: !state.xIsNext,
      }
    }

    case ACTION_TYPES.JUMP_TO_STEP: {
      const { stepNumber } = action.payload
      return {
        ...state,
        stepNumber,
        xIsNext: (stepNumber % 2) === 0,
      }
    }

    case ACTION_TYPES.RESET_GAME: {
      return initialState
    }

    default:
      return state
  }
}

export default gameReducer
