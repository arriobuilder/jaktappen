import { readdirSync, readFileSync, statSync } from 'fs';
import { join, relative } from 'path';

/**
 * Grundregeln i byggplanen: inga färger direkt i skärmar eller byggstenar.
 * Färger får bara finnas i src/theme.
 */
const root = join(__dirname, '..', 'src');
const allowed = [join(root, 'theme')];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return /\.(ts|tsx)$/.test(name) ? [path] : [];
  });
}

describe('Temaregler', () => {
  it('inga färgkoder utanför src/theme', () => {
    const offenders = files(root)
      .filter((f) => !allowed.some((a) => f.startsWith(a)))
      .filter((f) => /#[0-9a-fA-F]{3,8}\b|rgba?\(/.test(readFileSync(f, 'utf8')))
      .map((f) => relative(root, f));
    expect(offenders).toEqual([]);
  });
});
