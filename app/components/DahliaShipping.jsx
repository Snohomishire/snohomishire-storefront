const tubers = new Set([
  'golden-scepter-dahlia-tuber',
  'lindsay-michelle-dahlia-tuber',
  'cafe-au-lait-dahlia-tuber',
  'ivanetti-dahlia-tuber',
  'bohemian-spartacus-dahlia-tuber',
  'snoho-doris-dahlia-tuber',
  'wine-eyed-jill-dahlia-tuber',
  'peaches-n-cream-dahlia-tuber',
  'creme-de-cognac-dahlia-tuber',
]);

export function DahliaShipping({handle, cart}) {
  const show = cart
    ? cart.lines?.nodes?.some((line) =>
        tubers.has(line.merchandise?.product?.handle),
      )
    : handle === 'dahlia-tubers' || tubers.has(handle);
  if (!show) return null;

  return (
    <div role="status" style={{
      background: '#f4f5e8', color: '#31452a', padding: '14px 18px',
      borderLeft: '3px solid #78884d', borderRadius: 6,
      margin: '14px 0', fontSize: '15px', lineHeight: 1.5,
    }}>
      <strong>$14.95 flat-rate shipping on dahlia tubers</strong>
      <div style={{fontSize: '14px'}}>Shipping for other items is calculated separately.</div>
    </div>
  );
}
