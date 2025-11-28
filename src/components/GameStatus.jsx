import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { jumpToStep } from '../store/actions';

const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

const GameStatus = () => {
  const { history, stepNumber, xIsNext } = useSelector(state => state);
  const dispatch = useDispatch();

  const current = history[stepNumber];
  const winner = calculateWinner(current.squares);

  const moves = history.map((step, move) => {
    const desc = move ?
      `Перейти к ходу #${move} (${step.moveLocation[0]}, ${step.moveLocation[1]})` :
      'К началу игры';

    return (
      <li key={move}>
        <button
          onClick={() => dispatch(jumpToStep(move))}
          className={move === stepNumber ? 'current-move' : ''}
        >
          {desc}
        </button>
      </li>
    );
  });

  let status;
  if (winner) {
    status = `Выиграл: ${winner}`;
  } else if (stepNumber === 9) {
    status = 'Ничья!';
  } else {
    status = `Следующий ход: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="game-info">
      <div className="status">{status}</div>
      <ol className="moves-list">{moves}</ol>
    </div>
  );
};

export default GameStatus;
