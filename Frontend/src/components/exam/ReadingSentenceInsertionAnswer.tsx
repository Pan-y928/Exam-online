import type { DragEvent } from 'react'
import { useRef } from 'react'
import type { ReadingSentenceInsertionQuestion } from '../../data/paperTypes'
import { formatClozeAnswer, parseClozeAnswer } from '../../utils/clozeAnswer'

type ReadingSentenceInsertionAnswerProps = {
  answer: string
  onAnswerChange: (questionId: string, answer: string) => void
  question: ReadingSentenceInsertionQuestion
  textSizeClass: string
}

function ReadingSentenceInsertionAnswer({
  answer,
  onAnswerChange,
  question,
  textSizeClass,
}: ReadingSentenceInsertionAnswerProps) {
  const answerPanelRef = useRef<HTMLDivElement>(null)
  const selectedAnswers = parseClozeAnswer(answer)
  const availableOptions = question.options.filter(
    (option) => !findBlankIdForOption(option.id),
  )

  function assignOptionToBlank(blankId: string, optionId: string) {
    const nextAnswers: Record<string, string> = Object.fromEntries(
      Object.entries(selectedAnswers).filter(
        ([currentBlankId, currentOptionId]) =>
          currentBlankId !== blankId && currentOptionId !== optionId,
      ),
    ) as Record<string, string>

    onAnswerChange(
      question.id,
      formatClozeAnswer({
        ...nextAnswers,
        [blankId]: optionId,
      }),
    )
  }

  function removeOptionFromBlank(blankId: string) {
    const nextAnswers: Record<string, string> = Object.fromEntries(
      Object.entries(selectedAnswers).filter(
        ([currentBlankId]) => currentBlankId !== blankId,
      ),
    ) as Record<string, string>

    onAnswerChange(question.id, formatClozeAnswer(nextAnswers))
  }

  function findBlankIdForOption(optionId: string) {
    return Object.entries(selectedAnswers).find(
      ([, currentOptionId]) => currentOptionId === optionId,
    )?.[0]
  }

  function handleDragStart(event: DragEvent<HTMLElement>, optionId: string) {
    event.dataTransfer.setData('text/plain', optionId)
    event.dataTransfer.effectAllowed = 'move'
  }

  function handlePanelDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()

    const panel = answerPanelRef.current

    if (!panel) {
      return
    }

    const panelRect = panel.getBoundingClientRect()
    const scrollZoneSize = 96
    const maxScrollStep = 22
    const distanceFromTop = event.clientY - panelRect.top
    const distanceFromBottom = panelRect.bottom - event.clientY

    if (distanceFromTop < scrollZoneSize) {
      const scrollRatio = (scrollZoneSize - distanceFromTop) / scrollZoneSize
      panel.scrollTop -= Math.ceil(scrollRatio * maxScrollStep)
    }

    if (distanceFromBottom < scrollZoneSize) {
      const scrollRatio = (scrollZoneSize - distanceFromBottom) / scrollZoneSize
      panel.scrollTop += Math.ceil(scrollRatio * maxScrollStep)
    }
  }

  function handleBlankDrop(event: DragEvent<HTMLElement>, blankId: string) {
    event.preventDefault()
    const optionId = event.dataTransfer.getData('text/plain')

    if (optionId) {
      assignOptionToBlank(blankId, optionId)
    }
  }

  function handleSentenceBankDrop(event: DragEvent<HTMLElement>) {
    event.preventDefault()
    const optionId = event.dataTransfer.getData('text/plain')
    const sourceBlankId = optionId ? findBlankIdForOption(optionId) : undefined

    if (sourceBlankId) {
      removeOptionFromBlank(sourceBlankId)
    }
  }

  return (
    <div
      className="overflow-y-auto p-5 sm:p-6"
      ref={answerPanelRef}
      onDragOver={handlePanelDragOver}
    >
      <div className="grid gap-5">
        <h2
          className={`font-semibold text-[#17324d] ${textSizeClass}`}
          id={`${question.id}-answer-title`}
        >
          {question.prompt}
        </h2>

        <section
          aria-labelledby={`${question.id}-sentence-bank-title`}
          className="rounded-md border border-[#d7e6f2] bg-[#fbfdff] p-4"
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleSentenceBankDrop}
        >
          <h3
            className="mb-3 text-sm font-bold uppercase text-[#2878b8]"
            id={`${question.id}-sentence-bank-title`}
          >
            Sentence bank
          </h3>
          <div className="grid gap-2">
            {availableOptions.map((option) => (
              <button
                className="cursor-grab rounded-md border border-[#d7e6f2] bg-white px-4 py-3 text-left text-[#17324d] transition hover:border-[#2878b8] active:cursor-grabbing"
                draggable
                key={option.id}
                type="button"
                onDragStart={(event) => handleDragStart(event, option.id)}
              >
                <span className="mb-1 block text-xs font-bold uppercase text-[#2878b8]">
                  {option.id.toUpperCase()}
                </span>
                <span className={textSizeClass}>{option.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section
          aria-labelledby={`${question.id}-drop-zone-title`}
          className="grid gap-3"
        >
          <h3
            className="text-sm font-bold uppercase text-[#2878b8]"
            id={`${question.id}-drop-zone-title`}
          >
            Answer boxes
          </h3>

          {question.blanks.map((blank) => {
            const selectedOptionId = selectedAnswers[blank.id]
            const selectedOption = question.options.find(
              (option) => option.id === selectedOptionId,
            )

            return (
              <div
                className={`grid min-h-28 gap-3 rounded-md border border-dashed p-4 ${
                  selectedOption
                    ? 'border-[#2878b8] bg-[#edf7ff]'
                    : 'border-[#b9cfe1] bg-white'
                }`}
                key={blank.id}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleBlankDrop(event, blank.id)}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-bold uppercase text-[#2878b8]">
                    {blank.label}
                  </p>
                  {selectedOption && (
                    <button
                      className="min-h-9 rounded-md border border-[#c9e6fb] bg-white px-3 text-sm font-bold text-[#17324d] transition hover:border-[#2878b8]"
                      type="button"
                      onClick={() => removeOptionFromBlank(blank.id)}
                    >
                      Clear
                    </button>
                  )}
                </div>

                {selectedOption ? (
                  <div
                    className="cursor-grab rounded-md border border-[#8fb8d8] bg-white px-4 py-3 text-[#17324d] shadow-sm active:cursor-grabbing"
                    draggable
                    onDragStart={(event) =>
                      handleDragStart(event, selectedOption.id)
                    }
                  >
                    <span className="mb-1 block text-xs font-bold uppercase text-[#2878b8]">
                      {selectedOption.id.toUpperCase()}
                    </span>
                    <span className={textSizeClass}>
                      {selectedOption.label}
                    </span>
                  </div>
                ) : (
                  <p className="flex min-h-14 items-center rounded-md border border-[#d7e6f2] bg-[#fbfdff] px-4 py-3 text-sm font-semibold text-[#6f7e8c]">
                    Drop a sentence here
                  </p>
                )}
              </div>
            )
          })}
        </section>
      </div>
    </div>
  )
}

export default ReadingSentenceInsertionAnswer
