export default function Square(props) {

    return <button
        className="square"
        onClick={props.onSquareClick}
        disabled={props.disabled}
    >
        {props.value}
    </button>;
}