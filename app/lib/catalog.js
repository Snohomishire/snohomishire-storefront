// The badge, price and link must all describe the same option.
export function cardVariant(product, collectionHandle) {
  const variants = product.variants?.nodes ?? [];
  const pattern = {
    'apple-scions': /^scionwood$/i,
    'pear-scions': /^scionwood$/i,
    'grafted-apple-trees': /^(dwarf|semi[- ]?dwarf) tree$/i,
  }[collectionHandle];
  const matches = pattern
    ? variants.filter((variant) =>
        variant.selectedOptions.some(({value}) => pattern.test(value.trim())),
      )
    : variants;
  // Keep a mismatched product usable if a collection is edited in Shopify.
  const choices = matches.length ? matches : variants;
  const available = choices.filter((variant) => variant.availableForSale);
  return (available.length ? available : choices).reduce(
    (best, variant) =>
      !best || Number(variant.price.amount) < Number(best.price.amount)
        ? variant
        : best,
    null,
  );
}

export const categories = {
  'apple-scions': ['Apple Scionwood', 'Browse heirloom, red-fleshed and historic apple scionwood for grafting. Check availability by variety at Snohomishire.'],
  'pear-scions': ['Pear Scionwood', 'Choose European and Asian pear scionwood for grafting onto compatible rootstock or an established pear tree.'],
  'grafted-apple-trees': ['Grafted Apple Trees', 'Explore dwarf and semi-dwarf grafted apple trees for home orchards, including heirloom apples and Black Rock varieties.'],
  'grape-cuttings': ['Grape Cuttings', 'Start a backyard grapevine with dormant American table grape cuttings from Snohomishire. Compare varieties and seasonal availability.'],
  'fig-cuttings': ['Fig Cuttings', 'Grow your own fig tree from a dormant hardwood cutting. Explore Desert King fig cuttings from Snohomishire in Washington.'],
  'dahlia-tubers': ['Dahlia Tubers', 'Choose dahlia tubers for garden beds and bouquets. Compare flower forms, bloom colors and plant heights at Snohomishire.'],
  'historic-black-rock-commercial-orchard': ['Historic Black Rock Orchard Varieties', 'Explore apple varieties connected to the historic Black Rock Commercial Orchard on Lake Coeur d’Alene, Idaho.'],
};
export function productDescription(product) {
  const title = product?.title || 'Snohomishire';
  const description = (product?.seo?.description || product?.description || '').replace(/^Coming soon\s*/i,'').replace(/\s+/g,' ').trim();
  if (!description) return `Explore ${title} and check seasonal availability at Snohomishire, our family nursery in Snohomish, Washington.`;
  const name = title.replace(/ (Apple|Pear|Grape|Fig)$/i, '');
  const copy = description.toLowerCase().includes(name.toLowerCase()) && description.toLowerCase().indexOf(name.toLowerCase()) < 80
    ? description : title + ' — ' + description;
  if (copy.length <= 160) return copy;
  const short = copy.slice(0,159);
  const end = short.lastIndexOf('. ');
  return end > 95 ? short.slice(0,end+1) : short.slice(0,short.lastIndexOf(' ') > 0 ? short.lastIndexOf(' ') : 159).replace(/[,;:.]+$/, '') + '…';
}
