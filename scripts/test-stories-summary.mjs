// Copyright (C) 2026 Nethesis S.r.l.
// SPDX-License-Identifier: GPL-3.0-or-later

// Turns the report of `npm run test-stories` (storybook tools test run), read
// from stdin, into the Markdown of the CI job summary, written to stdout:
//
// - drops the list of passing stories and the closing advice written for
//   coding agents, and strips the terminal colors of failing play functions;
// - puts the errors of each failing story and each unhandled error in a code
//   block, so that their lines and indentation show;
// - escapes "<" elsewhere, so the HTML of the offending elements shows, and
//   ends the lines of the violation messages with a line break;
// - folds the accessibility violations, unless --failed says that the run
//   failed: then the violation that failed it stays visible.
//
//   npm run --silent test-stories > report.md
//   node scripts/test-stories-summary.mjs [--failed] < report.md
//
// The CI job "Test stories" runs it. The report format is written for coding
// agents and may change with Storybook: if a heading changes, the summary
// gets longer, and the exit status of the job does not depend on it.

import { readFileSync } from 'node:fs'

const failed = process.argv.includes('--failed')
const report = readFileSync(0, 'utf8').replace(/\x1b\[[0-9;]*m/g, '')
const lines = report.split('\n')
if (lines.at(-1) === '') lines.pop()

const out = []
let section = ''
let folded = false
// Lines of the current code block, null outside a code block
let block = null

function closeBlock() {
  if (block === null) return
  // Drop the blank lines around the content of the block
  while (block.length && block[0] === '') block.shift()
  while (block.length && block.at(-1) === '') block.pop()
  out.push('~~~~text', ...block, '~~~~', '')
  block = null
}

for (const line of lines) {
  if (/^##+ /.test(line)) closeBlock()
  if (line.startsWith('## ')) {
    if (folded) {
      out.push('', '</details>', '')
      folded = false
    }
    section = line.slice(3)
  }
  if (section === 'Passing Stories' || line.startsWith('Accessibility violations: fix only')) {
    continue
  }
  if (block !== null) {
    block.push(line)
    continue
  }

  let text = line.replaceAll('<', '&lt;')
  if (section === 'Accessibility Violations' && /^(- | {2})[^ ]/.test(text)) text += '  '
  out.push(text)

  if (
    (section === 'Failing Stories' || section === 'Unhandled Errors') &&
    line.startsWith('### ')
  ) {
    out.push('')
    block = []
  } else if (line === '## Accessibility Violations' && !failed) {
    out.push('', '<details><summary>Show the violations</summary>', '')
    folded = true
  }
}
closeBlock()
if (folded) out.push('', '</details>')

process.stdout.write(out.join('\n') + '\n')
