import { ArrowLeft } from "lucide-react"

type CreatorAccountHeaderProps = {
  email: string
  backLabel: string
  onBack: () => void
  onEditEmail: () => void
}

export function CreatorAccountHeader({
  email,
  backLabel,
  onBack,
  onEditEmail,
}: CreatorAccountHeaderProps) {
  return (
    <>
      <button
        type="button"
        aria-label={backLabel}
        onClick={onBack}
        className="w-fit rounded text-[#5f5f6b]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
      </button>

      <div className="flex items-center justify-between gap-4 rounded-[8px] bg-[#f1f0ec] p-4 text-base/6">
        <span className="min-w-0 break-all">{email}</span>
        <button
          type="button"
          onClick={onEditEmail}
          aria-label="Edit email"
          className="rounded font-semibold text-[#18181b]"
        >
          Edit
        </button>
      </div>
    </>
  )
}
