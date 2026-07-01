export type AmPm = 'AM' | 'PM';

export function to24Hour(hour12: number, minute: number, period: AmPm): string {
  let h = hour12 % 12;
  if (period === 'PM') h += 12;
  if (period === 'AM' && hour12 === 12) h = 0;
  const hh = String(h).padStart(2, '0');
  const mm = String(minute).padStart(2, '0');
  return hh + ':' + mm;
}

export function from24Hour(time24: string): { hour12: number; minute: number; period: AmPm } {
  const parts = time24.slice(0, 5).split(':');
  const h = parseInt(parts[0], 10);
  const minute = parseInt(parts[1], 10);
  const period: AmPm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return { hour12, minute, period };
}

export function formatTime12h(time24: string): string {
  const { hour12, minute, period } = from24Hour(time24);
  const mm = String(minute).padStart(2, '0');
  return hour12 + ':' + mm + ' ' + period;
}

export function getIndiaNowHHmm(): string {
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date());
  const hour = (parts.find((p) => p.type === 'hour')?.value ?? '00').padStart(2, '0');
  const minute = (parts.find((p) => p.type === 'minute')?.value ?? '00').padStart(2, '0');
  return hour + ':' + minute;
}

export function getIndiaTodayKey(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}
