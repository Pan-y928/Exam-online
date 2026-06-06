import type { ReadingClozeQuestion } from '../../data/paperTypes'
import { formatClozeAnswer, parseClozeAnswer } from '../../utils/clozeAnswer'

type ReadingClozeAnswerProps = {
  answer: string
  onAnswerChange: (questionId: string, answer: string) => void
  question: ReadingClozeQuestion
  textSizeClass: string
}

function ReadingClozeAnswer({
  answer,
  onAnswerChange,
  question,
  textSizeClass,
}: ReadingClozeAnswerProps) {
  const selectedAnswers = parseClozeAnswer(answer)

  function handleBlankAnswerChange(blankId: string, optionId: string) {
    const nextOptionId = selectedAnswers[blankId] === optionId ? '' : optionId

    onAnswerChange(
      question.id,
      formatClozeAnswer({
        ...selectedAnswers,
        [blankId]: nextOptionId,
      }),
    )
  }

  return (
    <div className="overflow-y-auto p-5 sm:p-6">
      <fieldset className="grid gap-5">
        <legend className="sr-only">{question.prompt}</legend>
        <h2 className={`font-semibold text-[#17324d] ${textSizeClass}`}>
          {question.prompt}
        </h2>

        {question.blanks.map((blank) => (
          <div
            className="rounded-md border border-[#d7e6f2] bg-[#fbfdff] p-4"
            key={blank.id}
          >
            <p className="mb-3 text-sm font-bold uppercase text-[#2878b8]">
              {blank.label}
            </p>
            <div className="grid gap-2">
              {blank.options.map((option) => (
                <label
                  className="grid min-h-12 cursor-pointer grid-cols-[auto_1fr] items-center gap-3 rounded-md border border-[#d7e6f2] bg-white px-4 py-3 text-[#17324d] transition hover:border-[#2878b8] has-checked:border-[#2878b8] has-checked:bg-[#edf7ff]"
                  key={option.id}
                >
                  <input
                    className="size-4 accent-[#2878b8]"
                    type="radio"
                    name={`${question.id}-${blank.id}`}
                    value={option.id}
                    checked={selectedAnswers[blank.id] === option.id}
                    onChange={(event) =>
                      handleBlankAnswerChange(blank.id, event.target.value)
                    }
                    onClick={() => {
                      if (selectedAnswers[blank.id] === option.id) {
                        handleBlankAnswerChange(blank.id, option.id)
                      }
                    }}
                  />
                  <span className={`font-semibold ${textSizeClass}`}>
                    {option.id.toUpperCase()}. {option.label}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </fieldset>
    </div>
  )
}

export default ReadingClozeAnswer
