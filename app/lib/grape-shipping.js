// Match cutting variants only. Keep the checkout rule in sync when adding grapes.
const grapeIds = new Set([
  'gid://shopify/ProductVariant/67697738973555', // Worden
  'gid://shopify/ProductVariant/67697780719987', // Himrod
  'gid://shopify/ProductVariant/67711385370995', // Vanessa
]);

export const grapeNotice =
  'We cannot ship grape cuttings to California, Idaho, New York or Oregon.';

export function isGrapeCutting(variant) {
  return grapeIds.has(variant?.id);
}
