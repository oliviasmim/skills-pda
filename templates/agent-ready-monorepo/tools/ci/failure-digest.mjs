#!/usr/bin/env node
// Shrinks a failed job's log to the lines that explain the failure. The digest is what an agent or a Jira comment gets,
// never the full log.
//   node tools/ci/failure-digest.mjs .verify.log [maxLines=60] > failure-digest.txt
import fs from 'node:fs';
import { digest } from '../lib/repo.mjs';

const [file = '.verify.log', max = '60'] = process.argv.slice(2);
if (!fs.existsSync(file)) {
  console.log(`no log at ${file}`);
  process.exit(0);
}
console.log(digest(fs.readFileSync(file, 'utf8'), Number(max)));
