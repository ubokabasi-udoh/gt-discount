import christmasFooter from '@/assets/footer.png'

export function Footer() {
  return (
    <footer className="w-full bg-[#0f2c38]">
      <div className="relative w-full overflow-hidden">
        <img
          src={christmasFooter}
          alt="Christmas decorative footer"
          className="block h-full w-full object-cover object-bottom opacity-50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0f2c38] via-[#0f2c38]/40 to-transparent"
        />
      </div>
    </footer>
  )
}
