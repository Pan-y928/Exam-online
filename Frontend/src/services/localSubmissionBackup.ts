import type { Paper } from '../data/paperTypes'
import type { SheetSubmissionPayload } from './googleSheetSubmission'

function sanitizeFileNamePart(value: string) {
  return value
    .split('')
    .map((character) =>
      character.charCodeAt(0) < 32 || /[<>:"/\\|?*]/.test(character)
        ? '-'
        : character,
    )
    .join('')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/-+/g, '-')
    .slice(0, 80)
}

export function downloadLocalSubmissionBackup({
  examTitle,
  paper,
  payload,
}: {
  examTitle: string
  paper: Paper
  payload: SheetSubmissionPayload
}) {
  const fileNameParts = [
    payload.studentName,
    examTitle,
    paper.title,
  ].map((part) => sanitizeFileNamePart(part) || 'unknown')

  const backup = {
    studentName: payload.studentName,
    paperTitle: examTitle,
    paperSubject: paper.title,
    submittedAt: payload.submittedAt,
    answers: payload.rows.map((row) => ({
      questionNumber: row.questionNumber,
      questionId: row.questionId,
      answer: row.answerIds,
      answerText: row.answerText,
    })),
  }
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: 'application/json;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')

  link.href = url
  link.download = `${fileNameParts.join('-')}.json`
  link.style.display = 'none'
  document.body.append(link)
  link.click()
  link.remove()

  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
