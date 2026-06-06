export type QuestionImage = {
  src: string
  alt: string
  caption?: string
}

type BaseQuestion = {
  id: string
  prompt: string
  image?: QuestionImage
}

export type QuestionOption = {
  id: string
  label: string
  image?: QuestionImage
}

export type WritingQuestion = BaseQuestion & {
  type: 'writing'
  wordLimit?: string
}

export type MultipleChoiceQuestion = BaseQuestion & {
  type: 'multiple-choice'
  options: QuestionOption[]
}

export type ReadingQuestion = BaseQuestion & {
  type: 'reading'
  passageId?: string
  passageIds?: string[]
  options: QuestionOption[]
}

export type ReadingClozeBlank = {
  id: string
  label: string
  options: QuestionOption[]
}

export type ReadingClozeQuestion = BaseQuestion & {
  type: 'reading-cloze'
  passage: ReadingPassage
  blanks: ReadingClozeBlank[]
}

export type ReadingSentenceInsertionBlank = {
  id: string
  label: string
}

export type ReadingSentenceInsertionQuestion = BaseQuestion & {
  type: 'reading-sentence-insertion'
  passage: ReadingPassage
  blanks: ReadingSentenceInsertionBlank[]
  options: QuestionOption[]
}

export type ReadingExtract = {
  id: string
  title: string
  text: string
}

export type ReadingExtractMatchingItem = {
  id: string
  label: string
  text: string
}

export type ReadingExtractMatchingQuestion = BaseQuestion & {
  type: 'reading-extract-matching'
  theme: string
  extracts: ReadingExtract[]
  items: ReadingExtractMatchingItem[]
  options: QuestionOption[]
}

export type Question =
  | WritingQuestion
  | MultipleChoiceQuestion
  | ReadingQuestion
  | ReadingClozeQuestion
  | ReadingSentenceInsertionQuestion
  | ReadingExtractMatchingQuestion

export type ReadingPassage = {
  id: string
  title: string
  text: string
  image?: QuestionImage
}

export type Paper = {
  id: string
  title: string
  durationMinutes: number
  description: string
  instructions: string[]
  passages?: ReadingPassage[]
  questions: Question[]
}
