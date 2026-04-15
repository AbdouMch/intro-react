export default function History ({history, redoHistory}) {
    return (
        <ul className="game-info">
            {
                history.map(
                    (move, index) => (
                        <li key={index} data-pos={index}>
                            <button onClick={() => redoHistory(index)}>{0 === index ? "Go to game start" : "Go to move " + index }</button>
                        </li>
                    )
                )
            }
        </ul>
    )
}