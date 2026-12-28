import "./App.css";
import { useStopwatch } from 'react-timer-hook';
import { useState } from "react";

function App() {
  const {
    totalMilliseconds,
    milliseconds,
    seconds,
    minutes,
    isRunning,
    start,
    pause,
    reset,
  } = useStopwatch({autoStart: false, interval: 20})

  const [mode, setMode] = useState(false) // false is platform mode :)))))

  return (
    <>
      <main className="layout">
        <div className="configuration">
          <h2>Train Speed Calculator</h2>
          <div className="modeSelector">
            <div>
              <input type="radio" name="mode" id="platform" defaultChecked onChange={() => setMode(false)}/>
              <label htmlFor="platform">Platform mode</label>
            </div>
            <div>
              <input type="radio" name="mode" id="trainset" onChange={() => setMode(true)}/>
              <label htmlFor="trainset">Trainset mode</label>
            </div>
          </div>
          <div>
            {mode ? <TrainsetMode stopwatchTime={totalMilliseconds} /> : <PlatformMode stopwatchTime={totalMilliseconds}/>}
          </div>
        </div>
        <div className="stopwatch">
          <div className="numbers">
            <span>{String(minutes).padStart(2, "0")}</span>
            <span>:</span>
            <span>{String(seconds).padStart(2, "0")}</span>
            <span>:</span>
            <span>{String(milliseconds).padStart(3, "0")}</span>
          </div>
          <div className="stopwatchControls">
            <div className="stopstart">
              <button className="reset" onClick={() => reset(0, false)}>Reset</button>
              <button
                className={isRunning ? "stop" : "start"}
                onClick={() => isRunning ? pause() : start()}
              >
                {isRunning ? "Stop" : "Start"}
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function PlatformMode({stopwatchTime}) {
  return (
    <>
      <h1>platform mode!</h1>
      <p>{stopwatchTime}</p>
    </>
  )
}

function TrainsetMode({stopwatchTime}) {
  return (
    <>
      <h1>trainset mode!</h1>
      <p>{stopwatchTime}</p>
    </>
  )
}

export default App;
