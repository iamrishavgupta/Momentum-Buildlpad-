export default function QuestionCard({
  data,
  onAnswer,
  selected,
  showFeedback,
  current,
  total,
}) {
  return (
    <div className="w-full max-w-xl bg-gray-800 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">
        Question {current + 1} of {total}
      </h2>
      <p className="mb-6">{data.question}</p>

      {data.options.map((option, index) => {
        const isSelected = selected === option;
        const isCorrect = data.answer === option;

        return (
          <button
            key={index}
            onClick={() => onAnswer(option)}
            disabled={showFeedback}
            className={`w-full py-3 px-4 rounded-lg mb-3 shadow-md 
              ${isSelected
                ? isCorrect
                  ? "bg-green-400 text-black "
                  : "bg-red-400 text-black "
                : "bg-blue-400 hover:bg-blue-300 text-gray-900 font-semibold"}
            `}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

