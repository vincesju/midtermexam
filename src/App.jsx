import React, { useState } from "react";
import "./App.css";

// Display Component Function
function Display({ value }) {
  return (
    <input
      className="display"
      type="text"
      value={value}
      disabled
    />
  );
}

// Button Component Function
function Button({ label, className = "", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {label}
    </button>
  );
}

export default function App() {
  const [display, setDisplay] = useState("10 Things That Require Zero Talent");

  // Object mapping numbers to their corresponding messages
  const numberMessages = {
    "1": "Being On Time",
    "2": "Making An Effort",
    "3": "Being High Energy",
    "4": "Having A Positive Attitude",
    "5": "Being Passionate",
    "6": "Using Good Body Language",
    "7": "Being Coachable",
    "8": "Doing A Little Extra",
    "9": "Being Prepared",
    "0": "Having A Strong Work Ethic"
  };

  // Handle number button clicks
  const handleNumberClick = (number) => {
    setDisplay(numberMessages[number]);
  };

  // Handle NAME button click
  const handleNameClick = () => {
    setDisplay("JUSTIN VINCE SUNGA");
  };

  // Handle SUBJ button click
  const handleSubjClick = () => {
    setDisplay("IT3A");
  };

  return (
    <div className="container">
      <div className="calculator">
        <h1 className="header">JUSTIN VINCE SUNGA - IT3A</h1>
        <Display value={display} />
        <div className="buttons">
          <Button label="7" onClick={() => handleNumberClick("7")} />
          <Button label="8" onClick={() => handleNumberClick("8")} />
          <Button label="9" onClick={() => handleNumberClick("9")} />

          <Button label="4" onClick={() => handleNumberClick("4")} />
          <Button label="5" onClick={() => handleNumberClick("5")} />
          <Button label="6" onClick={() => handleNumberClick("6")} />

          <Button label="1" onClick={() => handleNumberClick("1")} />
          <Button label="2" onClick={() => handleNumberClick("2")} />
          <Button label="3" onClick={() => handleNumberClick("3")} />

          <Button label="NAME" onClick={handleNameClick} />
          <Button label="0" onClick={() => handleNumberClick("0")} />
          <Button label="SUBJ" onClick={handleSubjClick} />
        </div>
      </div>
    </div>
  );
}