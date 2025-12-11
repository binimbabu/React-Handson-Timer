import { useEffect, useState, useRef } from "react";

function App() {
  var [timer, setTimer] = useState(0);
  var [running, setRunning] = useState(false);
  var intrevalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intrevalRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      clearInterval(intrevalRef.current);
    };
  }, [running]);

  function start() {
    return setRunning(true);
  }
  function stop() {
    return setRunning(false);
  }
  function reset() {
    setRunning(false);
    setTimer(0);
  }

  return (
    <div style={{ textAlign: "center" }}>
      <p>Timer - {timer}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default App;
