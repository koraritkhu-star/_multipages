import React, { useState, useEffect, useRef, useCallback } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";


import BasketballImg from "../img/Basketball.png";
import FootballImg from "../img/Football.png";
import VolleyballImg from "../img/Volleyball.png";
import HumanImg from "../img/Human.png";
import CartoonImg from "../img/Cartoon.png";
import FieldImg from "../img/field1.jpg";

const FIELD_WIDTH = 650;
const FIELD_HEIGHT = 400;
const BALL_DIAMETER = 100;
const VX = 5;
const VY = 5;
const INTERVAL = 25;
const MAX_X = FIELD_WIDTH - BALL_DIAMETER - 2;
const MAX_Y = FIELD_HEIGHT - BALL_DIAMETER - 2;

const BALL_IMAGES = {
  basketball: BasketballImg,
  football: FootballImg,
  volleyball: VolleyballImg,
  human: HumanImg,
  cartoon: CartoonImg,
  none: "#6c757d",
};

function App() {
  const [running, setRunning] = useState(false);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [goRight, setGoRight] = useState(true);
  const [goDown, setGoDown] = useState(true);
  const [selectedBall, setSelectedBall] = useState("none");

  const intervalRef = useRef(null);

  const calculate = useCallback(() => {
    setX((prevX) => {
      let newX = goRight ? prevX + VX : prevX - VX;
      if (newX >= MAX_X) {
        newX = MAX_X;
        setGoRight(false);
      } else if (newX <= 0) {
        newX = 0;
        setGoRight(true);
      }
      return newX;
    });

    setY((prevY) => {
      let newY = goDown ? prevY + VY : prevY - VY;
      if (newY >= MAX_Y) {
        newY = MAX_Y;
        setGoDown(false);
      } else if (newY <= 0) {
        newY = 0;
        setGoDown(true);
      }
      return newY;
    });
  }, [goRight, goDown]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(calculate, INTERVAL);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running, calculate]);

  const runClicked = () => setRunning((prev) => !prev);
  const handleBallClick = (type) => setSelectedBall(type);

  const fieldStyle = {
    width: `${FIELD_WIDTH}px`,
    height: `${FIELD_HEIGHT}px`,
    backgroundImage: `url(${FieldImg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    overflow: "hidden",
  };

  const ballStyle = {
    width: `${BALL_DIAMETER}px`,
    height: `${BALL_DIAMETER}px`,
    borderRadius: "50%",
    position: "absolute",
    left: `${x}px`,
    top: `${y}px`,
    backgroundColor:
      selectedBall === "none" ? BALL_IMAGES["none"] : "transparent",
    backgroundImage:
      selectedBall !== "none" ? `url(${BALL_IMAGES[selectedBall]})` : "none",
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const ballButtons = ["Basketball", "Football", "Volleyball", "Human", "Cartoon"];

  return (
    <div className="container text-center my-4">
      <div
        id="field"
        className="border border-dark mx-auto rounded"
        style={fieldStyle}
      >
        <div id="ball" style={ballStyle}></div>
      </div>

      {/* Controls */}
      <div className="mt-3 d-flex flex-column align-items-center">
        <div className="mb-2">
          <button
            id="run"
            className={`btn btn-xs ${running ? "btn-warning" : "btn-success"}`}
            onClick={runClicked}
          >
            <i className={`bi ${running ? "bi-pause" : "bi-play"}`}></i>
            &nbsp;{running ? "PAUSE" : "RUN"}
          </button>
        </div>

        <div className="d-flex flex-wrap justify-content-center gap-1">
          {/* None Button */}
          <button
            id="none"
            className={`btn btn-xs ${selectedBall === 'none' ? 'btn-secondary' : 'btn-outline-secondary'}`}
            onClick={() => handleBallClick('none')}
          >
            None
          </button>

          {/* Ball Buttons */}
          {ballButtons.map((name) => {
            const lowerName = name.toLowerCase();
            return (
              <button
                key={lowerName}
                className={`btn btn-xs ${selectedBall === lowerName ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => handleBallClick(lowerName)}
              >
                {name}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export default App;
