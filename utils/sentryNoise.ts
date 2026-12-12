type SentryEventLike = {
  exception?: {
    values?: Array<{
      type?: string | null
      value?: string | null
    }>
  }
}

const INJECTED_ANTIFINGERPRINT_REJECTION =
  'Non-Error promise rejection captured with value: Object Not Found Matching Id:3, MethodName:update, ParamCount:4'

export function isInjectedAntifingerprintRejection(event: SentryEventLike): boolean {
  return event.exception?.values?.some(({ type, value }) =>
    type === 'UnhandledRejection' && value === INJECTED_ANTIFINGERPRINT_REJECTION,
  ) ?? false
}
