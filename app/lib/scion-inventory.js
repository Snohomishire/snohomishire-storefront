// The customer's scionwood selection must not inherit a grafted tree's stock.
export function isScionwoodVariant(variant, product, collectionHandle) {
  if (!variant) return false;
  const values = [variant.title, ...(variant.selectedOptions ?? []).map(option => option.value)];
  if (values.some(value => /\bscion(?:wood|s)?\b/i.test(value ?? ''))) return true;
  // Some scion-only listings have Shopify's single "Default Title" variant.
  if (variant.title !== 'Default Title') return false;
  return /\bscion(?:wood|s)?\b/i.test(product?.title ?? '') ||
    (['apple-scions', 'pear-scions'].includes(collectionHandle) &&
      product?.variants?.nodes?.length === 1);
}

export function scionStockLabel(variant, quantity) {
  if (!variant) return null;
  if (variant.availableForSale === false) return '0 available';
  if (Number.isInteger(quantity) && quantity >= 0) return `${quantity} available`;
  // Untracked stock, backorders, or unavailable inventory permissions should not
  // be misrepresented as a precise count or prevent viewing the product.
  return variant.availableForSale ? 'Available' : null;
}
