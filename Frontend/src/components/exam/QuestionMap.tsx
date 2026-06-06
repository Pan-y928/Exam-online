import type { Question } from '../../data/paperTypes'
import { parseClozeAnswer } from '../../utils/clozeAnswer'

type QuestionMapProps = {
  answers: Record<string, string>
  currentQuestionIndex: number
  markedQuestionIds: string[]
  onGoToQuestion: (questionIndex: number) => void
  questions: Question[]
}

function QuestionMap({
  answers,
  currentQuestionIndex,
  markedQuestionIds,
  onGoToQuestion,
  questions,
}: QuestionMapProps) {
  function isQuestionAnswered(question: Question) {
    const answer = answers[question.id] ?? ''

    if (
      question.type !== 'reading-cloze' &&
      question.type !== 'reading-sentence-insertion' &&
      question.type !== 'reading-extract-matching'
    ) {
      return Boolean(answer.trim())
    }

    const selectedAnswers = parseClozeAnswer(answer)
    const answerItems =
      question.type === 'reading-extract-matching'
        ? question.items
        : question.blanks

    return answerItems.every((item) => Boolean(selectedAnswers[item.id]))
  }

  const answeredCount = questions.filter(isQuestionAnswered).length

  return (
    <div
      id="question-map"
      className="absolute top-full left-1/2 z-20 mt-3 w-[min(calc(100vw-2.5rem),48rem)] -translate-x-1/2 rounded-lg border border-[#d7e6f2] bg-white p-4 shadow-[0_18px_36px_-22px_rgba(0,0,0,0.45)]"
    >
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-[#2878b8]">
            Question map
          </p>
          <p className="text-sm font-semibold text-[#526070]">
            {answeredCount} of {questions.length} answered
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#526070]">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-[#2878b8]" />
            Current
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-[#2d8f5b]" />
            Answered
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm bg-[#f59e0b]" />
            Marked
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-sm border border-[#bfd3e4] bg-white" />
            Not answered
          </span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
        {questions.map((question, questionIndex) => {
          const isCurrentQuestion = questionIndex === currentQuestionIndex
          const isAnswered = isQuestionAnswered(question)
          const isMarked = markedQuestionIds.includes(question.id)

          return (
            <button
              className={`min-h-11 cursor-pointer rounded-md border text-sm font-bold transition hover:border-[#2878b8] ${
                isCurrentQuestion
                  ? 'border-[#2878b8] bg-[#2878b8] text-white'
                  : isMarked
                    ? 'border-[#d97706] bg-[#fff4d6] text-[#92400e]'
                    : isAnswered
                      ? 'border-[#2d8f5b] bg-[#e9f7ef] text-[#1f6842]'
                      : 'border-[#d7e6f2] bg-white text-[#526070]'
              }`}
              key={question.id}
              type="button"
              onClick={() => onGoToQuestion(questionIndex)}
              aria-label={`Go to question ${questionIndex + 1}`}
            >
              {questionIndex + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default QuestionMap
