import React, { useState } from "react";
import QuizList from "./QuizList";

const Quiz = () => {
  const [currentQuestionIndex, SetCurrentQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const handleClick = (option) => {
    setCurrentAnswer(option);
    if (option === questions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
  };
  const handleNextQuestion = () => {
    SetCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const questions = [
    {
      question: "What is react?",
      options: ["library", "framework", "testing", "css"],
      answer: "library",
    },
    {
      question: "What is js ?",
      options: ["library", "framework", "language", "css"],
      answer: "language",
    },
  ];

  return currentQuestionIndex < questions.length ? (
    <>
      <div>
        <QuizList
          question={questions[currentQuestionIndex].question}
          options={questions[currentQuestionIndex].options}
          handleClick={handleClick}
          currentAnswer={currentAnswer}
        />
        <button
          disabled={currentAnswer === null}
          className={currentAnswer === null ? "" : ""}
          onClick={handleNextQuestion}
        >
          Next Question
        </button>
      </div>
    </>
  ) : (
    <>
      <div>Your Score is:{score}</div>
    </>
  );
};

export default Quiz;
