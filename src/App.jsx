import "./App.css";
import { useStopwatch } from "react-timer-hook";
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
  } = useStopwatch({ autoStart: false, interval: 20 });

  const [mode, setMode] = useState(false); // false is platform mode :)))))

  return (
    <>
      <main className="layout">
        <div className="configuration">
          <h2>Train Speed Calculator</h2>
          <div className="modeSelector">
            <div>
              <input
                type="radio"
                name="mode"
                id="platform"
                defaultChecked
                onChange={() => setMode(false)}
              />
              <label htmlFor="platform">Platform mode</label>
            </div>
            <div>
              <input
                type="radio"
                name="mode"
                id="trainset"
                onChange={() => setMode(true)}
              />
              <label htmlFor="trainset">Trainset mode</label>
            </div>
          </div>
          <div>
            {mode ? (
              <TrainsetMode stopwatchTime={totalMilliseconds} />
            ) : (
              <PlatformMode stopwatchTime={totalMilliseconds} />
            )}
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
              <button className="reset" onClick={() => reset(0, false)}>
                Reset
              </button>
              <button
                className={isRunning ? "stop" : "start"}
                onClick={() => (isRunning ? pause() : start())}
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

function PlatformMode({ stopwatchTime }) {
  const [platforms, setPlatforms] = useState([
    {
      name: "AT - Neukirchen bei Lambach",
      platformLength: 189.68,
    },
    {
      name: "HU - Lébény-Mosonszentmiklós 'A' platform",
      platformLength: 317.79,
    },
  ]);

  const [length, setLength] = useState(0);

  const changeSelect = (e) => {
    if (e.target.value == "custom") {
      setLength(0);
    } else {
      setLength(platforms[e.target.value].platformLength);
    }
  };

  return (
    <>
      <h2>Enter platform length...</h2>
      <div>
        <div className="lengthInputBox">
          <input
            type="number"
            name="length"
            id="length"
            className="length"
            value={length}
            onChange={(e) => setLength(e.target.value)}
          />
          <label htmlFor="length" className="lengthLabel">
            m
          </label>
        </div>
        <span className="helptext">
          <a
            href="https://github.com/mbreadmachine/train-speed-calc#measuring-a-platforms-length"
            target="_blank"
          >
            How to measure length?
          </a>
        </span>
      </div>
      <h2>...or select a station already saved</h2>
      <div>
        <select
          name="stations"
          id="stations"
          defaultValue="custom"
          onChange={(e) => changeSelect(e)}
        >
          <option value="custom">Custom...</option>
          {platforms.map((platform, i) => (
            <option value={i} key={i}>
              {platform.name} - {platform.platformLength} m
            </option>
          ))}
        </select>
      </div>
      <hr />
      <Calculate stopwatchTime={stopwatchTime} length={length} />
      <br />
    </>
  );
}

function TrainsetMode({ stopwatchTime }) {
  return (
    <>
      <h1>trainset mode!</h1>
      <p>{stopwatchTime}</p>
    </>
  );
}

function Calculate({ stopwatchTime, length }) {
  const [calcedSpeed, setCalcedSpeed] = useState(0); // m/s

  const calculateSpeed = () => {
    let timeinsec = stopwatchTime / 1000;
    let speed = length / timeinsec;
    console.log(speed)
    setCalcedSpeed(speed);
  };

  return (
    <>
      <div>
        <button className="calcButton" onClick={() => calculateSpeed()}>
          Calculate speed with stopwatch
        </button>
        {calcedSpeed == 0 ? (
          <></>
        ) : (
          <div>
            <h2>Your train went about...</h2>
            <span className="statNum">{(calcedSpeed * 3.6).toFixed(2)} km/h</span>
            <p>which is...</p>
            <span className="statNum">{calcedSpeed.toFixed(2)} m/s</span>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
