import { intentUrl, parseInvite } from '../src/pages/join/lib/invite.ts';

const CODE = 'ABCDE-FGH12-34567-89XYZ';
const cases: [string, string | null, string?][] = [
  [`#c=${CODE}`, CODE, ''],
  [`#c=abcde-fghi2-345o7-89xyz`, 'ABCDE-FGH12-34507-89XYZ', ''],
  [`#c=ABCDEFGHL234567%2089XYZ`, CODE, ''],
  [`#c=${CODE}&p=p%40ss%2B%20%D0%BA`, CODE, 'p@ss+ к'],
  [`#p=x&c=${CODE}`, CODE, 'x'],
  ['', null],
  ['#p=secret', null],
  ['#c=ABCDE-FGH12-34567-89XY', null],
  ['#c=ABCDE-FGH12-34567-89XYU', null],
  [`#c=${CODE}&p=%E0%A4%A`, null],
  [`#c=${CODE}&p=${'a'.repeat(33)}`, null],
  [`#c=${CODE}&p=${'ж'.repeat(32)}`, CODE, 'ж'.repeat(32)],
];

let failed = 0;
for (const [hash, code, password] of cases) {
  const got = parseInvite(hash);
  const ok = code === null ? got === null : got?.code === code && got.password === password;
  if (!ok) {
    failed++;
    console.error(`invite-check: ${hash} -> ${JSON.stringify(got)}`);
  }
}
const intent = intentUrl({ code: CODE, password: 'p@ss+ к' });
const want = `intent://join?c=${CODE}&p=p%40ss%2B%20%D0%BA#Intent;scheme=sacoop;package=com.rockstargames.gtasa;end`;
if (intent !== want) {
  failed++;
  console.error(`invite-check: intent ${intent}`);
}
if (intentUrl({ code: CODE, password: '' }).includes('&p=')) {
  failed++;
  console.error('invite-check: an empty password still went into the intent');
}
if (failed) process.exit(1);
console.log(`invite-check: ${cases.length + 2} cases pass`);
