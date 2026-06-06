import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import ExamControls from '../components/exam/ExamControls'
import ExamTextSizeControls from '../components/exam/ExamTextSizeControls'
import type { ExamTextSize } from '../components/exam/ExamTextSizeControls'
import QuestionAnswer from '../components/exam/QuestionAnswer'
import QuestionMap from '../components/exam/QuestionMap'
import QuestionMaterial from '../components/exam/QuestionMaterial'
import SubmitConfirmDialog from '../components/exam/SubmitConfirmDialog'
import type { Paper, ReadingPassage } from '../data/paperTypes'

type ExamPageProps = {
  currentPaperIndex: number
  paper: Paper
  studentName: string
  totalPapers: number
  onSubmit: (answers: Answers) => void
}

export type Answers = Record<string, string>

const examTextSizeClasses: Record<ExamTextSize, string> = {
  small: 'text-[15px] leading-6',
  medium: 'text-base leading-7',
  large: 'text-lg leading-8',
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function getReadingQuestionPassageIds(question: Paper['questions'][number]) {
  if (question.type !== 'reading') {
    return []
  }

  return question.passageIds ?? (question.passageId ? [question.passageId] : [])
}

function ExamPage({
  currentPaperIndex,
  paper,
  studentName,
  totalPapers,
  onSubmit,
}: ExamPageProps) {
  const [answers, setAnswers] = useState<Answers>({})
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [isQuestionMapOpen, setIsQuestionMapOpen] = useState(false)
  const [markedQuestionIds, setMarkedQuestionIds] = useState<string[]>([])
  const [textSize, setTextSize] = useState<ExamTextSize>('medium')
  const [secondsLeft, setSecondsLeft] = useState(paper.durationMinutes * 60)
  const hasSubmitted = useRef(false)
  const currentQuestion = paper.questions[currentQuestionIndex]
  const currentPassages =
    currentQuestion.type === 'reading'
      ? getReadingQuestionPassageIds(currentQuestion)
          .map((passageId) =>
            paper.passages?.find((passage) => passage.id === passageId),
          )
          .filter(
            (passage): passage is ReadingPassage => Boolean(passage),
          )
      : []
  const currentPassage = currentPassages[0]

  const submitPaper = useCallback(() => {
    if (hasSubmitted.current) {
      return
    }

    hasSubmitted.current = true
    onSubmit(answers)
  }, [answers, onSubmit])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsConfirmOpen(true)
  }

  useEffect(() => {
    if (secondsLeft <= 0) {
      submitPaper()
      return
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft((currentSeconds) => currentSeconds - 1)
    }, 1000)

    return () => window.clearTimeout(timerId)
  }, [secondsLeft, submitPaper])

  const isTimeLow = secondsLeft <= 60
  const isFirstQuestion = currentQuestionIndex === 0
  const isLastQuestion = currentQuestionIndex === paper.questions.length - 1
  const isCurrentQuestionMarked = markedQuestionIds.includes(currentQuestion.id)
  const isInlineClozeQuestion = currentQuestion.type === 'reading-cloze'
  const textSizeClass = examTextSizeClasses[textSize]

  function goToPreviousQuestion() {
    setCurrentQuestionIndex((questionIndex) => Math.max(0, questionIndex - 1))
  }

  function goToNextQuestion() {
    setCurrentQuestionIndex((questionIndex) =>
      Math.min(paper.questions.length - 1, questionIndex + 1),
    )
  }

  function handleAnswerChange(questionId: string, answer: string) {
    setAnswers((currentAnswers) => ({
      ...currentAnswers,
      [questionId]: answer,
    }))
  }

  function goToQuestion(questionIndex: number) {
    setCurrentQuestionIndex(questionIndex)
    setIsQuestionMapOpen(false)
  }

  function toggleCurrentQuestionMark() {
    setMarkedQuestionIds((currentMarkedQuestionIds) =>
      currentMarkedQuestionIds.includes(currentQuestion.id)
        ? currentMarkedQuestionIds.filter(
            (questionId) => questionId !== currentQuestion.id,
          )
        : [...currentMarkedQuestionIds, currentQuestion.id],
    )
  }

  return (
    <main className="min-h-svh bg-[#f4f9ff] pb-28 text-[#526070]">
      <header className="sticky top-0 z-10 border-b border-[#d7e6f2] bg-white/95 px-5 py-3 shadow-sm backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase text-[#2878b8]">
              Paper {currentPaperIndex + 1} of {totalPapers}
            </p>
            <h1 className="text-xl font-semibold text-[#17324d]">
              {paper.title}
            </h1>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <button
              className="min-h-11 cursor-pointer rounded-md border border-[#c9e6fb] bg-white px-4 text-sm font-bold text-[#17324d] transition hover:border-[#2878b8]"
              type="button"
              onClick={() =>
                setIsQuestionMapOpen((currentIsOpen) => !currentIsOpen)
              }
              aria-expanded={isQuestionMapOpen}
              aria-controls="question-map"
            >
              Question map
            </button>

            <p className="w-fit rounded-md border border-[#c9e6fb] bg-[#edf7ff] px-3.5 py-2 text-sm font-semibold text-[#24435f]">
              {studentName}
            </p>

            <div
              className={`w-fit rounded-md border px-4 py-2 font-mono text-2xl font-bold ${
                isTimeLow
                  ? 'border-[#f6b8b8] bg-[#fff1f1] text-[#b42318]'
                  : 'border-[#c9e6fb] bg-[#edf7ff] text-[#17324d]'
              }`}
              aria-live="polite"
            >
              {formatTime(secondsLeft)}
            </div>
          </div>
        </div>

        {isQuestionMapOpen && (
          <QuestionMap
            answers={answers}
            currentQuestionIndex={currentQuestionIndex}
            markedQuestionIds={markedQuestionIds}
            onGoToQuestion={goToQuestion}
            questions={paper.questions}
          />
        )}
      </header>

      <form
        className="mx-auto grid w-full max-w-7xl gap-5 px-5 py-6 sm:py-8"
        onSubmit={handleSubmit}
      >
        <section
          className={`grid h-[calc(100svh-11rem)] min-h-140 overflow-hidden rounded-lg border border-[#d7e6f2] bg-white shadow-[0_6px_12px_-8px_rgba(0,0,0,0.25)] ${
            isInlineClozeQuestion ? '' : 'lg:grid-cols-[1fr_1.2fr]'
          }`}
          aria-labelledby={`${currentQuestion.id}-title`}
        >
          <QuestionMaterial
            answer={answers[currentQuestion.id] ?? ''}
            onAnswerChange={handleAnswerChange}
            passage={currentPassage}
            passages={currentPassages}
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            textSizeClass={textSizeClass}
            totalQuestions={paper.questions.length}
          />

          {!isInlineClozeQuestion && (
            <QuestionAnswer
              answer={answers[currentQuestion.id] ?? ''}
              onAnswerChange={handleAnswerChange}
              question={currentQuestion}
              textSizeClass={textSizeClass}
            />
          )}
        </section>

        <ExamTextSizeControls
          onTextSizeChange={setTextSize}
          textSize={textSize}
        />

        <ExamControls
          isCurrentQuestionMarked={isCurrentQuestionMarked}
          isFirstQuestion={isFirstQuestion}
          isLastQuestion={isLastQuestion}
          onGoNext={goToNextQuestion}
          onGoPrevious={goToPreviousQuestion}
          onToggleMark={toggleCurrentQuestionMark}
        />

        {isConfirmOpen && (
          <SubmitConfirmDialog
            onCancel={() => setIsConfirmOpen(false)}
            onConfirm={submitPaper}
          />
        )}
      </form>
    </main>
  )
}

export default ExamPage
