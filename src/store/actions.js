export const ACTION_TYPES = {
  MAKE_MOVE: 'MAKE_MOVE',
  RESET_GAME: 'RESET_GAME',
  JUMP_TO_STEP: 'JUMP_TO_STEP'
};

export const makeMove = (index) => ({
  type: ACTION_TYPES.MAKE_MOVE,
  payload: { index }
});

export const resetGame = () => ({
  type: ACTION_TYPES.RESET_GAME
});

export const jumpToStep = (step) => ({
  type: ACTION_TYPES.JUMP_TO_STEP,
  payload: { step }
});
