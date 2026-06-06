import type { Paper } from '../data/paperTypes'

type PaperIntroPageProps = {
  currentPaperIndex: number
  paper: Paper
  studentName: string
  totalPapers: number
  onStart: () => void
}

function PaperIntroPage({
  currentPaperIndex,
  paper,
  studentName,
  totalPapers,
  onStart,
}: PaperIntroPageProps) {
  return (
    <main className="min-h-svh bg-[#f4f9ff] px-5 py-8 text-[#526070]">
      <section
        className="mx-auto grid min-h-[calc(100svh-4rem)] w-full max-w-240 place-items-center"
        aria-labelledby="paper-intro-title"
      >
        <div className="w-full rounded-lg border border-[#d7e6f2] bg-white p-6 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] sm:p-9">
          <div className="mb-7 flex flex-col gap-3 border-b border-[#d7e6f2] pb-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="mb-2 text-sm font-bold uppercase text-[#2878b8]">
                Paper {currentPaperIndex + 1} of {totalPapers}
              </p>
              <h1
                id="paper-intro-title"
                className="text-[clamp(30px,4.4vw,40px)] leading-[1.1] font-semibold text-[#17324d]"
              >
                {paper.title}
              </h1>
            </div>

            <p className="rounded-md border border-[#c9e6fb] bg-[#edf7ff] px-3.5 py-2 text-sm font-semibold text-[#24435f]">
              {studentName}
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-5 text-lg leading-7 text-[#24435f]">
                {paper.description}
              </p>

              <dl className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-md border border-[#d7e6f2] bg-[#f8fbff] p-4">
                  <dt className="text-sm font-bold uppercase text-[#526070]">
                    Time allowed
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-[#17324d]">
                    {paper.durationMinutes} min
                  </dd>
                </div>
                <div className="rounded-md border border-[#d7e6f2] bg-[#f8fbff] p-4">
                  <dt className="text-sm font-bold uppercase text-[#526070]">
                    Questions
                  </dt>
                  <dd className="mt-1 text-2xl font-semibold text-[#17324d]">
                    {paper.questions.length}{' '}
                    {paper.questions.length === 1 ? 'question' : 'questions'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="rounded-md border border-[#d7e6f2] bg-[#fbfdff] p-5">
              <h2 className="mb-4 text-lg font-semibold text-[#17324d]">
                Before you start
              </h2>
              <ul className="grid gap-3 text-[15px] leading-6 text-[#24435f]">
                {paper.instructions.map((instruction) => (
                  <li className="flex gap-3" key={instruction}>
                    <span
                      className="mt-2 size-2 shrink-0 rounded-full bg-[#2878b8]"
                      aria-hidden="true"
                    />
                    <span>{instruction}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#d7e6f2] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[15px] text-[#526070]">
              Wait for your teacher's instruction, then click start.
            </p>
            <button
              className="min-h-12 cursor-pointer rounded-md border-0 bg-[#2878b8] px-7 font-bold text-white transition hover:brightness-95 active:translate-y-px"
              type="button"
              onClick={onStart}
            >
              Start paper
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default PaperIntroPage
