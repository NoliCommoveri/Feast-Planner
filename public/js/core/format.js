// How Feast Planner writes dates, times and money (the mockups in docs/design/):
// "Sat, Oct 16", "9:30 AM", "$1,240", "−$48". The prototype and the app both use these,
// so they always match (CLAUDE.md rule 3). Feast Planner's own file.
import { weekday, daysBetween } from './dates.js';

const FMT_DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const FMT_MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const FMT_DOW_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const dowShort = (iso) => FMT_DOW[weekday(iso)];
export const monthDay = (iso) => `${FMT_MON[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
// "Sat, Oct 16"
export const dayShort = (iso) => `${dowShort(iso)}, ${monthDay(iso)}`;
// "Saturday, Oct 16"
export const dayLong = (iso) => `${FMT_DOW_LONG[weekday(iso)]}, ${monthDay(iso)}`;
// "Oct 16 – Oct 23, 2027"
export const rangeText = (a, b) => `${monthDay(a)} – ${monthDay(b)}, ${b.slice(0, 4)}`;

// Printouts (decision 110): "Monday, October 18" and "October 16 – 23, 2027".
const FMT_MON_LONG = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const dayFull = (iso) => `${FMT_DOW_LONG[weekday(iso)]}, ${FMT_MON_LONG[Number(iso.slice(5, 7)) - 1]} ${Number(iso.slice(8, 10))}`;
export const rangeFull = (a, b) => { const ma = FMT_MON_LONG[Number(a.slice(5, 7)) - 1], mb = FMT_MON_LONG[Number(b.slice(5, 7)) - 1]; return `${ma} ${Number(a.slice(8, 10))} – ${mb === ma ? '' : `${mb} `}${Number(b.slice(8, 10))}, ${b.slice(0, 4)}`; };

// '09:30' -> '9:30 AM'
export function time12(hhmm) {
  if (!/^\d{1,2}:\d{2}$/.test(hhmm || '')) return '';
  const [h, m] = hhmm.split(':').map(Number);
  return `${(h % 12) || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`;
}

// Whole dollars unless there are cents: "$1,240", "$12.50"; signed: "−$48", "+$200".
export function money(n, signed = false) {
  const v = Math.round(Number(n || 0) * 100) / 100;
  const abs = Math.abs(v);
  const body = '$' + abs.toLocaleString('en-US', { minimumFractionDigits: abs % 1 ? 2 : 0, maximumFractionDigits: 2 });
  if (!signed) return (v < 0 ? '−' : '') + body;
  return (v < 0 ? '−' : v > 0 ? '+' : '') + body;
}

// The Home count under the banner: before the Feast it counts down; during it, the day.
// feast: { start, end } (the last day is the Last Great Day).
export function feastStatus(today, feast) {
  const len = daysBetween(feast.start, feast.end) + 1;
  const toGo = daysBetween(today, feast.start);
  if (toGo > 1) return { big: `${toGo} days`, small: 'until the Feast' };
  if (toGo === 1) return { big: '1 day', small: 'until the Feast' };
  const day = -toGo + 1;
  if (day <= len) return { big: `Day ${day}`, small: `of ${len}` };
  return { big: 'Ended', small: monthDay(feast.end) };
}

// "Good morning" / "Good afternoon" / "Good evening"
export const greeting = (hour) => (hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening');
