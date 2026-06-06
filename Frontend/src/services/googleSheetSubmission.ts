import type { Paper, Question, QuestionOption } from '../data/paperTypes'
import { parseClozeAnswer } from '../utils/clozeAnswer'
import type { Answers } from '../pages/ExamPage'

export type SavedAnswers = Record<string, Answers>

export type PaperSubmission = {
  paperId: string
  submittedAt: string
}

export type SheetSubmissionPayload = {
  studentName: string
  loginTime: string
  submittedAt: string
  paperSubmissions: PaperSubmission[]
  rows: SheetSubmissionRow[]
}

export type SheetSubmissionRow = {
  studentName: string
  loginTime: string
  submittedAt: string
  paperId: string
  paperTitle: string
  paperSubmittedAt: string
  questionNumber: number | string
  questionId: string
  questionType: Question['type']
  questionPrompt: string
  passageId: string
  answerIds: string
  answerText: string
}

export type SheetSubmissionResult =
  | { status: 'skipped'; message: string }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string }

function getAnswerText(question: Question, answer: string) {
  if (!answer) {
    return ''
  }

  if (question.type === 'writing') {
    return answer
  }

  if (
    question.type === 'reading-cloze' ||
    question.type === 'reading-sentence-insertion' ||
    question.type === 'reading-extract-matching'
  ) {
    const selectedAnswers = parseClozeAnswer(answer)
    const answerItems =
      question.type === 'reading-extract-matching'
        ? question.items
        : question.blanks

    return answerItems
      .map((item) => {
        const answerId = selectedAnswers[item.id]
        let options: QuestionOption[]

        if (question.type === 'reading-cloze') {
          const clozeBlank = question.blanks.find(
            (currentBlank) => currentBlank.id === item.id,
          )
          options = clozeBlank?.options ?? []
        } else {
          options = question.options
        }
        const option = options.find(
          (currentOption) => currentOption.id === answerId,
        )

        return option
          ? `${item.label}: ${option.id.toUpperCase()}. ${option.label}`
          : `${item.label}: not answered`
      })
      .join('; ')
  }

  const option = question.options.find(
    (currentOption) => currentOption.id === answer,
  )

  return option ? `${option.id.toUpperCase()}. ${option.label}` : answer
}

function formatAnswerIds(question: Question, answer: string) {
  if (!answer) {
    return ''
  }

  if (question.type === 'writing') {
    return answer
  }

  return answer.toUpperCase()
}

export function buildSheetSubmissionPayload({
  loginTime,
  paperSubmissions,
  papers,
  savedAnswers,
  studentName,
  submittedAt,
}: {
  loginTime: string
  paperSubmissions: PaperSubmission[]
  papers: Paper[]
  savedAnswers: SavedAnswers
  studentName: string
  submittedAt: string
}): SheetSubmissionPayload {
  const rows: SheetSubmissionRow[] = papers.flatMap((paper) => {
    const paperSubmittedAt =
      paperSubmissions.find((submission) => submission.paperId === paper.id)
        ?.submittedAt ?? ''

    return paper.questions.flatMap((question, questionIndex) => {
      const answer = savedAnswers[paper.id]?.[question.id] ?? ''
      const baseQuestionRow = {
        studentName,
        loginTime,
        submittedAt,
        paperId: paper.id,
        paperTitle: paper.title,
        paperSubmittedAt,
        questionId: question.id,
        questionType: question.type,
        questionPrompt: question.prompt,
        passageId:
          question.type === 'reading'
            ? (question.passageIds ??
                (question.passageId ? [question.passageId] : [])
              ).join(',')
            : question.type === 'reading-cloze' ||
                question.type === 'reading-sentence-insertion'
              ? question.passage.id
              : '',
      }

      if (
        question.type === 'reading-cloze' ||
        question.type === 'reading-sentence-insertion' ||
        question.type === 'reading-extract-matching'
      ) {
        const selectedAnswers = parseClozeAnswer(answer)
        const answerItems =
          question.type === 'reading-extract-matching'
            ? question.items
            : question.blanks

        return answerItems.map((item, itemIndex) => {
          const answerId = selectedAnswers[item.id] ?? ''
          let options: QuestionOption[]

          if (question.type === 'reading-cloze') {
            const clozeBlank = question.blanks.find(
              (currentBlank) => currentBlank.id === item.id,
            )
            options = clozeBlank?.options ?? []
          } else {
            options = question.options
          }
          const option = options.find(
            (currentOption) => currentOption.id === answerId,
          )

          return {
            ...baseQuestionRow,
            questionNumber: `${questionIndex + 1}.${itemIndex + 1}`,
            questionId: `${question.id}-${item.id}`,
            questionPrompt: `${question.prompt} ${item.label}`,
            answerIds: answerId.toUpperCase(),
            answerText: option
              ? `${option.id.toUpperCase()}. ${option.label}`
              : '',
          }
        })
      }

      return {
        ...baseQuestionRow,
        questionNumber: `${questionIndex + 1}`,
        answerIds: formatAnswerIds(question, answer),
        answerText: getAnswerText(question, answer),
      }
    })
  })

  return {
    studentName,
    loginTime,
    submittedAt,
    paperSubmissions,
    rows,
  }
}

export async function submitToGoogleSheet(
  payload: SheetSubmissionPayload,
): Promise<SheetSubmissionResult> {
  const endpoint = import.meta.env.VITE_GOOGLE_SHEET_WEB_APP_URL as
    | string
    | undefined

  if (!endpoint) {
    return {
      status: 'skipped',
      message:
        'Google Sheet endpoint is not configured. Add VITE_GOOGLE_SHEET_WEB_APP_URL to .env.local.',
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    })

    if (response.type !== 'opaque' && !response.ok) {
      return {
        status: 'error',
        message: `Google Sheet submission failed with status ${response.status}.`,
      }
    }

    return {
      status: 'success',
      message: 'Submission sent to Google Sheet.',
    }
  } catch (error) {
    return {
      status: 'error',
      message:
        error instanceof Error
          ? error.message
          : 'Google Sheet submission failed.',
    }
  }
}
