import { createAnalytics } from '@/services/analytics/analytics';

describe('Mätning', () => {
  const now = () => new Date('2026-11-30T12:00:00Z');

  it('lägger händelser i bufferten med tid och id', () => {
    const a = createAnalytics({ now });
    a.setAnonymousId('anon');
    a.track('screen_view', { screen: 'pass' });
    expect(a.getBuffer()).toEqual([
      {
        name: 'screen_view',
        props: { screen: 'pass' },
        at: '2026-11-30T12:00:00.000Z',
        anonymousId: 'anon',
      },
    ]);
  });

  it('håller bufferten begränsad', () => {
    const a = createAnalytics({ bufferSize: 2, now });
    a.track('app_open');
    a.track('pass_timer_started');
    a.track('pass_timer_stopped');
    expect(a.getBuffer().map((e) => e.name)).toEqual(['pass_timer_started', 'pass_timer_stopped']);
  });

  it('skickar till kopplad tjänst och tål fel i den', () => {
    const a = createAnalytics({ now });
    const send = jest.fn();
    a.setProvider({ send });
    a.track('app_open');
    expect(send).toHaveBeenCalledWith(expect.objectContaining({ name: 'app_open' }));
    a.setProvider({
      send: () => {
        throw new Error('nere');
      },
    });
    expect(() => a.track('app_open')).not.toThrow();
  });

  it('meddelar lyssnare och kan tömmas', () => {
    const a = createAnalytics({ now });
    const l = jest.fn();
    const off = a.subscribe(l);
    a.track('app_open');
    a.clearBuffer();
    expect(l).toHaveBeenCalledTimes(2);
    expect(a.getBuffer()).toEqual([]);
    off();
    a.track('app_open');
    expect(l).toHaveBeenCalledTimes(2);
  });

  it('skriver till konsolen bara när log är på', () => {
    const log = jest.spyOn(console, 'log').mockImplementation(() => {});
    createAnalytics({ now }).track('app_open');
    expect(log).not.toHaveBeenCalled();
    createAnalytics({ now, log: true }).track('app_open');
    expect(log).toHaveBeenCalled();
    log.mockRestore();
  });
});
