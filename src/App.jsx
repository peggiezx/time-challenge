import Player from './components/Player.jsx';
import ScoreBoard from './components/ScoreBoard.jsx';
import TimerChallenge from './components/TimerChallenge.jsx';
import { useState, useRef } from 'react';

function App() {
  const [playerName, setPlayerName] = useState("");
  const [scores, setScores] = useState([]);

  function handleAddScore(playerName, score, difficulty) {
    const newScore = {
      name: playerName || "Unknown",
      score: parseFloat(score),
      difficulty,
      timestamp: Date.now()
    };

    setScores(prevScores => {
      const updated = [...prevScores, newScore];
      return updated.sort((a, b) => b.score - a.score).slice(0,10);
    });
  }

  return (
    <>
      <Player onSetName={setPlayerName}/>
      <div id="challenges">
        <TimerChallenge title="Easy" targetTime={1} onAddScore={handleAddScore} playerName={playerName}/>
        <TimerChallenge title="Not Easy" targetTime={5} onAddScore={handleAddScore} playerName={playerName}/>
        <TimerChallenge title="Getting tough" targetTime={10} onAddScore={handleAddScore} playerName={playerName}/>
        <TimerChallenge title="Pros only" targetTime={15} onAddScore={handleAddScore} playerName={playerName}/>
      </div>
      <div>
        <ScoreBoard scores={scores} />
      </div>
    </>
  );
}

export default App;
