import { mascot, type MascotPlace } from '@/brand/mascot';

/** En valfri plats för maskoten. Står tom tills en maskot är vald. */
export function MascotSlot({ place }: { place: MascotPlace }) {
  const Mascot = mascot[place];
  return Mascot ? <Mascot /> : null;
}
