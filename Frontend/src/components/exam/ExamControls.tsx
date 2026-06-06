type ExamControlsProps = {
  isCurrentQuestionMarked: boolean
  isFirstQuestion: boolean
  isLastQuestion: boolean
  onGoNext: () => void
  onGoPrevious: () => void
  onToggleMark: () => void
}

function ExamControls({
  isCurrentQuestionMarked,
  isFirstQuestion,
  isLastQuestion,
  onGoNext,
  onGoPrevious,
  onToggleMark,
}: ExamControlsProps) {
  return (
    <div className="fixed right-5 bottom-5 z-10 flex gap-3 rounded-lg border border-[#d7e6f2] bg-white p-3 shadow-[0_16px_30px_-18px_rgba(0,0,0,0.45)]">
      <button
        className={`min-h-11 cursor-pointer rounded-md border px-5 font-bold transition active:translate-y-px ${
          isCurrentQuestionMarked
            ? 'border-[#d97706] bg-[#fff4d6] text-[#92400e] hover:bg-[#ffedb8]'
            : 'border-[#d7e6f2] bg-white text-[#17324d] hover:border-[#d97706]'
        }`}
        type="button"
        onClick={onToggleMark}
      >
        {isCurrentQuestionMarked ? 'Unmark' : 'Mark'}
      </button>

      <button
        className="min-h-11 cursor-pointer rounded-md border border-[#d7e6f2] bg-white px-5 font-bold text-[#17324d] transition hover:border-[#2878b8] disabled:cursor-not-allowed disabled:opacity-45"
        type="button"
        onClick={onGoPrevious}
        disabled={isFirstQuestion}
      >
        Prev
      </button>

      {!isLastQuestion && (
        <button
          className="min-h-11 cursor-pointer rounded-md border-0 bg-[#2878b8] px-5 font-bold text-white transition hover:brightness-95 active:translate-y-px"
          type="button"
          onClick={onGoNext}
        >
          Next
        </button>
      )}

      <button
        className={`min-h-11 cursor-pointer rounded-md border-0 px-5 font-bold text-white transition hover:brightness-95 active:translate-y-px ${
          isLastQuestion ? 'bg-[#2878b8]' : 'hidden'
        }`}
        type="submit"
      >
        Submit paper
      </button>
    </div>
  )
}

export default ExamControls
