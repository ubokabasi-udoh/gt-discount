import * as React from 'react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export interface CodeInputHandle {
  focusFirst: () => void
}

export interface CodeInputProps {
  /**
   * Number of input boxes in each dash-separated group.
   * Total code length is derived from the sum of these values (e.g. `[4, 4]` = 8 characters as `XXXX-XXXX`).
   * @default [4, 4, 4]
   */
  groupSizes?: number[]
  /** Current code string. */
  value: string
  /** Called whenever the code string changes. */
  onChange: (value: string) => void
  /** Disables all input cells. */
  disabled?: boolean
  /** Optional wrapper class name. */
  className?: string
}

export const CodeInput = React.forwardRef<CodeInputHandle, CodeInputProps>(function CodeInput(
  {
    groupSizes = [4, 4, 4],
    value,
    onChange,
    disabled = false,
    className,
  },
  ref,
) {
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([])

  React.useImperativeHandle(ref, () => ({
    focusFirst: () => {
      inputRefs.current[0]?.focus()
    },
  }))

  const resolvedGroups = React.useMemo(
    () => groupSizes.filter((size) => size > 0),
    [groupSizes],
  )
  const length = React.useMemo(
    () => resolvedGroups.reduce((sum, count) => sum + count, 0),
    [resolvedGroups],
  )

  const chars = React.useMemo(() => {
    const normalized = value.slice(0, length)
    return Array.from({ length }, (_, index) => normalized[index] ?? '')
  }, [value, length])

  const updateAt = (index: number, nextChar: string) => {
    const nextChars = [...chars]
    nextChars[index] = nextChar
    onChange(nextChars.join(''))
  }

  const focusIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(length - 1, index))
    inputRefs.current[clamped]?.focus()
    inputRefs.current[clamped]?.select()
  }

  const handleChange = (index: number, rawValue: string) => {
    const cleaned = rawValue.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
    if (!cleaned) {
      updateAt(index, '')
      return
    }

    if (cleaned.length > 1) {
      const nextChars = [...chars]
      for (let offset = 0; offset < cleaned.length && index + offset < length; offset += 1) {
        nextChars[index + offset] = cleaned[offset]
      }
      onChange(nextChars.join(''))
      focusIndex(Math.min(length - 1, index + cleaned.length))
      return
    }

    updateAt(index, cleaned)
    if (index < length - 1) {
      focusIndex(index + 1)
    }
  }

  const handleKeyDown = (index: number, event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      if (chars[index]) {
        event.preventDefault()
        updateAt(index, '')
      } else if (index > 0) {
        event.preventDefault()
        updateAt(index - 1, '')
        focusIndex(index - 1)
      }
      return
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault()
      focusIndex(index - 1)
      return
    }

    if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault()
      focusIndex(index + 1)
    }
  }

  const handlePaste = (index: number, event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault()
    const pasted = event.clipboardData
      .getData('text')
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase()

    if (!pasted) return

    const nextChars = [...chars]
    for (let offset = 0; offset < pasted.length && index + offset < length; offset += 1) {
      nextChars[index + offset] = pasted[offset]
    }
    onChange(nextChars.join(''))
    focusIndex(Math.min(length - 1, index + pasted.length))
  }

  const groupLayouts = React.useMemo(() => {
    const layouts: Array<{ start: number; count: number }> = []
    let start = 0
    for (const count of resolvedGroups) {
      layouts.push({ start, count })
      start += count
    }
    return layouts
  }, [resolvedGroups])

  return (
    <div
      className={cn(
        'flex flex-nowrap items-center justify-center gap-3 max-md:gap-2 max-sm:gap-1',
        className,
      )}
      role="group"
      aria-label={`Verification code (${length} characters)`}
    >
      {groupLayouts.map(({ start: groupStartIndex, count: groupCount }, groupIdx) => (
          <React.Fragment key={`group-${groupIdx}-${groupStartIndex}`}>
            <div className="flex items-center gap-1.5 max-sm:gap-0.5">
              {Array.from({ length: groupCount }, (_, cellOffset) => {
                const cellIndex = groupStartIndex + cellOffset
                return (
                  <Input
                    key={cellIndex}
                    ref={(el) => {
                      inputRefs.current[cellIndex] = el
                    }}
                    type="text"
                    inputMode="text"
                    autoComplete="one-time-code"
                    maxLength={1}
                    value={chars[cellIndex]}
                    disabled={disabled}
                    aria-label={`Character ${cellIndex + 1} of ${length}`}
                    onChange={(e) => handleChange(cellIndex, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(cellIndex, e)}
                    onPaste={(e) => handlePaste(cellIndex, e)}
                    onFocus={(e) => e.currentTarget.select()}
                    className="h-12 w-11 p-0 text-center font-mono text-base font-semibold uppercase tracking-wider max-md:h-10 max-md:w-9 max-sm:h-8 max-sm:w-5 max-sm:text-xs"
                  />
                )
              })}
            </div>

            {groupIdx < groupLayouts.length - 1 && (
              <span
                aria-hidden="true"
                className="select-none text-xl font-semibold text-[#e1c885]/60 max-sm:text-sm"
              >
                -
              </span>
            )}
          </React.Fragment>
      ))}
    </div>
  )
})
