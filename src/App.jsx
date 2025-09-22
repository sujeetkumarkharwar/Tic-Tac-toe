import { useState, useEffect } from "react";
import Swal from "sweetalert2";

function Square({ value, onSquareClick, highlight }) {
  return (
    <button
      className={`square ${highlight ? "highlight" : ""}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares).winner || squares[i]) {
      return;
    }
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  const result = calculateWinner(squares);

 
  useEffect(() => {
    if (result.winner) {
      Swal.fire({
        title: "🎉 Game Over!",
        text: `Winner: ${result.winner}`,
        icon: "success",
        confirmButtonText: "OK",
      });
    } else if (!squares.includes(null)) {
      Swal.fire({
        title: "😮 It's a Draw!",
        text: "No more moves left.",
        icon: "info",
        confirmButtonText: "Restart",
      });
    }
  }, [result, squares]);

  let status;
  if (result.winner) {
    status = "Winner: " + result.winner;
  } else if (!squares.includes(null)) {
    status = "Draw!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <div className="text-center">
      <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} highlight={result.line?.includes(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} highlight={result.line?.includes(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} highlight={result.line?.includes(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} highlight={result.line?.includes(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} highlight={result.line?.includes(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} highlight={result.line?.includes(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} highlight={result.line?.includes(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} highlight={result.line?.includes(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} highlight={result.line?.includes(8)} />
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function restartGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      const lastMove = getLastMove(history[move - 1], squares);
      description = `Go to move #${move} (Row: ${lastMove.row}, Col: ${lastMove.col})`;
    } else {
      description = "Go to game start";
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  return (
    <div className="game text-center">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        <button className="restart-btn" onClick={restartGame}>
          🔄 Restart
        </button>
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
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
  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line };
    }
  }
  return { winner: null, line: null };
}

function getLastMove(prevSquares, currentSquares) {
  for (let i = 0; i < 9; i++) {
    if (prevSquares[i] !== currentSquares[i]) {
      return { row: Math.floor(i / 3) + 1, col: (i % 3) + 1 };
    }
  }
  return { row: "-", col: "-" };
}
