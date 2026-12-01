import { featuresFor } from '@/config/features';
import { parseProfile } from '@/config/profile';
import {
  createBackendAnalyticsProvider,
  createSupabaseClient,
  createTest1Service,
} from '@/services';

describe('Profil och brytare', () => {
  it('okänd profil blir full', () => {
    expect(parseProfile(undefined)).toBe('full');
    expect(parseProfile('nonsens')).toBe('full');
    expect(parseProfile('test1')).toBe('test1');
  });

  it('test1 gömmer låtsasdelar och bildkort, och slår på feedback', () => {
    const f = featuresFor('test1');
    expect(f['area.prepare']).toBe(false);
    expect(f['area.team']).toBe(false);
    expect(f['home.prepare']).toBe(false);
    expect(f['train.formats.image']).toBe(false);
    expect(f['train.formats.shootOrNot']).toBe(false);
    expect(f['test1.feedback']).toBe(true);
    expect(f['home.dailyQuestion']).toBe(true);
  });

  it('full visar allt utom Test1-delarna', () => {
    const f = featuresFor('full');
    expect(f['area.prepare']).toBe(true);
    expect(f['test1.feedback']).toBe(false);
    expect(f['test1.remote']).toBe(false);
  });
});

describe('Supabase-klienten', () => {
  it('lägger till rader med publik nyckel och utan att läsa tillbaka', async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: true, status: 201 });
    const client = createSupabaseClient(
      { url: 'https://x.supabase.co', publishableKey: 'sb_publishable_abc' },
      fetchMock,
    );
    await client.insert('test1_feedback', { a: 1 });
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://x.supabase.co/rest/v1/test1_feedback');
    expect(init.method).toBe('POST');
    expect(init.headers.apikey).toBe('sb_publishable_abc');
    expect(init.headers.Prefer).toBe('return=minimal');
    expect(JSON.parse(init.body)).toEqual({ a: 1 });
  });

  it('kastar fel när servern nekar', async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: false, status: 401 });
    const client = createSupabaseClient({ url: 'https://x', publishableKey: 'k' }, fetchMock);
    await expect(client.insert('t', {})).rejects.toThrow('401');
  });
});

describe('Test1-tjänsten', () => {
  it('skickar feedback utan tomma fält och med anonymt id', async () => {
    const insert = jest.fn().mockResolvedValue(undefined);
    await createTest1Service({ insert }).submitFeedback({
      wouldUse: 'ja',
      why: '  ',
      moreOf: ['single'],
    });
    const [table, row] = insert.mock.calls[0];
    expect(table).toBe('test1_feedback');
    expect(row.would_use).toBe('ja');
    expect(row.why).toBeNull();
    expect(row.more_of).toEqual(['single']);
    expect(typeof row.anonymous_id).toBe('string');
    expect(row.anonymous_id.length).toBeGreaterThanOrEqual(8);
  });

  it('skickar idéröster', async () => {
    const insert = jest.fn().mockResolvedValue(undefined);
    await createTest1Service({ insert }).voteIdea('team', 'kanske');
    expect(insert.mock.calls[0][0]).toBe('test1_idea_votes');
    expect(insert.mock.calls[0][1]).toMatchObject({ area: 'team', vote: 'kanske' });
  });
});

describe('Mätning till databasen', () => {
  it('skickar händelser i omgångar och sväljer fel', async () => {
    const insert = jest.fn().mockRejectedValueOnce(new Error('nät')).mockResolvedValue(undefined);
    const provider = createBackendAnalyticsProvider({ insert }, { batchSize: 2, flushMs: 10_000 });
    const ev = (name: 'app_open') => ({
      name,
      props: {},
      at: '2026-12-01T10:00:00Z',
      anonymousId: 'abcdefgh',
    });
    await provider.send(ev('app_open'));
    await provider.send(ev('app_open')); // full omgång, första försöket misslyckas tyst
    await provider.send(ev('app_open'));
    await provider.flush();
    expect(insert).toHaveBeenCalledTimes(2);
    expect(insert.mock.calls[1][1]).toHaveLength(1);
    expect(insert.mock.calls[1][1][0]).toMatchObject({
      name: 'app_open',
      anonymous_id: 'abcdefgh',
    });
  });
});
