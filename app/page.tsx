import { Inter } from "next/font/google"

import { CreatorProfileCompletionDialog } from "@/components/creator-profile-completion-dialog"
import { CreatorSignInDialog } from "@/components/creator-sign-in-dialog"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"] })

export default function Page() {
  return (
    <div className="min-h-[max(1396px,100vh)] min-w-[1440px] bg-[#fafafa] text-[#333]">
      <header className="bg-[#f5f5f5]">
        <div className="mx-auto flex h-[65px] w-[1440px] items-center px-6 text-sm leading-[17px]">
          <div aria-hidden="true" className="h-6 w-[110px] bg-[#bfbfbf]" />

          <nav aria-label="Main navigation" className="ml-[283px]">
            <ul className="flex gap-8 bg-white text-[#737373]">
              <li>
                <a>Nav 1</a>
              </li>
              <li>
                <a>Nav 2</a>
              </li>
              <li>
                <a>Nav 3</a>
              </li>
              <li>
                <a>Nav 4</a>
              </li>
            </ul>
          </nav>

          <CreatorSignInDialog />
        </div>
      </header>

      <main
        className={cn(
          "mx-auto flex w-[1000px] flex-col items-center gap-5 pt-24 text-center",
          inter.className
        )}
      >
        <p className="text-xs leading-[15px] tracking-[0.1em] text-[#8c8c8c] uppercase">
          Placeholder Eyebrow Text
        </p>

        <h1 className="text-[48px] leading-[58px] font-bold">
          Lo-Fi Dummy Headline Goes
          <br />
          Here
        </h1>

        <p className="text-lg leading-[22px] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This
          <br />
          text stands in for real messaging until content is finalized.
        </p>

        <div className="flex gap-3 text-sm leading-[17px]">
          <div className="h-[43px] bg-white">
            <button
              type="button"
              disabled
              className="h-[41px] w-[126px] rounded bg-[#4d4d4d] text-white"
            >
              Get Started
            </button>
          </div>
          <button
            type="button"
            disabled
            className="h-[43px] w-[126px] rounded border border-[#b3b3b3] bg-white text-[#4d4d4d]"
          >
            Learn More
          </button>
        </div>

        <div className="grid h-[460px] w-full place-items-center bg-[#d9d9d9] text-sm leading-[17px] text-[#8c8c8c] uppercase">
          Image Placeholder
        </div>
      </main>

      <CreatorProfileCompletionDialog />
    </div>
  )
}
