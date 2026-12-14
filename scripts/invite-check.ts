import { intentUrl, parseInvite } from '../src/pages/join/lib/invite.ts';

const G = '0123456789abcdef';
const K = 'fedcba9876543210'.repeat(4);
const ok = { game: G, key: K };
const cases: [string, ReturnType<typeof parseInvite>][] = [
  [`#g=${G}&k=${K}`, ok],
  [`#k=${K}&g=${G}`, ok],
  [`#g=${G.toUpperCase()}&k=${K.toUpperCase()}`, ok],
  ['', null],
  ['#', null],
  [`#g=${G}`, null],
  [`#k=${K}`, null],
  [`#g=${G.slice(1)}&k=${K}`, null],
  [`#g=${G}0&k=${K}`, null],
  [`#g=${G}&k=${K.slice(1)}`, null],
  [`#g=${G.slice(1)}x&k=${K}`, null],
  [`#g=${G}&k=${K.slice(2)}%20`, null],
  [`#g=&k=${K}`, null],
  [`#g=${G}&k=${K}&`, null],
  [`#g=${G}&&k=${K}`, null],
  [`#g=${G}&k=${K}&x=1`, null],
  [`#g=${G}&k=${K}&g=${G}`, null],
  [`#g&k=${K}`, null],
  ['#c=ABCDE-FGH12-34567-89XYZ', 'old'],
  ['#c=ABCDE-FGH12-34567-89XYZ&p=secret', 'old'],
  ['#p=secret&c=bad', 'old'],
];

let failed = 0;
for (const [hash, want] of cases) {
  const got = parseInvite(hash);
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    failed++;
    console.error(`invite-check: ${hash} -> ${JSON.stringify(got)}`);
  }
}
const intent = intentUrl(ok);
if (intent !== `intent://join?g=${G}&k=${K}#Intent;scheme=sacoop;package=com.rockstargames.gtasa;end`) {
  failed++;
  console.error(`invite-check: intent ${intent}`);
}
if (failed) process.exit(1);
console.log(`invite-check: ${cases.length + 1} cases pass`);
