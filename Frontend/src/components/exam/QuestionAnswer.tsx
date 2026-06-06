import type { Question } from '../../data/paperTypes'
import QuestionImageFigure from './QuestionImageFigure'
import ReadingClozeAnswer from './ReadingClozeAnswer'
import ReadingExtractMatchingAnswer from './ReadingExtractMatchingAnswer'
import ReadingSentenceInsertionAnswer from './ReadingSentenceInsertionAnswer'

type QuestionAnswerProps = {
  answer: string
  onAnswerChange: (questionId: string, answer: string) => void
  question: Question
  textSizeClass: string
}

function QuestionAnswer({
  answer,
  onAnswerChange,
  question,
  textSizeClass,
}: QuestionAnswerProps) {
  function toggleSingleSelectAnswer(optionId: string) {
    onAnswerChange(question.id, answer === optionId ? '' : optionId)
  }

  if (question.type === 'writing') {
    return (
      <div className="overflow-y-auto p-5 sm:p-6">
        <label className="grid gap-2">
          {question.wordLimit && (
            <span className="text-sm font-semibold text-[#526070]">
              {question.wordLimit}
            </span>
          )}
          <textarea
            className={`min-h-[calc(100svh-18rem)] resize-y rounded-md border border-[#d7e6f2] bg-white px-3.5 py-3 font-[inherit] text-[#17324d] outline-none focus:border-[#2878b8] focus:ring-3 focus:ring-[#2878b8]/10 ${textSizeClass}`}
            name={question.id}
            value={answer}
            onChange={(event) => onAnswerChange(question.id, event.target.value)}
            placeholder="Write your response here"
          />
        </label>
      </div>
    )
  }

  if (question.type === 'reading-cloze') {
    return (
      <ReadingClozeAnswer
        answer={answer}
        onAnswerChange={onAnswerChange}
        question={question}
        textSizeClass={textSizeClass}
      />
    )
  }

  if (question.type === 'reading-sentence-insertion') {
    return (
      <ReadingSentenceInsertionAnswer
        answer={answer}
        onAnswerChange={onAnswerChange}
        question={question}
        textSizeClass={textSizeClass}
      />
    )
  }

  if (question.type === 'reading-extract-matching') {
    return (
      <ReadingExtractMatchingAnswer
        answer={answer}
        onAnswerChange={onAnswerChange}
        question={question}
        textSizeClass={textSizeClass}
      />
    )
  }

  return (
    <div className="overflow-y-auto p-5 sm:p-6">
      <fieldset className="grid gap-3">
        <legend className="sr-only">{question.prompt}</legend>
        <h2 className={`mb-2 font-semibold text-[#17324d] ${textSizeClass}`}>
          {question.prompt}
        </h2>
        {question.type === 'reading' && question.image && (
          <QuestionImageFigure image={question.image} />
        )}
        {question.options.map((option) => (
          <label
            className="grid min-h-12 cursor-pointer grid-cols-[auto_1fr] items-center gap-3 rounded-md border border-[#d7e6f2] bg-[#fbfdff] px-4 py-3 text-[#17324d] transition hover:border-[#2878b8] has-checked:border-[#2878b8] has-checked:bg-[#edf7ff]"
            key={option.id}
          >
            <input
              className="size-4 accent-[#2878b8]"
              type="radio"
              name={question.id}
              value={option.id}
              checked={answer === option.id}
              onChange={() => toggleSingleSelectAnswer(option.id)}
              onClick={() => {
                if (answer === option.id) {
                  onAnswerChange(question.id, '')
                }
              }}
            />
            <span className={`font-semibold ${textSizeClass}`}>
              {option.id.toUpperCase()}. {option.label}
            </span>
            {option.image && (
              <div className="col-start-2">
                <QuestionImageFigure image={option.image} />
              </div>
            )}
          </label>
        ))}
      </fieldset>
    </div>
  )
}

export default QuestionAnswer
