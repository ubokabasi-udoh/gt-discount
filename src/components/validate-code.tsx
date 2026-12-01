import * as React from 'react'
import confetti from 'canvas-confetti'
import { MoonLoader } from 'react-spinners'
import { toast } from 'sonner'
import {
  PromoValidationError,
  validatePromoCode,
  type ProfileCardState,
} from '@/api/verify'
import { CodeInput, type CodeInputHandle } from '@/components/code-input'
import { Button } from '@/components/ui/button'

export interface ValidateCodeProps {
  /**
   * Number of input boxes in each dash-separated group.
   * Total code length is derived from the sum of these values (e.g. `[4, 4]` = 8 characters as `XXXX-XXXX`).
   * @default [4, 4, 4]
   */
  groupSizes?: number[]
  /** Whether a verification result is currently displayed in the profile card. */
  hasResult?: boolean
  /** Callback invoked with the validation result state (or `null` when cleared). */
  onResult?: (state: ProfileCardState | null) => void
}

export function ValidateCode({
  groupSizes = [4, 4, 4],
  hasResult = false,
  onResult,
}: ValidateCodeProps) {
  const expectedLength = React.useMemo(
    () => groupSizes.reduce((sum, count) => sum + Math.max(0, count), 0),
    [groupSizes],
  )

  const codeInputRef = React.useRef<CodeInputHandle>(null)
  const [code, setCode] = React.useState('')
  const [lastVerifiedCode, setLastVerifiedCode] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const isComplete = code.length === expectedLength
  const isAlreadyChecked = lastVerifiedCode !== null && code === lastVerifiedCode

  React.useEffect(() => {
    codeInputRef.current?.focusFirst()
  }, [])

  const handleReset = () => {
    if (isSubmitting) return
    setCode('')
    setLastVerifiedCode(null)
    onResult?.(null)
    codeInputRef.current?.focusFirst()
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isComplete || isSubmitting || isAlreadyChecked) return

    setIsSubmitting(true)
    setLastVerifiedCode(code)

    try {
      const response = await validatePromoCode({ code })
      onResult?.({
        status: 'eligible',
        message: response.message,
        data: response.data,
      })
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.65 },
      })
    } catch (error) {
      if (error instanceof PromoValidationError) {
        if (error.statusCode === 409) {
          onResult?.({
            status: 'already_used',
            code,
            message: error.message,
            redeemedAt: error.redeemedAt,
          })
          return
        }

        if (error.statusCode === 404 || error.statusCode === 400) {
          onResult?.({
            status: 'not_found',
            code,
            message: error.message,
          })
          return
        }

        onResult?.(null)
        toast.error(error.message)
        return
      }

      onResult?.(null)
      toast.error('Failed to validate promo code. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="w-full max-w-4xl rounded-2xl border border-[#e1c885]/15 bg-[rgba(10,30,39,0.55)] p-10 shadow-lg max-md:px-4 max-md:py-6">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-7 max-md:gap-5">
        <h1 className="font-display text-center text-4xl font-bold tracking-wider text-[#e1c885] max-md:text-3xl max-sm:text-2xl">
          VERIFY DISCOUNT CODE
        </h1>

        <CodeInput
          ref={codeInputRef}
          groupSizes={groupSizes}
          value={code}
          onChange={setCode}
          disabled={isSubmitting}
        />

        <div className="flex items-center justify-center gap-3 max-md:gap-2">
          <Button
            type="submit"
            size="lg"
            disabled={!isComplete || isSubmitting || isAlreadyChecked}
            className="h-11 w-36 rounded-full px-0 text-base font-semibold max-md:h-9 max-md:w-32 max-md:text-sm"
          >
            {isSubmitting ? <MoonLoader size={18} color="rgba(255, 255, 255, 0.7)" /> : 'Verify'}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={handleReset}
            disabled={isSubmitting || !hasResult}
            aria-label="Clear code"
            title="Clear code"
            className="h-12 w-11 shrink-0 rounded-full p-0 max-md:h-10 max-md:w-9 max-sm:h-8 max-sm:w-5"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5 max-md:h-4 max-md:w-4 max-sm:h-3.5 max-sm:w-3.5"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
              />
            </svg>
          </Button>
        </div>
      </form>
    </section>
  )
}
