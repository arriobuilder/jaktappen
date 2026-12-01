/**
 * Supabase-projektet "jaktapp" (EU, Stockholm).
 *
 * Den publika nyckeln (publishable) är gjord för att ligga i appen. Den ger bara det som
 * säkerhetsreglerna (RLS) i supabase/migrations tillåter: att lägga till rader, inte läsa dem.
 * Service-nyckeln och databasens lösenord ska aldrig ligga i appen eller i repot.
 */
export const backend = {
  url: 'https://sanevvkgqqoiogkouqjt.supabase.co',
  publishableKey: 'sb_publishable_thSVCNOTIsVZkpXyKGl0Ig_xDHfp9TO',
} as const;
