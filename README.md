Build a Timer (Start / Stop / Reset) Use setInterval, store timer in state, and avoid memory leaks using cleanup in useEffect.






Line-by-Line Explanation
State
const [time, setTime] = useState(0);
const [running, setRunning] = useState(false);


time → the timer count

running → controls interval start/stop

Storing interval using useRef
const intervalRef = useRef(null);


Ref stores the interval ID.

Changing a ref does not cause re-renders.

Required to clear interval in cleanup.

Start interval when running = true
useEffect(() => {
  if (running) {
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  }

  return () => clearInterval(intervalRef.current);
}, [running]);


✔ Starts interval when running === true
✔ Stops existing interval whenever running changes
✔ Cleanup runs when component unmounts → no memory leaks

Start / Stop / Reset Handlers
const start = () => setRunning(true);
const stop = () => setRunning(false);


Reset:

setRunning(false);
setTime(0);
