// ...existing code...
import React, { useState, useEffect, useRef } from 'react';

export default function App() {
  const [elapsed, setElapsed] = useState(0); // milliseconds
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsed(e => e + 10);
      }, 10);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  const format = ms => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };

  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', padding: 20 }}>
      <h1>Stopwatch</h1>
      <div style={{ fontSize: 48, margin: 20, fontVariantNumeric: 'tabular-nums' }}>{format(elapsed)}</div>
      <div>
        <button onClick={() => setIsRunning(r => !r)} style={{ padding: '10px 20px', marginRight: 10 }}>
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            setElapsed(0);
          }}
          style={{ padding: '10px 20px' }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
// ...existing code...