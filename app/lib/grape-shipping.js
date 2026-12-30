// Match cutting variants only. Keep the checkout rule in sync when adding grapes.
const grapeIds = new Set([
  'gid://shopify/ProductVariant/67697738973555', // Worden
  'gid://shopify/ProductVariant/67697780719987', // Himrod
  'gid://shopify/ProductVariant/67711385370995', // Vanessa
]);

export const shippingStates =
  'AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');

const restricted = {CA: 'California', ID: 'Idaho', NY: 'New York', OR: 'Oregon'};
export const grapeNotice =
  'We cannot ship grape cuttings to California, Idaho, New York or Oregon.';

export function isGrapeCutting(variant) {
  return grapeIds.has(variant?.id);
}

export function cartHasGrapes(cart) {
  return Boolean(cart?.lines?.nodes?.some((line) => isGrapeCutting(line.merchandise)));
}

export function grapeBlockReason(state) {
  if (!shippingStates.includes(state)) return 'Select your shipping state to continue.';
  if (['AK', 'HI', 'WY'].includes(state)) return 'We do not ship to this state.';
  if (restricted[state]) {
    return `Remove grape cuttings to continue with other items shipping to ${restricted[state]}.`;
  }
  return '';
}
