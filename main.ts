// Entry: the passive-aggressive note taped to a coffee machine
// with two drops left in the pot. The note escalates politely:
// a definition ("a scented threat"), then the rule, then the
// insult that lands last ("a puddle with ambitions"). Office
// notes are funny when the manners barely cover the rage.
// Writes /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const definition = 'Two drops left is not "some coffee"; it is a scented threat.';
const rule = 'Next time, either finish the pot or start one';
const insult = 'do not abandon a puddle with ambitions';

const line = `${definition} ${rule} — ${insult}.`;

if (line.includes('\n')) throw new Error('one note, one line');
if ([...line].length > 180) throw new Error('over the 180 character gate');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${[...line].length} chars`);
