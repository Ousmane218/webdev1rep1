import { useState } from "react";

export default function TicTacToe() {
  const initialBoard = Array(9).fill(null);
  const [board, setBoard] = useState(initialBoard);
  const [xIsNext, setXIsNext] = useState(true);

  function handleClick(index) {
    if (board[index] || calculateWinner(board)) return;

    const newBoard = board.slice();
    newBoard[index] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  }

  const winner = calculateWinner(board);
  let status = winner
    ? "Winner: " + winner
    : "Next player: " + (xIsNext ? "X" : "O");

  function resetGame() {
    setBoard(initialBoard);
    setXIsNext(true);
  }

  return (
    <div className="flex flex-col items-center p-8 gap-4">
      <h1 className="text-2xl font-bold">Tic Tac Toe</h1>
      <div className="text-xl">{status}</div>

      <div className="grid grid-cols-3 gap-2">
        {board.map((square, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="w-20 h-20 text-3xl border border-black flex items-center justify-center"
          >
            {square}
          </button>
        ))}
      </div>

      <button
        onClick={resetGame}
        className="mt-4 px-4 py-2 rounded bg-gray-200"
      >
        Reset Game
      </button>
    </div>
  );
}

function calculateWinner(squares) {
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

  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
