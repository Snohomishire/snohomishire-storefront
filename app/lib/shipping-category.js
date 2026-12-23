export function categoryFor(merchandise) {
  const variant = [merchandise?.title, ...(merchandise?.selectedOptions ?? []).map(x => x.value)].join(' ');
  const classify = text => {
    if (/scionwood|scion\b/i.test(text)) return 'scionwood';
    if (/\btree\b/i.test(text)) return 'trees';
    if (/\bcuttings?\b/i.test(text)) return 'cuttings';
    if (/\bdahlia\b|\btubers?\b/i.test(text)) return 'dahlias';
    return null;
  };
  return classify(variant) ?? classify(merchandise?.product?.title ?? '');
}

