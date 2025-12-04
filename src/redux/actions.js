import { ACTION_TYPES } from './types'

export const makeMove = (squareIndex) => ({
  type: ACTION_TYPES.MAKE_MOVE,
  payload: { squareIndex }
})

export const jumpToStep = (stepNumber) => ({
  type: ACTION_TYPES.JUMP_TO_STEP,
  payload: { stepNumber }
})

export const resetGame = () => ({
  type: ACTION_TYPES.RESET_GAME
})
