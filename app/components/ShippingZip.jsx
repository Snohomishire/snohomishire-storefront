import {useFetcher} from 'react-router';
import {useId, useState} from 'react';
import {shippingConfig} from '~/lib/shipping-config';

export function ShippingZip({cart = false, category}) {
  const lookup = useFetcher();
  const save = useFetcher();
  const id = useId();
  const [zip, setZip] = useState('');
  const [date, setDate] = useState('');
  const result = lookup.data?.zip === zip ? lookup.data : null;
  const dates = result?.dates ?? [];
  const selected = dates.some(d => d.date === date) ? date : dates.find(d => d.recommended)?.date ?? '';
  return <section className="shipping-zip-form" aria-label="Shipping ZIP code">
    <lookup.Form method="get" action="/shipping-lookup">
      <label htmlFor={id}>Shipping ZIP code</label>
      <input id={id} name="zip" value={zip} onChange={e => {setZip(e.target.value);setDate('');}} inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{5}" maxLength={5} required placeholder="Five-digit ZIP code" />
      {category && <input type="hidden" name="category" value={category} />}
      {cart && <input type="hidden" name="cart" value="1" />}
      <button type="submit" disabled={lookup.state !== 'idle'}>{lookup.state === 'idle' ? 'Find growing zone' : 'Looking up…'}</button>
    </lookup.Form>
    {lookup.data?.error && lookup.state === 'idle' && <p role="alert">{lookup.data.error}</p>}
    {result?.zone && <div role="status"><strong>Estimated USDA growing zone: {result.zone}</strong></div>}
    {result?.zone && <small>USDA/OSU PRISM 2023 ZIP-code data. ZIP codes may span multiple zones; this estimate is not the official USDA Plant Hardiness Zone Map.</small>}
    {result?.zone && !shippingConfig.enabled && <p>Monday shipping dates will be available when our seasonal schedule opens.</p>}
    {!cart && shippingConfig.enabled && result?.zone && dates.length > 0 && <p>Recommended shipping Monday: <strong>{dates.find(d => d.recommended)?.date}</strong>. Choose an available Monday in your cart.</p>}
    {cart && shippingConfig.enabled && result?.zone && (dates.length ? <save.Form method="post" action="/shipping-lookup">
      <input type="hidden" name="zip" value={zip} />
      <label htmlFor={id + '-date'}>Preferred shipping Monday</label>
      <select id={id + '-date'} name="date" value={selected} onChange={e => setDate(e.target.value)} required>
        {dates.map(d => <option key={d.date} value={d.date}>{d.date}{d.recommended ? ' (Recommended)' : ''}</option>)}
      </select>
      <button type="submit" disabled={save.state !== 'idle'}>Save shipping preference</button>
      <p>Subject to weather and final shipping address. Scionwood shipments require weather review.</p>
      {save.data?.error && <p role="alert">{save.data.error}</p>}
      {save.data?.saved && save.data.zip === zip && save.data.date === selected && <p role="status">Shipping preference saved.</p>}
    </save.Form> : <p>No compatible shipping Monday is available for this cart.</p>)}
  </section>;
}
