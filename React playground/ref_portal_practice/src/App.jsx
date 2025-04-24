
import './App.css';
import NameField from './components/NameField';
import ResultModal from './components/ResultModal';
import Timer from './components/Timer';
import { useRef, useState } from 'react';


function App() {
  
   const [timerExpired, setTimerExpired] =  useState(false);
   const [timerStarted, setTimerStarted] =  useState(false);


   const timer = useRef();

   
    const countDownTimer = () =>{
        setTimerStarted(true);

       timer.current = setTimeout(() => {
           setTimerExpired(true);  
        }, 2 * 1000);
    }

    const handleStop = () =>{
        setTimerStarted(false);
        clearTimeout(  timer.current);
    }


  return (
    <>
     <ResultModal timerExpired={timerExpired} />
    <NameField />
    <Timer targetTime={2} difficulty={'easy'} handleStop={handleStop} countDownTimer={countDownTimer} timerStarted={timerStarted}/>
    {/* <Timer targetTime={5} difficulty={'medium'} handleStop={handleStop} countDownTimer={countDownTimer} timerStarted={timerStarted}/>
    <Timer targetTime={7} difficulty={'hard'} handleStop={handleStop} countDownTimer={countDownTimer} timerStarted={timerStarted}/> */}
    </>
     
   
  )
  
}

export default App
