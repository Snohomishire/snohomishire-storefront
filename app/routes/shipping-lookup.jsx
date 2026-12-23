import {data} from 'react-router';
import {lookupZone, cartCategories, shippingOptions, localToday, shippingAttributes} from '~/lib/shipping.server';
import {shippingConfig} from '~/lib/shipping-config';

export async function loader({request, context}) {
  const url = new URL(request.url);
  const entry = lookupZone(url.searchParams.get('zip'));
  if (!entry) return data({error: 'Enter a covered five-digit continental U.S. ZIP code.'}, {status: 400});
  const category = url.searchParams.get('category');
  const types = !shippingConfig.enabled ? [] : url.searchParams.get('cart') === '1'
    ? cartCategories(await context.cart.get())
    : Object.hasOwn(shippingConfig.windows, category) ? [category] : [];
  return data({...entry, dates: shippingOptions(entry.zone, types, localToday()), enabled: shippingConfig.enabled},
    {headers: {'Cache-Control':'no-store'}});
}

export async function action({request, context}) {
  if (!shippingConfig.enabled) return data({error:'Shipping date selection is not open.'}, {status: 403});
  const input = await request.formData();
  const entry = lookupZone(input.get('zip'));
  const date = String(input.get('date') ?? '');
  const cart = await context.cart.get();
  const types = cartCategories(cart);
  if (!entry || !shippingOptions(entry.zone, types, localToday()).some(option => option.date === date)) {
    return data({error:'Choose an available Monday for your shipping ZIP and cart.'}, {status: 400});
  }
  const result = await context.cart.updateAttributes(shippingAttributes(cart.attributes, entry, date, types));
  if (result.errors?.length || !result.cart?.id) return data({error:'Unable to save the shipping date. Please try again.'}, {status: 502});
  return data({saved: true, ...entry, date}, {headers: context.cart.setCartId(result.cart.id)});
}
