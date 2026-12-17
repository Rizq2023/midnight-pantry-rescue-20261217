import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "MIDNIGHT PANTRY RESCUE: CRISPY CHICKPEA PEANUT RICE (1 serving, 15 min)\n120 g cooked rice, 200 g canned chickpeas drained, 1 tbsp oil, 1 tsp smoked paprika, 1/2 tsp salt, 2 tbsp peanut butter, 1 tbsp soy sauce, 1 tsp honey, 1 tsp vinegar, chilli flakes, 3 tbsp hot water.\n1. Pat chickpeas dry - wet ones steam, never crisp. Fry in oil, medium-high, 7 minutes, shaking once, until golden at the edges.\n2. Off the heat, toss with paprika and salt; paprika over direct heat burns bitter.\n3. Whisk peanut butter, soy, honey, vinegar and hot water to a pourable sauce. Too thick? Water 1 tsp at a time. Too salty? More sugar, not water.\n4. Reheat rice covered with 1 tbsp water, 2 minutes, so it steams soft. Chickpeas over, sauce on top, chilli to taste.\nPro tip: 1 spoon sauce to 2 spoons rice coats without drowning. Any canned bean swaps in; tahini plus extra honey replaces peanut butter.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || '/output';

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, 'entry.txt');
  writeFileSync(target, entry + '\n', { encoding: 'utf8', mode: 0o644 });
  return target;
}

const written = writeEntry(outDir);
const readBack = readFileSync(written, 'utf8');
if (readBack !== entry + '\n') {
  throw new Error('entry read-back mismatch');
}
if (entry.trim().length === 0) {
  throw new Error('entry must not be blank');
}
function validatePantry(text: string): void {
  if (text.length < 600 || text.length > 950) throw new Error('pantry card outside 600-950');
  if (!text.includes('200 g canned chickpeas')) throw new Error('chickpea ratio missing');
  if (!text.includes('Pro tip:')) throw new Error('pro tip missing');
  if (!text.includes('never crisp')) throw new Error('failure mode missing');
}
function describePantry(text: string): string {
  const steps = (text.match(/^\d\./gm) || []).length;
  return steps + ' numbered steps, swaps=' + text.includes('swaps in');
}
console.log('pantry check: ' + describePantry(entry));
validatePantry(entry);
console.log('wrote ' + written + ' (' + entry.length + ' chars, card 600-950)');
