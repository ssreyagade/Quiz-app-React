import { useState, React } from "react";
import "./App.css";

export default function TikTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXtrue, setXtrue] = useState(true);
  const [winner, setWinner] = useState(null);
  const squareClick = (index) => {
    return (
      <button className="squares" onClick={() => handleClick(index)}>
        {board[index]}
      </button>
    );
  };
  const handleClick = (index) => {
    console.log(index, "Click");
    if (board[index] !== null || winner) return;
    const newBoard = [...board];
    newBoard[index] = isXtrue ? "X" : "O";
    setBoard(newBoard);
    setXtrue(!isXtrue);
    const checkWinner = combinationCheck(newBoard);
    if (checkWinner) {
      setWinner(newBoard[0]);
    }
  };

  const combinationCheck = (newBoard) => {
    const winnercombo = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < winnercombo.length; i++) {
      const [a, b, c] = winnercombo[i];
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[a] === newBoard[c]
      )
        return winnercombo[i];
    }
    return null;
  };
  return (
    <>
      <h2>
        {winner ? `Winner: ${winner}` : `Next Player: ${isXtrue ? "X" : "O"}`}
      </h2>
      <div className="Board">
        <div className="board-row">
          {squareClick(0)}
          {squareClick(1)}
          {squareClick(2)}
        </div>
        <div className="board-row">
          {squareClick(3)}
          {squareClick(4)}
          {squareClick(5)}
        </div>
        <div className="board-row">
          {squareClick(6)}
          {squareClick(7)}
          {squareClick(8)}
        </div>
      </div>
    </>
  );
}
