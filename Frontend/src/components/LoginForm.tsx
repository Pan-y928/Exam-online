import { useState } from 'react'
import type { FormEvent } from 'react'

type LoginFormProps = {
  onContinue: (studentName: string) => void
}

function LoginForm({ onContinue }: LoginFormProps) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onContinue(`${firstName.trim()} ${lastName.trim()}`.trim())
  }

  return (
    <form className="grid gap-4.5" autoComplete="off" onSubmit={handleSubmit}>
      <label className="grid gap-2 text-[15px] font-semibold text-[#17324d]">
        <span>First name</span>
        <input
          className="min-h-12 rounded-md border border-[#d7e6f2] bg-white px-3.5 font-[inherit] text-[#17324d] outline-none focus:border-[#2878b8] focus:ring-3 focus:ring-[#2878b8]/10"
          type="text"
          name="firstName"
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
          placeholder="Enter your first name"
          autoComplete="off"
          required
        />
      </label>

      <label className="grid gap-2 text-[15px] font-semibold text-[#17324d]">
        <span>Last name</span>
        <input
          className="min-h-12 rounded-md border border-[#d7e6f2] bg-white px-3.5 font-[inherit] text-[#17324d] outline-none focus:border-[#2878b8] focus:ring-3 focus:ring-[#2878b8]/10"
          type="text"
          name="lastName"
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
          placeholder="Enter your last name"
          autoComplete="off"
          required
        />
      </label>

      <button
        className="mt-1.5 min-h-12 cursor-pointer rounded-md border-0 bg-[#2878b8] font-bold text-white transition hover:brightness-95 active:translate-y-px"
        type="submit"
      >
        Continue
      </button>
    </form>
  )
}

export default LoginForm
