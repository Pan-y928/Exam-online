import type { ReadingExtractMatchingQuestion } from '../../data/paperTypes'
import { formatClozeAnswer, parseClozeAnswer } from '../../utils/clozeAnswer'

type ReadingExtractMatchingAnswerProps = {
  answer: string
  onAnswerChange: (questionId: string, answer: string) => void
  question: ReadingExtractMatchingQuestion
  textSizeClass: string
}

function ReadingExtractMatchingAnswer({
  answer,
  onAnswerChange,
  question,
  textSizeClass,
}: ReadingExtractMatchingAnswerProps) {
  const selectedAnswers = parseClozeAnswer(answer)

  function handleItemAnswerChange(itemId: string, optionId: string) {
    onAnswerChange(
      question.id,
      formatClozeAnswer({
        ...selectedAnswers,
        [itemId]: optionId,
      }),
    )
  }

  return (
    <div className="overflow-y-auto bg-white p-5 sm:p-6">
      <div className="mb-7">
        <h2 className="mb-3 text-xl leading-7 font-semibold text-[#17324d]">
          {question.prompt}
        </h2>
        <p className="font-semibold text-[#17324d]">Which extract...</p>
      </div>

      <div className="grid gap-5">
        {question.items.map((item) => (
          <label
            className="grid gap-3 rounded-md border border-[#d7e6f2] bg-[#fbfdff] p-4 sm:grid-cols-[1fr_9rem] sm:items-start"
            key={item.id}
          >
            <span className={`text-[#17324d] ${textSizeClass}`}>
              {item.text}
            </span>
            <select
              className="min-h-12 rounded-sm border border-[#c6d8e6] bg-white px-3 font-bold text-[#17324d] outline-none transition focus:border-[#2878b8] focus:ring-3 focus:ring-[#2878b8]/15"
              value={selectedAnswers[item.id] ?? ''}
              onChange={(event) =>
                handleItemAnswerChange(item.id, event.target.value)
              }
              aria-label={`${item.label}: choose extract`}
            >
              <option value="">Choose</option>
              {question.options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.id.toUpperCase()}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </div>
  )
}

export default ReadingExtractMatchingAnswer
