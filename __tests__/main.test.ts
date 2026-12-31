import * as cp from 'child_process'
import * as path from 'path'
import { expect, test } from '@jest/globals'

// Starts the built action the way the runner does. A bundle that cannot load
// never gets as far as checking its inputs.
test('the built action loads and checks its inputs', () => {
  const result = cp.spawnSync(
    process.execPath,
    [path.join('dist', 'index.js')],
    { env: { 'INPUT_PACKAGE-NAME': 'com.example' }, encoding: 'utf8' }
  )

  expect(result.stdout).toContain(
    '::error::Either service-account-json-raw or service-account-json-file must be provided'
  )
  expect(result.status).toBe(1)
})
