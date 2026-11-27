import { useState, useRef, useEffect } from 'react';

function PomodoroTimer() {
  const [timerLeft, setTimerLeft] = useState(25 * 60);
  const [isRunning, setRunning] = useState(false);

  const renders = useRef(0);
  const timerId = useRef(null);

  useEffect(() => {
    if (isRunning && timerLeft > 0) {
      timerId.current = setInterval(() => {
        setTimerLeft(prev => prev - 1);
      }, 1000);
    }

    return () => {
      if (timerId.current !== null) {
        clearInterval(timerId.current);
        timerId.current = null;
      }
    };
  }, [isRunning, timerLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');

    return `${m}:${s}`;
  };

  const startTimer = () => {
    setRunning(true);
  };

  const stopTimer = () => {
    setRunning(false);
  };

  const resetTimer = () => {
    setRunning(false);
    setTimerLeft(25 * 60);
  };

  useEffect(() => {
    return () => {
      if (timerId.current !== null) {
        clearInterval(timerId.current);
      }
    };
  }, []);

  return (
    <section>
      <h1 className="home-timer">{formatTime(timerLeft)}</h1>
      <button onClick={startTimer}>Démarrer</button>
      <button onClick={stopTimer}>Pause</button>
      <button onClick={resetTimer}>Réinitialiser</button>
    </section>
  );
}

export default PomodoroTimer;