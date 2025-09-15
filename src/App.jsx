import { useState } from 'react';
import { WINNING_COMBINATIONS } from './winning-combinations';

import Player from './components/Player';
import GameBoard from './components/GameBoard';
import GameOver from './components/GameOver';
import Log from './components/Log';

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function deriveActivePlayer(gameTurns) {
  let activePlayer = 'X';

  if(gameTurns.length>0 && gameTurns[0].player === 'X'){
    activePlayer = 'O';
  }

  return activePlayer;
}

function App() {
  // const [currentPlayer, setCurrentPlayer] = useState('X');
  const [gameTurns, setGameTurns] = useState([]);
  // const [hasWinner, setHasWinner] = userState(false);
  const currentPlayer = deriveActivePlayer(gameTurns);

  let gameBoard = [...initialGameBoard.map(array => [...array])];
  let winner;

    for(const turn of gameTurns){
        const { square, player } = turn;
        const { row, col} = square;

        gameBoard[row][col] = player;
    }

  for(const combination of WINNING_COMBINATIONS){
    const firstSquareSymbol =  gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol =  gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol =  gameBoard[combination[2].row][combination[2].column];

    if(firstSquareSymbol && 
      firstSquareSymbol === secondSquareSymbol && 
      firstSquareSymbol === thirdSquareSymbol ){
        winner = firstSquareSymbol;
    }
  }

  const hasDraw = gameTurns.length === 9 && !winner;

  function handlePlay(rowIndex, cellIndex) {
    // setCurrentPlayer((currentPlayer) => currentPlayer === 'X' ? 'O' : 'X');
    setGameTurns(prevTurns => {
      const activePlayer = deriveActivePlayer(prevTurns);

      // if(prevTurns.length>0 && prevTurns[0].player === 'X'){
      //   activePlayer = 'O';
      // }

      const updatedTurns = [
        { square : {row: rowIndex, col: cellIndex}, player: activePlayer }, 
        ...prevTurns
      ];

      return updatedTurns;
    })
  }

  function handleRestart(){
      setGameTurns([]);
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName="Shivaratn" symbol="X"  isActive={currentPlayer === 'X'}/>
          <Player initialName="Priyanka" symbol="O" isActive={currentPlayer === 'O'} />
        </ol>
        {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestart} />}
        <GameBoard onPlay={handlePlay}  
         board={gameBoard}/>
      </div>
      <Log turns = {gameTurns} />
    </main>
  )
}

export default App
