import React from "react";
import "./App.css";

const QuizList = ({
  question,
  options = [],
  handleClick,
  handleNextQuestion,
  currentAnswer,
}) => {
  return (
    <div className="quiz-container">
      <h2>{question}</h2>

      <ul className="quiz-options">
        {options.map((options, index) => (
          <li
            key={index}
            className={`quiz-option ${currentAnswer === options ? "selected" : ""}`}
            onClick={() => {
              handleClick(options);
            }}
          >
            {options}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default QuizList;
