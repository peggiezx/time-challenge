import { forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

const ResultModal = forwardRef(function ResultModal({ result, targetTime, remainingTime, onReset, onScoreLog, playerName, difficulty }, ref) {
    const dialog = useRef();

    const userLost = remainingTime <= 0;

    const formattedRemainingTime = (remainingTime / 1000).toFixed(2);

    const score = userLost ? 0 : ((1 -(remainingTime / (targetTime * 1000))) * 100).toFixed(2);

    useImperativeHandle(ref, () => {
        return {
                open(){
                dialog.current.showModal();
            }
        }       
    });

    return createPortal(
        <dialog ref={dialog} className="result-modal" onClose={onReset} >
        {userLost && <h2>You {result}</h2>}
        {!userLost && <h2>Your Score: {score} </h2>
}
        <p>The target timer was <strong>{targetTime}seconds.</strong> </p>
        <p>You stopped the timer with <strong> {formattedRemainingTime} seconds left.</strong></p>
        <form method="dialog" onSubmit={()=> {
            if (!userLost && onScoreLog) {
                onScoreLog(playerName, score, difficulty);
            }
            onReset();
        }}>
            <button>Close</button>
        </form>
    </dialog>,
    document.getElementById('modal')
    )
});

export default ResultModal;