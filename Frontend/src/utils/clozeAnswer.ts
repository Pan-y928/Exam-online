export function parseClozeAnswer(answer: string) {
  return Object.fromEntries(
    answer
      .split(',')
      .map((entry) => entry.split(':'))
      .filter(([blankId, optionId]) => blankId && optionId),
  )
}

export function formatClozeAnswer(answers: Record<string, string>) {
  return Object.entries(answers)
    .filter(([, optionId]) => optionId)
    .map(([blankId, optionId]) => `${blankId}:${optionId}`)
    .join(',')
}

export function formatClozePassageText(text: string) {
  return text.replace(/\{blank-(\d+)\}/g, '_____$1_____')
}

export function formatSentenceInsertionPassageText(text: string) {
  return text.replace(/\{sentence-(\d+)\}/g, '_____$1_____')
}
