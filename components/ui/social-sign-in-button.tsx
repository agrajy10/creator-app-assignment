import Image from "next/image"
import type { ComponentProps } from "react"

import { Button } from "@/components/ui/button"
import appleIcon from "@/icons/apple.svg"
import googleIcon from "@/icons/google.svg"
import { cn } from "@/lib/utils"

const providers = {
  apple: { icon: appleIcon, label: "Apple" },
  google: { icon: googleIcon, label: "Google" },
}

type SocialSignInButtonProps = Omit<
  ComponentProps<"button">,
  "children" | "type"
> & {
  provider: keyof typeof providers
}

export function SocialSignInButton({
  provider,
  className,
  ...props
}: SocialSignInButtonProps) {
  const { icon, label } = providers[provider]

  return (
    <Button
      type="button"
      size="auto"
      className={cn(
        "gap-2.5 rounded-[12px] border-[#e2e0e6] bg-[#fafaf8] px-4 py-2 text-base/6 font-semibold text-[#353241] hover:bg-[#f4f4f2]",
        className
      )}
      {...props}
    >
      <Image src={icon} alt="" width={20} height={20} className="shrink-0" />
      Sign in with {label}
    </Button>
  )
}
