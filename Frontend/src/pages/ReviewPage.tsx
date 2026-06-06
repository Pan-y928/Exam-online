import { useState } from 'react'
import type {
  Paper,
  Question,
  QuestionImage,
  QuestionOption,
  ReadingPassage,
} from '../data/paperTypes'
import type { Answers } from './ExamPage'
import type { SheetSubmissionResult } from '../services/googleSheetSubmission'
import {
  formatClozePassageText,
  formatSentenceInsertionPassageText,
  parseClozeAnswer,
} from '../utils/clozeAnswer'

type SavedAnswers = Record<string, Answers>

type ReviewPageProps = {
  papers: Paper[]
  savedAnswers: SavedAnswers
  sheetSubmissionResults: Record<string, SheetSubmissionResult>
  studentName: string
}

function ReviewImage({ image }: { image: QuestionImage }) {
  return (
    <figure className="my-3 overflow-hidden rounded-md border border-[#d7e6f2] bg-white">
      <img
        className="max-h-80 w-full object-contain"
        src={image.src}
        alt={image.alt}
      />
      {image.caption && (
        <figcaption className="border-t border-[#d7e6f2] bg-[#fbfdff] px-3 py-2 text-sm text-[#526070]">
          {image.caption}
        </figcaption>
      )}
    </figure>
  )
}

function getReadingQuestionPassageIds(question: Question) {
  if (question.type !== 'reading') {
    return []
  }

  return question.passageIds ?? (question.passageId ? [question.passageId] : [])
}

type ReviewQuestionCardProps = {
  answer: string
  question: Question
  questionNumber: number
}

function ReviewQuestionCard({
  answer,
  question,
  questionNumber,
}: ReviewQuestionCardProps) {
  return (
    <article
      className="rounded-md border border-[#d7e6f2] bg-[#fbfdff] p-4"
      key={question.id}
    >
      <p className="mb-3 text-sm font-bold uppercase text-[#2878b8]">
        Question {questionNumber}
      </p>

      <h3 className="mb-3 text-lg leading-7 font-semibold text-[#17324d]">
        {question.prompt}
      </h3>
      {question.image && <ReviewImage image={question.image} />}

      {(question.type === 'reading-cloze' ||
        question.type === 'reading-sentence-insertion' ||
        question.type === 'reading-extract-matching') && (
        <div className="mb-4 rounded-md border border-[#d7e6f2] bg-white p-4">
          <p className="mb-1 text-sm font-bold uppercase text-[#526070]">
            {question.type === 'reading-extract-matching' ? 'Extracts' : 'Passage'}
          </p>
          {question.type === 'reading-extract-matching' ? (
            <div className="grid gap-4">
              {question.extracts.map((extract) => (
                <section
                  className="rounded-md border border-[#d7e6f2] bg-[#fbfdff] p-3"
                  key={extract.id}
                >
                  <h4 className="mb-2 text-lg font-semibold text-[#17324d]">
                    {extract.title}
                  </h4>
                  <p className="whitespace-pre-line text-[15px] leading-7 text-[#24435f]">
                    {extract.text}
                  </p>
                </section>
              ))}
            </div>
          ) : (
            <>
              <h4 className="mb-2 text-lg font-semibold text-[#17324d]">
                {question.passage.title}
              </h4>
              {question.passage.image && (
                <ReviewImage image={question.passage.image} />
              )}
              <p className="whitespace-pre-line text-[15px] leading-7 text-[#24435f]">
                {question.type === 'reading-cloze'
                  ? formatClozePassageText(question.passage.text)
                  : formatSentenceInsertionPassageText(question.passage.text)}
              </p>
            </>
          )}
        </div>
      )}

      <div className="rounded-md border border-[#c9e6fb] bg-white p-3">
        <p className="mb-1 text-sm font-bold uppercase text-[#526070]">
          {question.type === 'writing' ? 'Answer' : 'Options'}
        </p>
        {question.type === 'writing' ? (
          <p
            className={`whitespace-pre-line leading-7 ${
              answer ? 'text-[#24435f]' : 'text-[#b42318]'
            }`}
          >
            {answer || 'Not answered'}
          </p>
        ) : question.type === 'reading-cloze' ||
          question.type === 'reading-sentence-insertion' ||
          question.type === 'reading-extract-matching' ? (
          <div className="grid gap-3">
            {(question.type === 'reading-extract-matching'
              ? question.items
              : question.blanks
            ).map((item) => {
              const selectedAnswers = parseClozeAnswer(answer)
              const selectedOptionId = selectedAnswers[item.id]
              let options: QuestionOption[]

              if (question.type === 'reading-cloze') {
                const clozeBlank = question.blanks.find(
                  (currentBlank) => currentBlank.id === item.id,
                )
                options = clozeBlank?.options ?? []
              } else {
                options = question.options
              }

              return (
                <div
                  className="rounded-md border border-[#d7e6f2] bg-[#fbfdff] p-3"
                  key={item.id}
                >
                  <p className="mb-2 text-sm font-bold uppercase text-[#2878b8]">
                    {item.label}
                  </p>
                  {question.type === 'reading-extract-matching' && (
                    <p className="mb-2 text-sm font-semibold text-[#24435f]">
                      {(item as unknown as { text: string }).text}
                    </p>
                  )}
                  <div className="grid gap-2">
                    {options.map((option) => {
                      const isSelected = selectedOptionId === option.id

                      return (
                        <div
                          className={`rounded-md border px-3 py-2 ${
                            isSelected
                              ? 'border-[#2878b8] bg-[#edf7ff] text-[#17324d]'
                              : 'border-[#d7e6f2] bg-white text-[#526070]'
                          }`}
                          key={option.id}
                        >
                          <div className="flex items-start gap-2">
                            <span className="font-bold">
                              {option.id.toUpperCase()}.
                            </span>
                            <span className="font-semibold">{option.label}</span>
                            {isSelected && (
                              <span className="ml-auto rounded-sm bg-[#2878b8] px-2 py-0.5 text-xs font-bold text-white">
                                Selected
                              </span>
                            )}
                          </div>
                          {option.image && <ReviewImage image={option.image} />}
                        </div>
                      )
                    })}
                    {!selectedOptionId && (
                      <p className="text-sm font-semibold text-[#b42318]">
                        Not answered
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="grid gap-2">
            {question.options.map((option) => {
              const isSelected = answer === option.id

              return (
                <div
                  className={`rounded-md border px-3 py-2 ${
                    isSelected
                      ? 'border-[#2878b8] bg-[#edf7ff] text-[#17324d]'
                      : 'border-[#d7e6f2] bg-[#fbfdff] text-[#526070]'
                  }`}
                  key={option.id}
                >
                  <div className="flex items-start gap-2">
                    <span className="font-bold">
                      {option.id.toUpperCase()}.
                    </span>
                    <span className="font-semibold">{option.label}</span>
                    {isSelected && (
                      <span className="ml-auto rounded-sm bg-[#2878b8] px-2 py-0.5 text-xs font-bold text-white">
                        Selected
                      </span>
                    )}
                  </div>
                  {option.image && <ReviewImage image={option.image} />}
                </div>
              )
            })}

            {!answer && (
              <p className="text-sm font-semibold text-[#b42318]">
                Not answered
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

function ReviewPassage({ passage }: { passage: ReadingPassage }) {
  return (
    <div className="rounded-md border border-[#d7e6f2] bg-white p-4">
      <p className="mb-1 text-sm font-bold uppercase text-[#526070]">
        Passage
      </p>
      <h3 className="mb-2 text-xl font-semibold text-[#17324d]">
        {passage.title}
      </h3>
      {passage.image && <ReviewImage image={passage.image} />}
      <p className="whitespace-pre-line text-[15px] leading-7 text-[#24435f]">
        {passage.text}
      </p>
    </div>
  )
}

function ReviewPage({
  papers,
  savedAnswers,
  sheetSubmissionResults,
  studentName,
}: ReviewPageProps) {
  const [activePaperIndex, setActivePaperIndex] = useState(0)
  const activePaper = papers[activePaperIndex] ?? papers[0]

  return (
    <main className="min-h-svh bg-[#f4f9ff] px-5 py-8 text-[#526070]">
      <section className="mx-auto grid w-full max-w-260 gap-6">
        <header className="rounded-lg border border-[#d7e6f2] bg-white p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] sm:p-8">
          <p className="mb-2 text-sm font-bold uppercase text-[#2878b8]">
            Review
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[clamp(30px,4.4vw,40px)] leading-[1.1] font-semibold text-[#17324d]">
                Submitted answers
              </h1>
              <p className="mt-3 text-lg text-[#24435f]">
                This page is read-only. Answers can no longer be changed.
              </p>
              <div className="mt-4 grid gap-2" role="status">
                {papers.map((paper) => {
                  const result = sheetSubmissionResults[paper.id]

                  return (
                    <p
                      className={`rounded-md border px-3 py-2 text-[15px] font-semibold ${
                        result?.status === 'success'
                          ? 'border-[#b7e4c7] bg-[#effaf2] text-[#166534]'
                          : result?.status === 'error'
                            ? 'border-[#f6b8b8] bg-[#fff1f1] text-[#b42318]'
                            : 'border-[#c9e6fb] bg-[#edf7ff] text-[#24435f]'
                      }`}
                      key={paper.id}
                    >
                      {paper.title}: {result?.message ?? 'Submitting to Google Sheet...'}
                    </p>
                  )
                })}
              </div>
            </div>
            <p className="w-fit rounded-md border border-[#c9e6fb] bg-[#edf7ff] px-3.5 py-2 text-sm font-semibold text-[#24435f]">
              {studentName}
            </p>
          </div>
        </header>

        <nav
          className="flex flex-wrap gap-2 rounded-lg border border-[#d7e6f2] bg-white p-3 shadow-[0_6px_12px_-8px_rgba(0,0,0,0.25)]"
          aria-label="Review paper selector"
        >
          {papers.map((paper, paperIndex) => {
            const isActive = paperIndex === activePaperIndex

            return (
              <button
                className={`min-h-11 cursor-pointer rounded-md border px-4 text-sm font-bold transition ${
                  isActive
                    ? 'border-[#2878b8] bg-[#2878b8] text-white'
                    : 'border-[#d7e6f2] bg-white text-[#17324d] hover:border-[#2878b8]'
                }`}
                key={paper.id}
                type="button"
                onClick={() => setActivePaperIndex(paperIndex)}
                aria-current={isActive ? 'page' : undefined}
              >
                {paper.title}
              </button>
            )
          })}
        </nav>

        {activePaper && (
          <section
            className="rounded-lg border border-[#d7e6f2] bg-white p-5 shadow-[0_6px_12px_-8px_rgba(0,0,0,0.25)] sm:p-6"
            key={activePaper.id}
          >
            <p className="mb-2 text-sm font-bold uppercase text-[#2878b8]">
              Paper {activePaperIndex + 1}
            </p>
            <h2 className="mb-5 text-2xl font-semibold text-[#17324d]">
              {activePaper.title}
            </h2>

            <div className="grid gap-5">
              {activePaper.passages?.map((passage) => {
                const passageQuestions = activePaper.questions.filter(
                  (question) => getReadingQuestionPassageIds(question)[0] === passage.id,
                )
                const displayedPassages =
                  activePaper.passages?.filter((currentPassage) =>
                    passageQuestions.some((question) =>
                      getReadingQuestionPassageIds(question).includes(
                        currentPassage.id,
                      ),
                    ),
                  ) ?? []

                if (passageQuestions.length === 0) {
                  return null
                }

                return (
                  <section
                    className="grid gap-4 rounded-md border border-[#d7e6f2] bg-[#f8fbff] p-4"
                    key={passage.id}
                  >
                    {displayedPassages.map((currentPassage) => (
                      <ReviewPassage
                        key={currentPassage.id}
                        passage={currentPassage}
                      />
                    ))}
                    {passageQuestions.map((question) => (
                      <ReviewQuestionCard
                        answer={savedAnswers[activePaper.id]?.[question.id] ?? ''}
                        key={question.id}
                        question={question}
                        questionNumber={activePaper.questions.indexOf(question) + 1}
                      />
                    ))}
                  </section>
                )
              })}

              {activePaper.questions
                .filter((question) => question.type !== 'reading')
                .map((question) => (
                  <ReviewQuestionCard
                    answer={savedAnswers[activePaper.id]?.[question.id] ?? ''}
                    key={question.id}
                    question={question}
                    questionNumber={activePaper.questions.indexOf(question) + 1}
                  />
                ))}
            </div>
          </section>
        )}
      </section>
    </main>
  )
}

export default ReviewPage
