


export default function GameBoard({onPlay, board}) {
    
    // const [gameBoard, setGameBoard] = useState(initialGameBoard);
    // function handleClick(rowIndex, cellIndex) {
    //     setGameBoard(previousGameBoard => {
    //         const updatedGameBoard = [...previousGameBoard];
    //         updatedGameBoard[rowIndex][cellIndex] = currentPlayerSymbol;
    //         return updatedGameBoard;
    //     });
    //     onPlay();
    // }
    return (
        <ol id="game-board">
            {board.map((row, rowIndex) => (
                <li key={rowIndex}>
                    <ol>
                        {row.map((playerSymbol, cellIndex) => (
                            <li key={cellIndex}>
                                <button onClick={()=>{
                                    onPlay(rowIndex,cellIndex)}} 
                                    disabled={playerSymbol !== null}>{playerSymbol}
                                </button>
                            </li>
                        ))}
                    </ol>
                </li>
            ))}
        </ol>
    )
}

