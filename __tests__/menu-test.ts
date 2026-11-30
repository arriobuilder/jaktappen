import { existsSync } from 'fs';
import { join } from 'path';

import { menu } from '@/navigation/menu';

describe('Menyn', () => {
  it('har fem flikar med unika namn', () => {
    expect(menu).toHaveLength(5);
    expect(new Set(menu.map((m) => m.name)).size).toBe(menu.length);
  });

  it('varje flik har en mapp med index.tsx i src/app/(tabs)', () => {
    for (const item of menu) {
      const file = join(__dirname, '..', 'src', 'app', '(tabs)', item.name, 'index.tsx');
      expect(existsSync(file)).toBe(true);
    }
  });
});
