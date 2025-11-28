import React from 'react';
import { useDispatch } from 'react-redux';
import { resetGame } from '../store/actions';

const ResetButton = () => {
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(resetGame());
  };

  return (
    <button className="reset-button" onClick={handleReset}>
      Начать заново
    </button>
  );
};

export default ResetButton;
