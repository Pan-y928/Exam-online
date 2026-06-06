export type ExamTextSize = 'small' | 'medium' | 'large'

type ExamTextSizeControlsProps = {
  textSize: ExamTextSize
  onTextSizeChange: (textSize: ExamTextSize) => void
}

const textSizeOptions: Array<{ label: string; value: ExamTextSize }> = [
  { label: 'Small', value: 'small' },
  { label: 'Medium', value: 'medium' },
  { label: 'Large', value: 'large' },
]

function ExamTextSizeControls({
  textSize,
  onTextSizeChange,
}: ExamTextSizeControlsProps) {
  return (
    <div className="fixed bottom-5 left-5 z-10 rounded-lg border border-[#d7e6f2] bg-white p-3 shadow-[0_16px_30px_-18px_rgba(0,0,0,0.45)]">
      <p className="mb-2 text-xs font-bold uppercase text-[#526070]">
        Text size
      </p>
      <div className="flex gap-1">
        {textSizeOptions.map((option) => {
          const isActive = option.value === textSize

          return (
            <button
              className={`min-h-9 cursor-pointer rounded-md border px-3 text-sm font-bold transition ${
                isActive
                  ? 'border-[#2878b8] bg-[#2878b8] text-white'
                  : 'border-[#d7e6f2] bg-white text-[#17324d] hover:border-[#2878b8]'
              }`}
              key={option.value}
              type="button"
              onClick={() => onTextSizeChange(option.value)}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ExamTextSizeControls
