
import {Link} from 'react-router';
import {Image, Money} from '@shopify/hydrogen';
import {useVariantUrl} from '~/lib/variants';

/**
 * @param {{
 *   product:
 *     | CollectionItemFragment
 *     | ProductItemFragment
 *     | RecommendedProductFragment;
 *   loading?: 'eager' | 'lazy';
 * }}
 */
export function ProductItem({product, loading, collectionHandle}) {
  const variantUrl = useVariantUrl(product.handle);

  const image = product.featuredImage;

  const isTreeCollection =
    collectionHandle === 'grafted-apple-trees';

  const isHistoricCollection =
    collectionHandle === 'historic-black-rock-commercial-orchard';

  const isScionCollection =
    collectionHandle === 'apple-scions';

  const isCuttingCollection =
    ['grape-cuttings', 'fig-cuttings'].includes(collectionHandle);

  const showStartingAt =
    isTreeCollection ||
    isHistoricCollection ||
    isScionCollection ||
    isCuttingCollection;

  const scionVariants = (product.variants?.nodes || [])
    .filter(variant =>
      variant.selectedOptions.some(option =>
        /^scionwood$/i.test(option.value.trim())
      )
    )
    .sort((a, b) =>
      Number(a.price.amount) - Number(b.price.amount)
    );

  const treeVariants = (product.variants?.nodes || [])
    .filter(variant =>
      variant.selectedOptions.some(option =>
        /^(dwarf|semi[- ]?dwarf) tree$/i.test(option.value.trim())
      )
    )
    .sort((a, b) =>
      Number(a.price.amount) - Number(b.price.amount)
    );

  const historicVariants = (product.variants?.nodes || [])
    .filter(variant =>
      variant.selectedOptions.some(option =>
        /^(scionwood|dwarf tree|semi[- ]?dwarf tree)$/i
          .test(option.value.trim())
      )
    )
    .sort((a, b) =>
      Number(a.price.amount) - Number(b.price.amount)
    );

  const relevantVariants = isTreeCollection
    ? treeVariants
    : isScionCollection
    ? scionVariants
    : isHistoricCollection
    ? historicVariants
    : null;

  const isSoldOut = relevantVariants !== null
    ? relevantVariants.length > 0 &&
      relevantVariants.every(v => v.availableForSale === false)
    : product.availableForSale === false;

  const displayPrice = isScionCollection
    ? scionVariants[0]?.price
    : isHistoricCollection
    ? historicVariants[0]?.price
    : isTreeCollection
    ? treeVariants[0]?.price
    : product.priceRange.minVariantPrice;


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

      <small style={{fontSize: '15px'}}>
        {displayPrice ? (
          <>
            {showStartingAt && 'Starting at '}
            <Money data={displayPrice} />
          </>
        ) : (
          <span>{isTreeCollection ? 'Tree price unavailable' : 'Price unavailable'}</span>
        )}
      </small>
    </Link>
  );
}

/** @typedef {import('storefrontapi.generated').ProductItemFragment} ProductItemFragment */
/** @typedef {import('storefrontapi.generated').CollectionItemFragment} CollectionItemFragment */
/** @typedef {import('storefrontapi.generated').RecommendedProductFragment} RecommendedProductFragment */
