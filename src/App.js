import { useEffect, useState } from "react";
import "./styles.css";

const ProgressBar = ({ progress }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setAnimatedProgress(progress);
    }, 100);
  }, [progress]);

  return (
    <>
      <div className="container">
        <div
          className="progress-bar"
          style={{
            // width: `${animatedProgress}%`,
            transform: `translateX(${animatedProgress - 100}%)`,
          }}
          aria-valuenow={progress}
          role="progressbar"
          aria-valuemax="100"
          aria-valuemin="0"
        >
          {progress}%
        </div>
      </div>
    </>
  );
};

const bars = [1, 5, 10, 30, 50, 70, 90, 100];

export default function App() {
  return (
    <div className="App">
      <h1>Progress Bar</h1>
      {bars.map((bar, index) => {
        return <ProgressBar key={bar} progress={bar} />;
      })}
    </div>
  );
}
