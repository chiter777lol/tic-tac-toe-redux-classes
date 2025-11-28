

import React from 'react';
import { useSelector } from 'react-redux';
import Cell from './Cell';

const Board = () => {
  const { history, stepNumber } = useSelector(state => state);
  const current = history[stepNumber];

  return (
    <div className="board">
      {current.squares.map((value, index) => (
        <Cell
          key={index}
          value={value}
          index={index}
        />
      ))}
    </div>
  );
};

export default Board;
