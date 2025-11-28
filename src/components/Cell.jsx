import React from 'react';
import { useDispatch } from 'react-redux';
import { makeMove } from '../store/actions';

const Cell = ({ value, index }) => {
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(makeMove(index));
  };

  return (
    <button
      className="cell"
      onClick={handleClick}
    >
      {value}
    </button>
  );
};

export default Cell;
