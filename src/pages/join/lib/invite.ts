export type Invite = { code: string; password: string };

const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const MAX_PASSWORD = 32;

const decode = (part: string) => {
  try {
    return decodeURIComponent(part);
  } catch {
    return null;
  }
};

export function parseInvite(hash: string): Invite | null {
  const fields = new Map<string, string>();
  for (const part of hash.replace(/^#/, '').split('&')) {
    if (!part) continue;
    const at = part.indexOf('=');
    const value = decode(at < 0 ? '' : part.slice(at + 1));
    if (value === null) return null;
    fields.set(at < 0 ? part : part.slice(0, at), value);
  }
  const raw = fields.get('c');
  if (raw === undefined) return null;
  const code = raw.replace(/[\s-]/g, '').toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1');
  if (code.length !== 20 || [...code].some((ch) => !ALPHABET.includes(ch))) return null;
  const password = fields.get('p') ?? '';
  if ([...password].length > MAX_PASSWORD) return null;
  return { code: code.match(/.{5}/g)!.join('-'), password };
}

export function intentUrl({ code, password }: Invite) {
  const query = `c=${code}${password ? `&p=${encodeURIComponent(password)}` : ''}`;
  return `intent://join?${query}#Intent;scheme=sacoop;package=com.rockstargames.gtasa;end`;
}
