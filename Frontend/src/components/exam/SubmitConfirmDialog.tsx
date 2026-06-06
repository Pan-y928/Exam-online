type SubmitConfirmDialogProps = {
  onCancel: () => void
  onConfirm: () => void
}

function SubmitConfirmDialog({
  onCancel,
  onConfirm,
}: SubmitConfirmDialogProps) {
  return (
    <div
      className="fixed inset-0 z-20 grid place-items-center bg-[#17324d]/35 px-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-confirm-title"
    >
      <div className="w-full max-w-110 rounded-lg border border-[#d7e6f2] bg-white p-6 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.45)]">
        <h2
          id="submit-confirm-title"
          className="mb-3 text-2xl font-semibold text-[#17324d]"
        >
          Submit this paper?
        </h2>
        <p className="mb-6 leading-6 text-[#24435f]">
          Are you sure you want to submit? You cannot change your answers after
          submitting.
        </p>
        <div className="flex justify-end gap-3">
          <button
            className="min-h-11 cursor-pointer rounded-md border border-[#d7e6f2] bg-white px-5 font-bold text-[#17324d] transition hover:border-[#2878b8]"
            type="button"
            onClick={onCancel}
          >
            No
          </button>
          <button
            className="min-h-11 cursor-pointer rounded-md border-0 bg-[#2878b8] px-5 font-bold text-white transition hover:brightness-95 active:translate-y-px"
            type="button"
            onClick={onConfirm}
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  )
}

export default SubmitConfirmDialog
