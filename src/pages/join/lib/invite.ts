export type Invite = { game: string; key: string };

const FIELDS = { g: /^[0-9a-f]{16}$/, k: /^[0-9a-f]{64}$/ };

export function parseInvite(hash: string): Invite | 'old' | null {
  const parts = hash.replace(/^#/, '').split('&');
  const fields = new Map<string, string>();
  for (const part of parts) {
    const at = part.indexOf('=');
    fields.set(at < 0 ? part : part.slice(0, at), at < 0 ? '' : part.slice(at + 1).toLowerCase());
  }
  if (fields.has('c')) return 'old';
  if (parts.length !== 2 || fields.size !== 2) return null;
  const game = fields.get('g');
  const key = fields.get('k');
  if (!game || !key || !FIELDS.g.test(game) || !FIELDS.k.test(key)) return null;
  return { game, key };
}

export function intentUrl({ game, key }: Invite) {
  return `intent://join?g=${game}&k=${key}#Intent;scheme=sacoop;package=com.rockstargames.gtasa;end`;
}
