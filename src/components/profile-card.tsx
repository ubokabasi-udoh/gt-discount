import type { ProfileCardState } from '@/api/verify'

export interface ProfileCardProps {
  state: ProfileCardState
}

function formatCode(code: string): string {
  return code.match(/.{1,4}/g)?.join('-') ?? code
}

function formatUnixTimestamp(timestamp?: number): string {
  if (!timestamp) return '—'
  return new Date(timestamp * 1000).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function formatAmount(amount: number, currency: string): string {
  try {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: currency || 'NGN',
    }).format(amount)
  } catch {
    return `${currency} ${amount.toLocaleString()}`
  }
}

export function ProfileCard({ state }: ProfileCardProps) {
  if (state.status === 'not_found') {
    return (
      <section
        aria-label="Discount code not found"
        className="w-full max-w-4xl rounded-2xl border border-rose-400/30 bg-[rgba(10,30,39,0.55)] p-8 shadow-lg max-md:p-5"
      >
        <div className="flex flex-row items-center gap-6 max-md:flex-col max-md:gap-4 max-md:text-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-rose-400/35 bg-rose-500/10 text-rose-300 max-md:h-16 max-md:w-16">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-10 w-10 max-md:h-8 max-md:w-8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <div className="inline-flex items-center rounded-full border border-rose-400/30 bg-rose-500/10 px-3 py-0.5 text-xs font-medium text-rose-300 max-md:text-[11px]">
              Not Found
            </div>
            <h2 className="mt-2 text-lg font-semibold text-[#e1c885] max-md:text-base">
              Discount Code Not Found
            </h2>
          </div>
        </div>
      </section>
    )
  }

  if (state.status === 'already_used') {
    return (
      <section
        aria-label="Discount code already used"
        className="w-full max-w-4xl rounded-2xl border border-amber-400/30 bg-[rgba(10,30,39,0.55)] p-8 shadow-lg max-md:p-5"
      >
        <div className="flex flex-row items-center gap-6 max-md:flex-col max-md:gap-4 max-md:text-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/10 text-amber-300 max-md:h-16 max-md:w-16">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-10 w-10 max-md:h-8 max-md:w-8"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <div className="inline-flex items-center rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-0.5 text-xs font-medium text-amber-300 max-md:text-[11px]">
              Already Used
            </div>
            <h2 className="mt-2 text-lg font-semibold text-[#e1c885] max-md:text-base">
              Promo Code Already Used
            </h2>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#e1c885]/80 max-md:justify-center max-md:text-xs">
              <span>
                Code: <span className="font-mono font-semibold text-[#e1c885]">{formatCode(state.code)}</span>
              </span>
              {state.redeemedAt && (
                <span>
                  Redeemed: <span className="font-medium text-[#e1c885]">{formatUnixTimestamp(state.redeemedAt)}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  const { data } = state

  return (
    <section
      aria-label="Transaction profile"
      className="w-full max-w-4xl rounded-2xl border border-[#e1c885]/20 bg-[rgba(10,30,39,0.55)] p-8 shadow-lg max-md:p-5"
    >
      <div className="flex flex-row items-center gap-8 max-md:flex-col max-md:items-center max-md:gap-5">
        {/* Placeholder ID Avatar */}
        <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-xl border border-[#e1c885]/30 bg-[#0f2c38] text-[#e1c885]/70 max-md:h-24 max-md:w-24">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-16 w-16 max-md:h-12 max-md:w-12"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
            />
          </svg>
        </div>

        {/* Transaction & Profile Details */}
        <div className="grid w-full flex-1 grid-cols-3 gap-x-6 gap-y-4 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-3 max-sm:grid-cols-1">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#e1c885]/60 max-md:text-[11px]">
              Customer Email
            </p>
            <p className="mt-1 truncate text-base font-semibold text-[#e1c885] max-md:text-sm">
              {data.customer_email}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#e1c885]/60 max-md:text-[11px]">
              Amount
            </p>
            <p className="mt-1 text-base font-semibold text-[#e1c885] max-md:text-sm">
              {formatAmount(data.amount, data.currency)}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#e1c885]/60 max-md:text-[11px]">
              Discount (%)
            </p>
            <p className="mt-1 text-base font-semibold text-[#e1c885] max-md:text-sm">
              10%
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#e1c885]/60 max-md:text-[11px]">
              Code
            </p>
            <p className="mt-1 font-mono text-sm font-medium text-[#e1c885]/90 max-md:text-xs">
              {formatCode(data.code)}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#e1c885]/60 max-md:text-[11px]">
              Issued At
            </p>
            <p className="mt-1 text-sm font-medium text-[#e1c885]/90 max-md:text-xs">
              {formatUnixTimestamp(data.issued_at)}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#e1c885]/60 max-md:text-[11px]">
              Redeemed At
            </p>
            <p className="mt-1 text-sm font-medium text-emerald-300 max-md:text-xs">
              {formatUnixTimestamp(data.redeemed_at)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
