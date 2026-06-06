import { useState } from 'react'
import type { Question } from '../../data/paperTypes'
import type { ReadingPassage } from '../../data/paperTypes'
import {
  formatClozeAnswer,
  formatSentenceInsertionPassageText,
  parseClozeAnswer,
} from '../../utils/clozeAnswer'
import QuestionImageFigure from './QuestionImageFigure'

type QuestionMaterialProps = {
  answer?: string
  onAnswerChange?: (questionId: string, answer: string) => void
  passage?: ReadingPassage
  passages?: ReadingPassage[]
  question: Question
  questionNumber: number
  textSizeClass: string
  totalQuestions: number
}

function QuestionMaterial({
  answer = '',
  onAnswerChange,
  passage,
  passages = [],
  question,
  questionNumber,
  textSizeClass,
  totalQuestions,
}: QuestionMaterialProps) {
  const [activeExtractId, setActiveExtractId] = useState('a')
  const [activeReadingPassageId, setActiveReadingPassageId] = useState('')
  const isReadingMaterial =
    question.type === 'reading' ||
    question.type === 'reading-cloze' ||
    question.type === 'reading-sentence-insertion' ||
    question.type === 'reading-extract-matching'
  const readingPassages =
    question.type === 'reading'
      ? passages.length > 0
        ? passages
        : passage
          ? [passage]
          : []
      : []
  const activeReadingPassage =
    question.type === 'reading'
      ? (readingPassages.find(
          (currentPassage) => currentPassage.id === activeReadingPassageId,
        ) ?? readingPassages[0])
      : undefined
  const displayedPassage =
    question.type === 'reading-cloze' ||
    question.type === 'reading-sentence-insertion'
      ? question.passage
      : question.type === 'reading'
        ? activeReadingPassage
        : passage
  const passageText =
    question.type === 'reading-cloze'
      ? displayedPassage?.text
      : question.type === 'reading-sentence-insertion'
        ? formatSentenceInsertionPassageText(displayedPassage?.text ?? '')
        : displayedPassage?.text
  const selectedClozeAnswers =
    question.type === 'reading-cloze' ? parseClozeAnswer(answer) : {}
  const activeExtract =
    question.type === 'reading-extract-matching'
      ? (question.extracts.find((extract) => extract.id === activeExtractId) ??
        question.extracts[0])
      : undefined

  function handleClozeAnswerChange(blankId: string, optionId: string) {
    if (question.type !== 'reading-cloze' || !onAnswerChange) {
      return
    }

    onAnswerChange(
      question.id,
      formatClozeAnswer({
        ...selectedClozeAnswers,
        [blankId]: optionId,
      }),
    )
  }

  function renderClozePassageText(text: string) {
    if (question.type !== 'reading-cloze') {
      return text
    }

    return text.split('\n\n').map((paragraph, paragraphIndex) => (
      <p className="mb-5 last:mb-0" key={`${question.id}-${paragraphIndex}`}>
        {paragraph.split(/(\{blank-\d+\})/g).map((part, partIndex) => {
          const blankMatch = part.match(/^\{(blank-\d+)\}$/)

          if (!blankMatch) {
            return part
          }

          const blankId = blankMatch[1]
          const blank = question.blanks.find(
            (currentBlank) => currentBlank.id === blankId,
          )

          if (!blank) {
            return part
          }

          return (
            <select
              aria-label={blank.label}
              className="mx-1 inline-block min-h-9 min-w-36 rounded-sm border border-[#8fb8d8] bg-white px-2 py-1 align-baseline font-semibold text-[#17324d] outline-none transition focus:border-[#2878b8] focus:ring-3 focus:ring-[#2878b8]/15"
              key={`${blank.id}-${partIndex}`}
              value={selectedClozeAnswers[blank.id] ?? ''}
              onChange={(event) =>
                handleClozeAnswerChange(blank.id, event.target.value)
              }
            >
              <option value="">{blank.label}</option>
              {blank.options.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.id.toUpperCase()}. {option.label}
                </option>
              ))}
            </select>
          )
        })}
      </p>
    ))
  }

  return (
    <div
      className={`overflow-y-auto border-b border-[#d7e6f2] bg-[#fbfdff] p-5 sm:p-6 ${
        question.type === 'reading-cloze' ? '' : 'lg:border-r lg:border-b-0'
      }`}
    >
      <p className="mb-2 text-sm font-bold uppercase text-[#2878b8]">
        Question {questionNumber} of {totalQuestions}
      </p>

      {isReadingMaterial ? (
        <>
          <h2
            id={`${question.id}-title`}
            className="mb-5 text-2xl leading-8 font-semibold text-[#17324d]"
          >
            {question.type === 'reading-extract-matching'
              ? 'Extracts A-D'
              : (displayedPassage?.title ?? 'Reading passage')}
          </h2>
          {question.type === 'reading' && readingPassages.length > 1 && (
            <div
              className="mb-6 flex border-b border-[#bfd3e4]"
              role="tablist"
              aria-label="Reading passages"
            >
              {readingPassages.map((readingPassage, passageIndex) => {
                const isActive = readingPassage.id === displayedPassage?.id

                return (
                  <button
                    className={`min-h-12 cursor-pointer border border-b-0 px-5 text-base font-bold transition ${
                      isActive
                        ? 'border-[#bfd3e4] bg-white text-[#17324d]'
                        : 'border-transparent bg-[#dce6ef] text-[#17324d] hover:bg-[#cbd9e5]'
                    }`}
                    key={readingPassage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveReadingPassageId(readingPassage.id)}
                  >
                    Extract {String.fromCharCode(65 + passageIndex)}
                  </button>
                )
              })}
            </div>
          )}
          {displayedPassage?.image && (
            <QuestionImageFigure image={displayedPassage.image} />
          )}
          {question.type === 'reading-extract-matching' ? (
            <div className="grid gap-6">
              <div
                className="flex border-b border-[#bfd3e4]"
                role="tablist"
                aria-label="Reading extracts"
              >
                {question.extracts.map((extract) => {
                  const isActive = extract.id === activeExtract?.id

                  return (
                    <button
                      className={`min-h-14 cursor-pointer border border-b-0 px-5 text-lg font-bold transition ${
                        isActive
                          ? 'border-[#bfd3e4] bg-white text-[#17324d]'
                          : 'border-transparent bg-[#dce6ef] text-[#17324d] hover:bg-[#cbd9e5]'
                      }`}
                      key={extract.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveExtractId(extract.id)}
                    >
                      {extract.title}
                    </button>
                  )
                })}
              </div>
              <div>
                <p className="mb-8 font-semibold text-[#17324d]">
                  Using the tabs above (Extracts A-D), read the four extracts on
                  the theme of {question.theme}. Then answer the questions
                  opposite.
                </p>
                <h3 className="mb-6 text-xl font-bold text-[#17324d]">
                  {activeExtract?.title}
                </h3>
                <p className={`whitespace-pre-line text-[#17324d] ${textSizeClass}`}>
                  {activeExtract?.text}
                </p>
              </div>
            </div>
          ) : displayedPassage ? (
            question.type === 'reading-cloze' ? (
              <>
                <p className="mb-5 text-sm font-semibold text-[#526070]">
                  {question.prompt}
                </p>
                <div className={`w-full text-[#24435f] ${textSizeClass}`}>
                  {renderClozePassageText(passageText ?? '')}
                </div>
              </>
            ) : (
              <p
                className={`whitespace-pre-line text-[#24435f] ${textSizeClass}`}
              >
                {passageText}
              </p>
            )
          ) : (
            <p className="rounded-md border border-[#f6b8b8] bg-[#fff1f1] px-3 py-2 text-[#b42318]">
              Passage not found.
            </p>
          )}
        </>
      ) : (
        <>
          <h2
            id={`${question.id}-title`}
            className={`mb-5 font-semibold text-[#17324d] ${textSizeClass}`}
          >
            {question.prompt}
          </h2>
          {question.image && <QuestionImageFigure image={question.image} />}
          <p className="text-[15px] leading-6 text-[#526070]">
            Use the answer area on the right. You can move between questions
            using the buttons in the bottom-right corner.
          </p>
        </>
      )}
    </div>
  )
}

export default QuestionMaterial
