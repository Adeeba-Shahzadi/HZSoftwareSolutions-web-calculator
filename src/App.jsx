import React, { useState, useEffect } from "react";
import Button from "./components/Button";
import Display from "./components/Display";
import "./App.css";

function App() {
  const [currentValue, setCurrentValue] = useState("0");
  const [previousValue, setPreviousValue] = useState(null);
  const [operator, setOperator] = useState(null);

  // 1. handleInput FIRST
  const handleInput = (label) => {
    if (label === "AC") {
      setCurrentValue("0");
      setPreviousValue(null);
      setOperator(null);
    } else if (label === "⌫") {
      setCurrentValue(
        currentValue.length > 1 ? currentValue.slice(0, -1) : "0",
      );
    } else if (["+", "-", "×", "÷", "%"].includes(label)) {
      setPreviousValue(currentValue);
      setOperator(label);
      setCurrentValue("");
    } else if (label === "=") {
      if (!operator || !previousValue) return;
      const prev = parseFloat(previousValue);
      const curr = parseFloat(currentValue);
      let res = 0;
      if (operator === "+") res = prev + curr;
      if (operator === "-") res = prev - curr;
      if (operator === "×") res = prev * curr;
      if (operator === "÷") res = prev / curr;
      if (operator === "%") res = prev % curr;

      let finalRes;
      if (Math.abs(res) > 999999999) {
        finalRes = res.toExponential(8);
      } else {
        finalRes = parseFloat(res.toPrecision(10)).toString();
      }

      setCurrentValue(finalRes);
      setPreviousValue(null);
      setOperator(null);
    } else {
      setCurrentValue(
        currentValue === "0" || currentValue === ""
          ? label
          : currentValue + label,
      );
    }
  };

  // 2. useEffect by keyboard
  useEffect(() => {
    const handleKeyDown = (event) => {
      let key = event.key;

      // Map keys
      if (key === "Enter") key = "=";
      if (key === "Backspace") key = "⌫";
      if (key === "Escape") key = "AC";
      if (key === "*") key = "×";
      if (key === "/") key = "÷";

      const buttons = document.querySelectorAll(".btn");
      const targetBtn = Array.from(buttons).find(
        (btn) => btn.innerText === key,
      );

      if (targetBtn) {
        handleInput(key);
        targetBtn.classList.add("pressed");
        setTimeout(() => targetBtn.classList.remove("pressed"), 100);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentValue, operator, previousValue]); // This keeps the values in sync

  // 3. RETURN JSX
  return (
    <div className="main-container">
      <h1 className="web-heading">Web Calculator</h1>

      <div className="calculator-body">
        <Display value={currentValue} />

        <div className="button-grid">
          {/* Row 1 */}
          <Button label="AC" className="btn-light-gray" onClick={handleInput} />
          <Button label="⌫" className="btn-light-gray" onClick={handleInput} />
          <Button label="%" className="btn-light-gray" onClick={handleInput} />
          <Button label="÷" className="btn-orange" onClick={handleInput} />

          {/* Row 2 */}
          <Button label="7" className="btn-dark-gray" onClick={handleInput} />
          <Button label="8" className="btn-dark-gray" onClick={handleInput} />
          <Button label="9" className="btn-dark-gray" onClick={handleInput} />
          <Button label="×" className="btn-orange" onClick={handleInput} />

          {/* Row 3 */}
          <Button label="4" className="btn-dark-gray" onClick={handleInput} />
          <Button label="5" className="btn-dark-gray" onClick={handleInput} />
          <Button label="6" className="btn-dark-gray" onClick={handleInput} />
          <Button label="-" className="btn-orange" onClick={handleInput} />

          {/* Row 4 */}
          <Button label="1" className="btn-dark-gray" onClick={handleInput} />
          <Button label="2" className="btn-dark-gray" onClick={handleInput} />
          <Button label="3" className="btn-dark-gray" onClick={handleInput} />
          <Button label="+" className="btn-orange" onClick={handleInput} />

          {/* Row 5 */}
          <Button
            label="0"
            className="btn-dark-gray btn-zero"
            onClick={handleInput}
          />
          <Button label="." className="btn-dark-gray" onClick={handleInput} />
          <Button label="=" className="btn-orange" onClick={handleInput} />
        </div>
      </div>
    </div>
  );
}

export default App;
