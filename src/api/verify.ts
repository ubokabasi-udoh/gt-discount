import axios from 'axios'
import { api } from '@/api/client'

const APP_ENV = (import.meta.env.VITE_APP_ENV ?? 'dev').toLowerCase()
const CONFIGURED_API_URL =
  import.meta.env.VITE_API_URL || 'https://checkout.airgate.ng/api/promo-codes/validate'

const VALIDATE_PROMO_ENDPOINT =
  import.meta.env.DEV && CONFIGURED_API_URL.startsWith('http')
    ? new URL(CONFIGURED_API_URL).pathname
    : CONFIGURED_API_URL

export interface ValidatePromoPayload {
  code: string
}

export interface PromoCodeData {
  code: string
  transaction_ref: string
  customer_email: string
  amount: number
  currency: string
  issued_at: number
  redeemed_at: number
}

export interface ValidatePromoSuccessResponse {
  valid: true
  message: string
  data: PromoCodeData
}

export interface ValidatePromoErrorResponse {
  valid: false
  message: string
  redeemed_at?: number
  error?: string
}

export type ProfileCardState =
  | { status: 'eligible'; message: string; data: PromoCodeData }
  | { status: 'already_used'; code: string; message: string; redeemedAt?: number }
  | { status: 'not_found'; code: string; message: string }

export class PromoValidationError extends Error {
  statusCode?: number
  redeemedAt?: number

  constructor(message: string, statusCode?: number, redeemedAt?: number) {
    super(message)
    this.name = 'PromoValidationError'
    this.statusCode = statusCode
    this.redeemedAt = redeemedAt
  }
}

/**
 * Validates and redeems a promo code against the Airgate checkout API.
 */
export async function validatePromoCode(
  payload: ValidatePromoPayload,
): Promise<ValidatePromoSuccessResponse> {
  try {
    return await api.post<ValidatePromoSuccessResponse, ValidatePromoPayload>(
      VALIDATE_PROMO_ENDPOINT,
      { code: payload.code },
      APP_ENV === 'prod'
        ? undefined
        : {
            headers: {
              Mode: 'sandbox',
            },
          },
    )
  } catch (error) {
    if (axios.isAxiosError<ValidatePromoErrorResponse>(error)) {
      const statusCode = error.response?.status
      const responseData = error.response?.data
      const fallbackMessage =
        statusCode === 404 || statusCode === 400
          ? 'Invalid promo code'
          : statusCode === 409
            ? 'Promo code has already been used'
            : 'Failed to validate promo code. Please try again.'
      const message = responseData?.message || fallbackMessage

      throw new PromoValidationError(message, statusCode, responseData?.redeemed_at)
    }

    throw new PromoValidationError('Network error. Please check your connection and try again.')
  }
}
