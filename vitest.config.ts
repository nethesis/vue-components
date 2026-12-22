// Copyright (C) 2026 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later

import path from 'node:path'
import { defineConfig, mergeConfig } from 'vitest/config'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import viteConfig from './vite.config'

// Kept apart from vite.config.ts, so the library build never loads the test tools.
// Every story runs as a test: see "Testing the stories" in CONTRIBUTING.md.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      projects: [
        {
          extends: true,
          plugins: [
            // See the options at https://storybook.js.org/docs/writing-tests/integrations/vitest-addon#storybooktest
            storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') })
          ],
          test: {
            name: 'storybook',
            browser: {
              enabled: true,
              headless: true,
              provider: playwright({}),
              instances: [{ browser: 'chromium' }]
            }
          }
        }
      ]
    }
  })
)
