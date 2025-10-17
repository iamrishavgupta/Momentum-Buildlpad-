import { useState } from "react"; 
import Confetti from "react-confetti";
import QuestionCard from "./components/QuestionCard";
import { getShuffledQuestions } from "./data/questions";

function App() {
  const [questions, setQuestions] = useState(getShuffledQuestions());
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleAnswer = (option) => {
    if (showFeedback) return;
    setSelectedAnswer(option);
    setShowFeedback(true);

    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const goToNext = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setIsFinished(true);
    }
  };

  const restartQuiz = () => {
    setQuestions(getShuffledQuestions());
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setIsFinished(false);
  };

  const calculateProgress = () => {
    if (isFinished) return 100;
    const baseProgress = (currentQuestion / questions.length) * 100;
    const questionProgress = selectedAnswer ? (1 / questions.length) * 100 : 0;
    return baseProgress + questionProgress;
  };

  const percentage = (score / questions.length) * 100;
  const showConfetti = isFinished && percentage > 50;

  return (
    <div 
      className="relative min-h-screen text-white flex flex-col items-center justify-center p-4 bg-cover bg-center"
      style={{ backgroundImage: "url('/tum.jpg')" }}



    >
      {/* Black overlay with shadow effect */}
      {/* <div className="absolute inset-0 bg-black bg-opacity-40"></div> */}

      <div className="relative z-10 w-full flex flex-col items-center">
        {showConfetti && <Confetti />}
        <div className="text-center mb-8">
          {/* Heading in pure black */}
          <h1 className="text-4xl font-bold text-white mb-2">Momentum X Buildlpad Quiz</h1>

          {/* Subtitle in white (more visible on dark bg) */}
          <h2 className=" text-white font-semibold">
           Test your knowledge about Momentum X Buildlpad 🚀
          </h2>

        </div>

        {/* Progress bar */}
        <div className="w-full max-w-xl mb-6">
          <div className="bg-gray-700 h-3 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 duration-500 ease-out transition-all"
              style={{ width: `${calculateProgress()}%` }}
            ></div>
          </div>
        </div>

        {!isFinished ? (
          <>
            <QuestionCard
              showFeedback={showFeedback}
              onAnswer={handleAnswer}
              data={questions[currentQuestion]}
              current={currentQuestion}
              total={questions.length}
              selected={selectedAnswer}
            />
            <div className="mt-6 min-h-[60px]">
              {showFeedback && (
                <button
                  className="bg-gradient-to-r from-blue-400 to-blue-600 py-3 px-6 rounded-lg font-medium shadow-lg cursor-pointer"
                  onClick={goToNext}
                >
                  {currentQuestion + 1 < questions.length
                    ? "Continue"
                    : "See Results"}
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4 text-white-800">Quiz Completed 🎉</h2>

            <p className="text-xl mb-4 text-white-800">
  You scored <span className="font-bold">{score}</span> out of {questions.length} 👉{" "}
  {Math.round((score / questions.length) * 100)}%{" "}
  <span className="text-blue-600">📊</span>
</p>

            {score >= 7 ? (
              <p className="text-2xl font-semibold text-white-800 mb-6">
                Now You are Ready for Momentum X Buildlpad Sale 😎🔥
              </p>
            ) : (
              <p className="text-xl font-semibold text-white-800 mb-6">
                Keep learning 🚀📚
              </p>
            )}
            <button
              className="bg-gradient-to-r from-blue-400 to-blue-600 py-3 px-6 rounded-lg font-medium shadow-lg cursor-pointer"
              onClick={restartQuiz}
            >
              Restart Quiz 🔄
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
