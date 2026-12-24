import {isScionwoodVariant} from './scion-inventory.js';

const SCION_INVENTORY_QUERY = `#graphql
  query ScionInventory($ids: [ID!]!, $country: CountryCode) @inContext(country: $country) {
    nodes(ids: $ids) {
      ... on ProductVariant {
        id
        quantityAvailable
      }
    }
  }
`;

/** Query inventory separately to keep the catalog working if stock access is unavailable. */
export async function getScionInventory(storefront, variants) {
  const ids = [...new Set(variants.map(variant => variant?.id).filter(Boolean))];
  if (!ids.length) return {};
  try {
    const groups = [];
    for (let i = 0; i < ids.length; i += 100) groups.push(ids.slice(i, i + 100));
    const results = await Promise.all(groups.map(group => storefront.query(SCION_INVENTORY_QUERY, {
      variables: {ids: group},
      cache: storefront.CacheNone(),
    })));
    return Object.fromEntries(results.flatMap(result => result?.nodes ?? [])
      .filter(node => node && Number.isInteger(node.quantityAvailable))
      .map(node => [node.id, node.quantityAvailable]));
  } catch {
    return {};
  }
}

export function collectionScions(products, handle) {
  return products.flatMap(product => (product.variants?.nodes ?? [])
    .filter(variant => isScionwoodVariant(variant, product, handle)));
}

export function productScions(product) {
  const variants = [
    product.selectedOrFirstAvailableVariant,
    ...(product.adjacentVariants ?? []),
    ...(product.options ?? []).flatMap(option => option.optionValues.map(value => value.firstSelectableVariant)),
  ];
  return variants.filter(variant => isScionwoodVariant(variant, product));
}
