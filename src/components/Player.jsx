import { useState } from 'react';

export default function Player({initialName, symbol, isActive}) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(initialName);

    function handleEdit() {
        setIsEditing(isEditing => !isEditing);
    }

    function handleChange(event) {
        setPlayerName(event.target.value);
    }

    let editedPlayer = <span className="player-name">{playerName}</span>;
    let btnText = 'Edit';

    if (isEditing) {
        editedPlayer = <input type="text" required  value={playerName} onChange={handleChange}/>;
        btnText = 'Save';
    }

    return (
        <li className={isActive?'active':''}>
            <span className="player">
                {editedPlayer}
                <span className="player-symbol">{symbol}</span>
            </span>
            <button onClick={handleEdit}>{btnText}</button>
        </li>
    )
}