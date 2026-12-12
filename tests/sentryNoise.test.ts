import test from 'node:test'
import assert from 'node:assert/strict'

import { isInjectedAntifingerprintRejection } from '../utils/sentryNoise.ts'

test('filters the exact injected antifingerprint rejection reported by Sentry', () => {
  const event = {
    exception: {
      values: [{
        type: 'UnhandledRejection',
        value: 'Non-Error promise rejection captured with value: Object Not Found Matching Id:3, MethodName:update, ParamCount:4',
      }],
    },
  }

  assert.equal(isInjectedAntifingerprintRejection(event), true)
})

test('keeps application errors with similar object-not-found wording', () => {
  const event = {
    exception: {
      values: [{
        type: 'Error',
        value: 'Object Not Found Matching Id:3 while updating the portfolio',
      }],
    },
  }

  assert.equal(isInjectedAntifingerprintRejection(event), false)
})

test('keeps unrelated events', () => {
  assert.equal(isInjectedAntifingerprintRejection({ message: 'Network request failed' }), false)
})
