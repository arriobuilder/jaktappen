import { greetingFor } from '@/lib/date';
import { t } from '@/text';

describe('Hälsning', () => {
  it('följer tiden på dygnet', () => {
    expect(greetingFor(new Date(2026, 10, 30, 7))).toBe(t.greeting.morning);
    expect(greetingFor(new Date(2026, 10, 30, 13))).toBe(t.greeting.day);
    expect(greetingFor(new Date(2026, 10, 30, 21))).toBe(t.greeting.evening);
    expect(greetingFor(new Date(2026, 10, 30, 2))).toBe(t.greeting.evening);
  });
});
