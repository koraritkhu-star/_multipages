import React, { useState } from "react";
import "./calculator.css";

const Calculator = () => {
  const [screen, setScreen] = useState("0");
  const [operator, setOperator] = useState("?");
  const [state, setState] = useState("S0");
  const [previous, setPrevious] = useState(0);
  const [lastOperand, setLastOperand] = useState(0);

  // 🔹 update operator color
  const getButtonClass = (op) => {
    if (operator === op) return "cal-btn cal-btn-orange";
    if (op === "+" || op === "-") return "cal-btn cal-btn-green";
    return "cal-btn";
  };

  // 🔹 Number clicked
  const numberClicked = (number) => {
    if (state === "S0") {
      setScreen(String(number));
      setState("S1");
    } else if (state === "S1") {
      if (screen.length < 9) {
        setScreen(screen + String(number));
      }
    } else if (state === "S2") {
      setScreen(String(number));
      setState("S1");
    }
  };

  // 🔹 Operator clicked
  const operatorClicked = (op) => {
    if (state === "S1") {
      setPrevious(parseFloat(screen));
      setOperator(op);
      setState("S2");
    } else if (state === "S2") {
      setOperator(op);
    }
  };

  // 🔹 Equal clicked
  const equalClicked = () => {
    if (operator !== "?") {
      let current = parseFloat(screen);
      let result = 0;
      let last = lastOperand;

      if (state === "S1") {
        last = current;
        setLastOperand(current);
      }

      if (operator === "+") result = previous + last;
      else if (operator === "-") result = previous - last;

      result = parseFloat(result.toPrecision(9)).toString();

      setScreen(result);
      setPrevious(parseFloat(result));
      setState("S0");
    }
  };

  // 🔹 CE clicked
  const ceClicked = () => {
    setScreen("0");
    setPrevious(0);
    setOperator("?");
    setState("S0");
  };

  // 🔹 Keyboard support
  React.useEffect(() => {
    const handleKey = (event) => {
      if (event.key >= "0" && event.key <= "9") numberClicked(Number(event.key));
      else if (event.key === "+" || event.key === "=") operatorClicked("+");
      else if (event.key === "-") operatorClicked("-");
      else if (event.key === "Enter") equalClicked();
      else if (event.key === "Escape") ceClicked();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  });

  return (
    <div className="container-cal">
      <div className="cal-container">
      <div className="cal-screen">{screen}</div>

      <div>
        <button className="cal-btn cal-btn-green " disabled>MC</button>
        <button className="cal-btn cal-btn-green" disabled>MR</button>
        <button className="cal-btn cal-btn-green" disabled>M+</button>
        <button className="cal-btn cal-btn-green" disabled>M−</button>
        <button className="cal-btn cal-btn-red" onClick={ceClicked}>CE</button>
      </div>

      <div>
        {[7, 8, 9].map(n => (
          <button key={n} className="cal-btn cal-btn-blue cal-btn-hover" onClick={() => numberClicked(n)}>{n}</button>
        ))}
        <button className="cal-btn cal-btn-green" disabled>÷</button>
        <button className="cal-btn cal-btn-green" disabled>√</button>
      </div>

      <div>
        {[4, 5, 6].map(n => (
          <button key={n} className="cal-btn cal-btn-blue cal-btn-hover" onClick={() => numberClicked(n)}>{n}</button>
        ))}
        <button className="cal-btn cal-btn-green" disabled>×</button>
        <button className="cal-btn cal-btn-green" disabled>%</button>
      </div>

      <div>
        {[1, 2, 3].map(n => (
          <button key={n} className="cal-btn cal-btn-blue cal-btn-hover" onClick={() => numberClicked(n)}>{n}</button>
        ))}
        <button id="minus" className={getButtonClass("-")} onClick={() => operatorClicked("-")}>−</button>
        <button className="cal-btn cal-btn-green" disabled>1/</button>
      </div>

      <div>
        <button className="cal-btn cal-btn-blue cal-btn-hover" onClick={() => numberClicked(0)}>0</button>
        <button className="cal-btn cal-btn-blue" disabled>.</button>
        <button className="cal-btn cal-btn-blue" disabled>+/-</button>
        <button id="plus" className={getButtonClass("+")} onClick={() => operatorClicked("+")}>+</button>
        <button className="cal-btn cal-btn-green cal-btn-hover" onClick={equalClicked}>=</button>
      </div>

    </div>
    </div>
  );
};

export default Calculator;
