
import React from 'react';

// let timer; // this is a global variable, it should be declared inside the component,
// but we will use ref istead
function Timer({targetTime, difficulty, timerStarted, handleStop, countDownTimer}) {



  

  return (
      <>
     
      <div className="timer">
        <div>Difficulty: {difficulty}</div>
      <div>Timer</div>
       <button onClick={ timerStarted ? handleStop : countDownTimer}
       >{timerStarted ? 'stop' : 'start'} Timer</button>
      </div>
    
    </>
  )
}

export default Timer