import { useEffect, useRef, useState } from 'react'
import { examTitle, papers } from './data/weeklyPaperData'
import LoginPage from './pages/LoginPage'
import ExamPage from './pages/ExamPage'
import type { Answers } from './pages/ExamPage'
import PaperIntroPage from './pages/PaperIntroPage'
import ReviewPage from './pages/ReviewPage'
import {
  buildSheetSubmissionPayload,
  submitToGoogleSheet,
} from './services/googleSheetSubmission'
import { downloadLocalSubmissionBackup } from './services/localSubmissionBackup'
import type {
  PaperSubmission,
  SavedAnswers,
  SheetSubmissionResult,
} from './services/googleSheetSubmission'

type Screen = 'login' | 'intro' | 'paper' | 'review'
type SheetSubmissionResults = Record<string, SheetSubmissionResult>

function clearStartupBrowserStorage() {
  try {
    window.localStorage.clear()
  } catch {
    // Storage can be unavailable in locked-down exam browsers.
  }

  try {
    window.sessionStorage.clear()
  } catch {
    // Storage can be unavailable in locked-down exam browsers.
  }

  if ('caches' in window) {
    window.caches
      .keys()
      .then((cacheNames) =>
        Promise.all(cacheNames.map((cacheName) => window.caches.delete(cacheName))),
      )
      .catch(() => {
        // Cache access can be unavailable in locked-down exam browsers.
      })
  }
}

function App() {
  const [screen, setScreen] = useState<Screen>('login')
  const [studentName, setStudentName] = useState('')
  const [loginTime, setLoginTime] = useState('')
  const [currentPaperIndex, setCurrentPaperIndex] = useState(0)
  const [savedAnswers, setSavedAnswers] = useState<SavedAnswers>({})
  const [paperSubmissions, setPaperSubmissions] = useState<PaperSubmission[]>(
    [],
  )
  const [sheetSubmissionResults, setSheetSubmissionResults] =
    useState<SheetSubmissionResults>({})
  const submittedPaperIdsRef = useRef(new Set<string>())

  const currentPaper = papers[currentPaperIndex]

  useEffect(() => {
    clearStartupBrowserStorage()
  }, [])

  function handleLogin(student: string) {
    setStudentName(student)
    setLoginTime(new Date().toISOString())
    submittedPaperIdsRef.current.clear()
    setSheetSubmissionResults({})
    setScreen('intro')
  }

  function handleFinishPaper(answers: Answers) {
    if (submittedPaperIdsRef.current.has(currentPaper.id)) {
      return
    }

    submittedPaperIdsRef.current.add(currentPaper.id)

    const paperSubmittedAt = new Date().toISOString()
    const nextSavedAnswers = {
      ...savedAnswers,
      [currentPaper.id]: answers,
    }
    const nextPaperSubmissions = [
      ...paperSubmissions.filter(
        (submission) => submission.paperId !== currentPaper.id,
      ),
      {
        paperId: currentPaper.id,
        submittedAt: paperSubmittedAt,
      },
    ]

    setSavedAnswers(nextSavedAnswers)
    setPaperSubmissions(nextPaperSubmissions)

    const payload = buildSheetSubmissionPayload({
      loginTime,
      paperSubmissions: [
        {
          paperId: currentPaper.id,
          submittedAt: paperSubmittedAt,
        },
      ],
      papers: [currentPaper],
      savedAnswers: {
        [currentPaper.id]: answers,
      },
      studentName,
      submittedAt: paperSubmittedAt,
    })

    downloadLocalSubmissionBackup({
      examTitle,
      paper: currentPaper,
      payload,
    })

    submitToGoogleSheet(payload).then((result) => {
      setSheetSubmissionResults((currentResults) => ({
        ...currentResults,
        [currentPaper.id]: result,
      }))
    })

    if (currentPaperIndex >= papers.length - 1) {
      setScreen('review')
      return
    }

    setCurrentPaperIndex((paperIndex) => paperIndex + 1)
    setScreen('intro')
  }

  if (screen === 'login') {
    return <LoginPage examTitle={examTitle} onContinue={handleLogin} />
  }

  if (screen === 'intro') {
    return (
      <PaperIntroPage
        currentPaperIndex={currentPaperIndex}
        paper={currentPaper}
        studentName={studentName}
        totalPapers={papers.length}
        onStart={() => setScreen('paper')}
      />
    )
  }

  if (screen === 'review') {
    return (
      <ReviewPage
        papers={papers}
        savedAnswers={savedAnswers}
        sheetSubmissionResults={sheetSubmissionResults}
        studentName={studentName}
      />
    )
  }

  return (
    <ExamPage
      key={currentPaper.id}
      currentPaperIndex={currentPaperIndex}
      paper={currentPaper}
      studentName={studentName}
      totalPapers={papers.length}
      onSubmit={handleFinishPaper}
    />
  )
}

export default App
