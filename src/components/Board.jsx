import Square from "./Square"

export default function Board({squares, player, onNewMove}) {
    let status
    const winner = calculateWinner(squares)
    const isDraw = null === winner && squares.every(Boolean)
    let gameOver = null !== winner || isDraw

    function handleSquareClick(squareIndex) {
        if (squares[squareIndex]) {
            return
        }

        const newSquares = squares.slice()
        newSquares[squareIndex] = player;
        onNewMove(newSquares);
    }

    if (winner) {
        status = `Winner : ${winner}`
    } else if (isDraw) {
        status = "Game Over!"
    } else {
        status = `Next move : ${player}`
    }

    return (
        <>
            <div className="status">{status}</div>
            <div className="board-row">
                <Square value={squares[0]} onSquareClick={() => handleSquareClick(0)} disabled={gameOver}/>
                <Square value={squares[1]} onSquareClick={() => handleSquareClick(1)} disabled={gameOver}/>
                <Square value={squares[2]} onSquareClick={() => handleSquareClick(2)} disabled={gameOver}/>
            </div>
            <div className="board-row">
                <Square value={squares[3]} onSquareClick={() => handleSquareClick(3)} disabled={gameOver}/>
                <Square value={squares[4]} onSquareClick={() => handleSquareClick(4)} disabled={gameOver}/>
                <Square value={squares[5]} onSquareClick={() => handleSquareClick(5)} disabled={gameOver}/>
            </div>
            <div className="board-row">
                <Square value={squares[6]} onSquareClick={() => handleSquareClick(6)} disabled={gameOver}/>
                <Square value={squares[7]} onSquareClick={() => handleSquareClick(7)} disabled={gameOver}/>
                <Square value={squares[8]} onSquareClick={() => handleSquareClick(8)} disabled={gameOver}/>
            </div>
        </>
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
    ]

    let count = lines.length - 1

    for (let i = 0; i <= count; i++) {
        const [a, b, c] = lines[i]

        if (squares[a] && squares[b] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a]
        }
    }

    return null;
}