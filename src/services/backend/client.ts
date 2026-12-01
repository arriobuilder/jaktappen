import { backend } from '@/config/backend';

export type Row = Record<string, unknown>;

export interface BackendClient {
  /** Lägger till rader. Läser aldrig tillbaka något: appen har bara rätt att skriva. */
  insert(table: string, rows: Row | Row[]): Promise<void>;
}

export class BackendError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

/**
 * Minimal klient mot Supabase REST (PostgREST). Inget eget beroende, och den går att byta
 * mot en annan backend genom att implementera `BackendClient`.
 */
export function createSupabaseClient(
  config: { url: string; publishableKey: string } = backend,
  fetchImpl: typeof fetch = (...a) => fetch(...a),
): BackendClient {
  return {
    async insert(table, rows) {
      const res = await fetchImpl(`${config.url}/rest/v1/${encodeURIComponent(table)}`, {
        method: 'POST',
        headers: {
          apikey: config.publishableKey,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(rows),
      });
      if (!res.ok) throw new BackendError(`Kunde inte spara (${res.status})`, res.status);
    },
  };
}

export const backendClient: BackendClient = createSupabaseClient();
