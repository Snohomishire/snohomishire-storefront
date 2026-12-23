import zones from './zip-zones-2023.json' with {type: 'json'};
import {categoryFor} from './shipping-category.js';
import {shippingConfig} from './shipping-config.js';

export function lookupZone(value) {
  const zip = String(value ?? '').trim();
  // Continental US service area. Exclude territories, military, Alaska, Hawaii.
  if (!/^\d{5}$/.test(zip) ||
      /^(00[6-9]|09[0-9]|34[0]|96[2-9]|99[5-9])/.test(zip)) return null;
  const zone = zones[zip];
  return zone ? {zip, zone} : null;
}

export function cartCategories(cart) {
  const lines = cart?.lines?.nodes ?? [];
  if (!lines.length || lines.some(line => !categoryFor(line.merchandise))) return [];
  return [...new Set(lines.map(line => categoryFor(line.merchandise)))];
}

export function shippingOptions(zone, types, today, config = shippingConfig) {
  if (!config.enabled || !types.length) return [];
  const z = Number.parseInt(zone, 10);
  const windows = types.map(type => config.windows[type]?.[z]);
  if (windows.some(w => !w?.start || !w?.end || !w?.recommended)) return [];
  const dates = [];
  const start = windows.map(w => w.start).sort().at(-1);
  const end = windows.map(w => w.end).sort()[0];
  const recommended = windows.map(w => w.recommended).sort().at(-1);
  const first = new Date(start + 'T12:00:00Z');
  if (Number.isNaN(first.valueOf())) return [];
  for (let i = 0; i <= 366; i++) {
    const date = new Date(first.valueOf() + i * 86400000);
    const iso = date.toISOString().slice(0,10);
    if (iso > end) break;
    if (date.getUTCDay() === 1 && iso > today && !config.blackoutDates.includes(iso)) dates.push(iso);
  }
  const suggested = dates.find(d => d >= recommended) ?? dates.at(-1);
  return dates.map(date => ({date, recommended: date === suggested}));
}

export function localToday() {
  const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const part = name => parts.find(p => p.type === name).value;
  return [part('year'),part('month'),part('day')].join('-');
}

// This is a fulfillment review rule, not a weather prediction. Missing forecasts
// or any forecast at/above the threshold require manual review.
export function needsScionwoodWeatherReview(highs, config = shippingConfig) {
  return !Array.isArray(highs) || !highs.length ||
    highs.some(high => !Number.isFinite(high) || high >= config.scionwoodReviewHighF);
}
export const shippingAttributeKeys = ['Shipping ZIP','Estimated USDA zone','Preferred shipping Monday','Shipping weather review'];
export function shippingAttributes(existing, lookup, date, types) {
  return [
    ...(existing ?? []).filter(a => !shippingAttributeKeys.includes(a.key)),
    {key: shippingAttributeKeys[0], value: lookup.zip},
    {key: shippingAttributeKeys[1], value: lookup.zone},
    {key: shippingAttributeKeys[2], value: date},
    {key: shippingAttributeKeys[3], value: types.includes('scionwood') ? 'Required before dispatch; review highs at or above 70°F' : 'Review before dispatch'},
  ];
}
