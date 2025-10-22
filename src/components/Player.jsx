import { useState, useRef } from 'react';

export default function Player( { onSetName } ) {

  const playerName = useRef();

  const [enteredPlayerName, setEnteredPlayerName] = useState("");

  function handleClick() {
    const name = playerName.current.value;
    setEnteredPlayerName(name);
    playerName.current.value = '';
    onSetName(name);

  }

  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ?? 'unknown entity'}! </h2>
      <p>
        <input ref={playerName} type="text"/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}
