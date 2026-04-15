import {useState} from "react";

import Board from "./Board";
import History from "./History";

export default function Game() {
    const [history, setHistory] = useState([Array(9).fill(null)])
    const [currentMove, setCurrentMove] = useState(0)

    const currentPlay = history[currentMove]
    const currentPlayer = 0 === currentMove % 2 ? 'X' : 'O'


    function addMove(move) {
        let nextHistory = [...history.slice(0, currentMove + 1), move];
        setHistory(nextHistory)
        setCurrentMove(nextHistory.length - 1)
    }

    function redoHistory(pos) {
        setHistory(history.slice(0, pos + 1))
        setCurrentMove(pos)
    }

    return (
        <div className="game">
            <div>
                <Board player={currentPlayer} onNewMove={addMove} squares={currentPlay}></Board>
            </div>
            <div>
                <History history={history} redoHistory={redoHistory} />
            </div>
        </div>
    )
}
