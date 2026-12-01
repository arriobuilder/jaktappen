/**
 * Svenska. Ett område per fil, så att områden kan byggas parallellt.
 * Nytt språk: kopiera mappen och översätt. Formen måste vara densamma.
 */
import { common } from './common';
import { home } from './home';
import { lookup } from './lookup';
import { pass } from './pass';
import { prepare } from './prepare';
import { team } from './team';
import { train } from './train';

export const sv = { ...common, home, train, prepare, lookup, team, pass };

export type Texts = typeof sv;
