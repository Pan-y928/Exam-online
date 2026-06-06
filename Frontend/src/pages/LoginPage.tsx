import LoginForm from '../components/LoginForm'

type LoginPageProps = {
  examTitle: string
  onContinue: (studentName: string) => void
}

function LoginPage({ examTitle, onContinue }: LoginPageProps) {
  return (
    <main className="relative grid min-h-svh place-items-center overflow-x-hidden bg-[#f4f9ff] bg-[linear-gradient(145deg,rgba(219,234,254,0.7),rgba(255,255,255,0))] px-5 py-8 text-[#526070]">
      <img
        src="/site-icon.png"
        alt="STC logo"
        className="absolute top-5 right-5 h-14 w-14 object-contain sm:top-7 sm:right-7 sm:h-16 sm:w-16"
      />
      <section
        className="w-full max-w-180 rounded-lg border border-[#d7e6f2] bg-white p-7 text-left shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1),0_4px_6px_-2px_rgba(0,0,0,0.05)] sm:p-9"
        aria-labelledby="login-title"
      >
        <div className="mb-7">
          <p className="mb-2 text-sm font-bold uppercase text-[#2878b8]">
            Student entry
          </p>
          <h1
            id="login-title"
            className="mb-4 text-[clamp(30px,4.4vw,34px)] leading-[1.12] font-medium text-[#17324d] min-[900px]:whitespace-nowrap"
          >
            {examTitle}
          </h1>
          <p className="rounded-md border border-[#c9e6fb] bg-[#edf7ff] px-3.5 py-3 text-[17px] text-[#24435f] min-[900px]:whitespace-nowrap">
            Please wait for your teacher's instruction before entering your
            details.
          </p>
        </div>

        <LoginForm onContinue={onContinue} />
      </section>
    </main>
  )
}

export default LoginPage
