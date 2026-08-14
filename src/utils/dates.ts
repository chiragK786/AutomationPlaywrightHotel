/**
 * Stay dates a few weeks out so we don't collide with leftover demo bookings.
 * The public env wipes itself every ~10 minutes, but parallel workers still
 * fight over "today + 1" if everyone uses the same range.
 */
export function stayDates(nights = 2, offsetDays = 21): { checkin: string; checkout: string } {
  const jitter = Math.floor(Math.random() * 40);
  const checkin = new Date();
  checkin.setDate(checkin.getDate() + offsetDays + jitter);
  const checkout = new Date(checkin);
  checkout.setDate(checkout.getDate() + nights);
  return { checkin: iso(checkin), checkout: iso(checkout) };
}

export function iso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function uniqueSuffix(): string {
  return `${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
}
