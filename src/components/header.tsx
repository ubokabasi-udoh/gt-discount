import airvendLogo from '@/assets/airvend-logo.png'
import grandtowersLogo from '@/assets/grandtowers-logo.png'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e1c885]/15 bg-[rgba(10,30,39,0.95)] backdrop-blur-sm">
      <div className="mx-auto flex h-[90px] w-full max-w-7xl items-center justify-between px-8 max-md:h-auto max-md:px-4 max-md:py-3">
        <a href="/" className="flex shrink-0 items-center">
          <img
            src={grandtowersLogo}
            alt="Grand Towers"
            className="h-11 w-auto object-contain max-md:h-7"
          />
        </a>

        <div className="flex w-fit items-center justify-center gap-2 text-xs text-white max-md:hidden">
          <span>Powered by</span>
          <img
            src={airvendLogo}
            alt="Airvend"
            className="h-4.5 w-auto object-contain"
          />
        </div>
      </div>
    </header>
  )
}
