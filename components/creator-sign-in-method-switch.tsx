import { Mail, Smartphone } from "lucide-react"

const signInMethods = {
  email: { icon: Mail, label: "Use Email" },
  phone: { icon: Smartphone, label: "Use Mobile Number" },
}

type CreatorSignInMethodSwitchProps = {
  method: keyof typeof signInMethods
  onClick: () => void
}

export function CreatorSignInMethodSwitch({
  method,
  onClick,
}: CreatorSignInMethodSwitchProps) {
  const { icon: Icon, label } = signInMethods[method]

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2 rounded text-base/6 font-semibold text-[#5f5f6b] hover:underline"
    >
      <Icon aria-hidden="true" className="size-3.5 shrink-0 text-[#353241]" />
      {label}
    </button>
  )
}
