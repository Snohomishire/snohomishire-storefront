import {isScionwoodVariant, scionStockLabel} from '~/lib/scion-inventory';

import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import {useVariantUrl} from '~/lib/variants';

// The badge, price and link must all describe the same option.
function cardVariant(product, collectionHandle) {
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

/**
 * @param {{
 *   product:
 *     | CollectionItemFragment
 *     | ProductItemFragment
 *     | RecommendedProductFragment;
 *   collectionHandle?: string;
 *   loading?: 'eager' | 'lazy';
 * }}
 */
export function ProductItem({product, loading, collectionHandle, scionInventory = {}}) {
  const variant = cardVariant(product, collectionHandle);
  const variantUrl = useVariantUrl(product.handle, variant?.selectedOptions);
  const image = product.featuredImage;
  const isSoldOut = (variant?.availableForSale ?? product.availableForSale) === false;
  const displayPrice = variant?.price ?? product.priceRange.minVariantPrice;
  const stock = ['apple-scions', 'pear-scions'].includes(collectionHandle) &&
    isScionwoodVariant(variant, product, collectionHandle)
    ? scionStockLabel(variant, scionInventory[variant.id])
    : null;
  const label = variant?.title === 'Default Title' ? null : variant?.title;

  return (
    <Link
      className="product-item"
      key={product.id}
      prefetch="intent"
      to={variantUrl}
      style={{
        display: 'block',
        width: '100%',
        maxWidth: '280px',
        textDecoration: 'none',
        color: 'inherit',
      }}
    >
      {image && (
        <div
          style={{
            width: '100%',
            aspectRatio: '1 / 1',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#f8f8f5',
            borderRadius: '8px',
          }}
        >
          {isSoldOut && (
            <span
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                zIndex: 2,
                backgroundColor: '#263b2c',
                color: '#f8f2e4',
                padding: '8px 12px',
                fontFamily: 'Arial, sans-serif',
                fontSize: '11px',
                fontWeight: '700',
                letterSpacing: '1.5px',
                borderRadius: '2px',
                boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
              }}
            >
              {product.handle === 'ivanetti-dahlia-tuber' ? 'COMING SOON' : 'SOLD OUT'}
            </span>
          )}
          <Image
            alt={image.altText || product.title}
            data={image}
            loading={loading}
            sizes="(min-width: 768px) 280px, 45vw"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
            }}
          />
        </div>
      )}

      <h4
        style={{
          fontSize: '16px',
          fontWeight: '600',
          marginTop: '12px',
          marginBottom: '5px',
        }}
      >
        {product.title}
      </h4>

      {stock ? (
        <>
          {label && (
            <small style={{display: 'block', fontSize: '12px', color: '#626b61', marginBottom: '3px'}}>
              {label}
            </small>
          )}
          <div
            className="scion-stock-row"
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: '6px',
              fontSize: '15px',
              lineHeight: 1.35,
            }}
          >
            {displayPrice ? <Money data={displayPrice} /> : <span>Price unavailable</span>}
            <span
              className="scion-stock-count"
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: isSoldOut ? '#626b61' : '#2d6040',
                whiteSpace: 'nowrap',
                textAlign: 'right',
              }}
            >
              {stock}
            </span>
          </div>
        </>
      ) : (
        <small style={{fontSize: '15px'}}>
          {displayPrice ? (
            <>
              {label && `${label} · `}
              <Money data={displayPrice} />
            </>
          ) : (
            <span>Price unavailable</span>
          )}
        </small>
      )}
    </Link>
  );
}

/** @typedef {import('storefrontapi.generated').ProductItemFragment} ProductItemFragment */
/** @typedef {import('storefrontapi.generated').CollectionItemFragment} CollectionItemFragment */
/** @typedef {import('storefrontapi.generated').RecommendedProductFragment} RecommendedProductFragment */
