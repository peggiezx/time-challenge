import { useRef, useState } from "react";
import ResultModal from "./ResultModal";

export default function TimerChallenge({ title, targetTime, onAddScore, playerName }) {
    const timer = useRef();
    const dialog = useRef();

    // const [timerStarted, setTimerStarted] = useState(false);
    // const [timerExpired, setTimerExpired] = useState(false);
    const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
    
    const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

    function handleStart() {
        //check the timeremaining every 10milli-seconds
        timer.current = setInterval(()=>{
            setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 10);
        }, 10);
    }
    
    if (timeRemaining <= 0) {
        clearInterval(timer.current);
        dialog.current.open();
    }

    function handleReset() {
        setTimeRemaining(targetTime * 1000);

    }

    function handleStop() {
        clearTimeout(timer.current);
        dialog.current.open();
    }
        return (
            <>
            <ResultModal 
                ref={dialog} 
                onReset={handleReset} 
                targetTime={targetTime} 
                result={timerIsActive ? "win":"lost"} 
                remainingTime={timeRemaining} 
                onScoreLog={onAddScore}
                playerName={playerName}
                difficulty={title}
            />
            <section className="challenge">
        <h2>
           {title}
        </h2>
        <p className="challenge-time">
        {targetTime} second{targetTime > 1 ? 's': ''}
        </p>
        <p>
            <button onClick={timerIsActive ? handleStop : handleStart}>
                {timerIsActive ? 'Stop' : 'Start'} Challenge
            </button>
        </p>
        <p className={timerIsActive ? 'active' : undefined}>
           {timerIsActive ? 'Timer is running...' : 'Timer inactive'} 
        </p>
    </section>
            </>
        )
}