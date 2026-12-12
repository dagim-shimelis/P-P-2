import * as Sentry from '@sentry/nuxt'

import { isInjectedAntifingerprintRejection } from './utils/sentryNoise'

Sentry.init({
  dsn: useRuntimeConfig().public.sentryDsn,
  environment: useRuntimeConfig().public.sentryEnvironment,
  beforeSend(event) {
    return isInjectedAntifingerprintRejection(event) ? null : event
  },
})
