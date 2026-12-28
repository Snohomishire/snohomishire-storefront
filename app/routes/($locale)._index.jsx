import {shopMenuMarkup} from '~/components/NurseryLinks';
import {useLoaderData} from 'react-router';
import {useEffect, useState} from 'react';


export const meta = () => {
  const title = 'Snohomishire | Heirloom Fruit Trees, Scionwood & Dahlia Tubers';
  const description = 'Explore heirloom apple and pear scionwood, grafted apple trees, grape and fig cuttings, and dahlia tubers from our family nursery in Snohomish, Washington.';
  const image = 'https://snohomishire.com/images/snohomishire-no-tagline.webp';
  return [
    {title},
    {name: 'description', content: description},
    {property: 'og:type', content: 'website'},
    {property: 'og:site_name', content: 'Snohomishire'},
    {property: 'og:url', content: 'https://snohomishire.com/'},
    {property: 'og:title', content: title},
    {property: 'og:description', content: description},
    {property: 'og:image', content: image},
    {property: 'og:image:type', content: 'image/webp'},
    {property: 'og:image:width', content: '900'},
    {property: 'og:image:height', content: '463'},
    {property: 'og:image:alt', content: 'Snohomishire apple and Mount Rainier logo'},
    {name: 'twitter:card', content: 'summary_large_image'},
    {name: 'twitter:title', content: title},
    {name: 'twitter:description', content: description},
    {name: 'twitter:image', content: image},
  ];
};

// Faithful visual recreation of the supplied original HTML design.
// Static content only: no demo cart, invented prices, or fake newsletter signup.
const originalHomepageMarkup = "<div class=\"announcement\">PLANT A TREE. GROW A LEGACY.<span class=\"announcement-separator\" aria-hidden=\"true\">◆</span>EST. IN THE PACIFIC NORTHWEST</div><header class=\"nav\">\n<a aria-label=\"Snohomishire home\" class=\"brand brand-image\" href=\"/\"><img alt=\"Snohomishire logo featuring Mount Rainier\" width=\"140\" height=\"140\" style=\"width:140px;height:140px;object-fit:contain;\" src=\"/images/snohomishire-no-tagline.webp\"/><span class=\"brand-pronunciation\">(snoh-HOH-mih-shyre)</span></a>\n<nav class=\"navlinks\"><details name=\"nursery-nav\" class=\"nursery-shop-menu\"><summary>Shop Now</summary><div><a href=\"/shop/scionwood\">Scionwood</a><a href=\"/shop/grafted-trees\">Grafted Trees</a><a href=\"/shop/cuttings\">Cuttings</a><a href=\"/collections/dahlia-tubers\">Dahlia Tubers</a></div></details><details name=\"nursery-nav\" class=\"nursery-shop-menu nursery-guides\"><summary>Growing Guides</summary><div><a href=\"/growing-guide/sunlight-and-soil\">Growing Apples</a><a href=\"/growing-guide/pear-planting\">Growing Pears</a><a href=\"/growing-guide/dahlia-planting\">Growing Dahlias</a><a href=\"/growing-guide/table-grapes\">Growing American Table Grapes</a><a href=\"#growing-guide\">All guides</a></div></details><a href=\"/about-us\">About us</a><a href=\"#contact\">Contact Us</a></nav>\n\n</header><main>\n<section class=\"hero\">\n<div class=\"hero-copy\"><div class=\"eyebrow\">THE GOOD LIFE, GROWN AT HOME</div><h1>A little wild.<br/>A little heirloom.<br/><em>Entirely yours.</em></h1><p>The best fruit doesn't come from a grocery store. It comes from your own backyard, picked at just the right moment, with a story worth sharing.</p><div><a class=\"button\" href=\"#shop\">Explore the Store <span aria-hidden=\"true\">↗</span></a></div></div>\n<div aria-label=\"Espalier apple tree with multiple apple varieties\" class=\"hero-art\" style=\"background-image:url(/images/espalier-apple-tree.png?v=2);background-size:cover;background-position:center;\"><div class=\"sun\" style=\"display:none\"></div><div class=\"tree\" style=\"display:none\"><div class=\"branch\"></div><div class=\"branch b2\"></div><div class=\"canopy c1\"></div><div class=\"canopy c2\"></div><div class=\"canopy c3\"></div><i class=\"fruit f1\"></i><i class=\"fruit f2\"></i><i class=\"fruit f3\"></i><i class=\"fruit f4\"></i><div class=\"trunk\"></div></div></div>\n</section>\n<section class=\"intro nursery-philosophy\"><div class=\"eyebrow\">The Snohomishire Philosophy</div><svg viewBox=\"0 0 90 38\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.45\"><path d=\"M5 28Q39 32 76 6M23 28Q16 25 12 13Q25 14 27 27M32 26Q41 16 40 6Q28 12 32 26M43 22Q53 22 60 30Q48 31 43 22M52 19Q48 8 60 2Q62 12 52 19M64 13Q77 17 85 8Q72 6 64 13M22 29Q31 38 40 33Q32 27 22 29\"/></svg><h2>Grow something worth remembering.</h2><p>From the first apple picked in your backyard to the last dahlia of summer, we believe the best gardens are filled with stories. We grow and share exceptional varieties that bring flavor, beauty, and a little history to your home.</p><a class=\"story-link\" href=\"/about-us\">Discover Our Story <span aria-hidden=\"true\">→</span></a><ul class=\"nursery-values\"><li><svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.45\"><path d=\"M24 15C3 4 4 35 17 42Q21 44 24 41Q29 44 33 41C45 31 44 5 24 15ZM24 17Q25 9 20 4M25 12Q28 3 39 5Q35 13 25 12M15 18Q10 22 14 31M19 16Q24 20 29 16\"/></svg>Heritage Varieties</li><li><svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.45\"><path d=\"M24 37Q27 21 14 16M23 27Q27 16 37 11M24 24Q25 9 43 6Q43 23 24 24M22 25Q5 27 5 11Q20 12 22 25M5 40Q23 32 43 40M15 42Q24 39 31 42\"/></svg>Family Grown</li><li><svg viewBox=\"0 0 48 48\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.45\"><path transform=\"rotate(0 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(30 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(60 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(90 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(120 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(150 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(180 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(210 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(240 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(270 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(300 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><path transform=\"rotate(330 24 24)\" d=\"M21 15Q19 9 24 3Q29 9 27 15M24 12V8\"/><circle cx=\"24\" cy=\"24\" r=\"9\"/><circle cx=\"24\" cy=\"24\" r=\"4\"/></svg>Pacific Northwest Roots</li></ul></section>\n<section class=\"shop\" id=\"shop\">\n<div class=\"section-head\"><div><div class=\"eyebrow\">EXPLORE OUR COLLECTIONS</div><h2>Discover your next favorite variety</h2></div><p>Browse grafted apple trees, apple and pear scionwood, and grape and fig cuttings. Select a variety to check seasonal availability.</p></div>\n\n<div class=\"grid\" id=\"products\">\n\n\n\n<article class=\"product\"><div class=\"product-art\"></div><div class=\"product-body\"><h3>Grafted Apple Trees</h3><p>Grafted apple trees for home gardens and small orchards.</p></div></article><article class=\"product\"><div class=\"product-art\"></div><div class=\"product-body\"><h3><a href=\"/collections/apple-scions\" style=\"color:inherit;text-decoration:none;\">Apple Scionwood</a></h3><p>Scionwood to add new varieties to your home orchard.</p></div></article><article class=\"product\"><div class=\"product-art\"></div><div class=\"product-body\"><h3>Pear Scionwood</h3><p>Explore European and Asian pear varieties and grow something special in your own orchard.</p></div></article><article class=\"product\"><div class=\"product-art\"></div><div class=\"product-body\"><h3>Grape Cuttings</h3><p>Cuttings for growing grapevines at home.</p></div></article><article class=\"product\"><div class=\"product-art\"></div><div class=\"product-body\"><h3>Fig Cuttings</h3><p>Cuttings for growing figs in your garden.</p></div></article></div>\n</section>\n<section class=\"dahlia-shop\" id=\"dahlias\">\n  \n<div class=\"dahlia-shop-art dahlia-photo-trio\"><img src=\"/images/dahlias/dahlia-coral.webp\" alt=\"Coral-red dahlia\" loading=\"lazy\"/><img src=\"https://cdn.shopify.com/s/files/1/1032/1520/2675/files/1_IMG_5483.jpg?v=1797807948&width=1000\" alt=\"Blush pink Café au Lait dahlia\" loading=\"lazy\"/><img src=\"/images/dahlias/dahlia-pink-yellow.webp\" alt=\"Pink and yellow dahlias\" loading=\"lazy\"/></div>\n\n  <div class=\"dahlia-shop-copy\">\n    <div class=\"eyebrow\">OUR DAHLIA COLLECTION</div>\n    <h2>Grow something beautiful.</h2>\n    <p><em>A little color. A little wonder.\n    A garden full of possibilities.</em></p>\n    <h3>Dahlia Tubers</h3>\n    <p>Discover extraordinary dahlias, from elegant\n    ball-shaped blooms to dramatic dinnerplate and\n    fringed varieties. Bring lasting color to your\n    garden and fresh flowers into your home.</p>\n    <a class=\"button outline\" href=\"/collections/dahlia-tubers\">Browse Dahlia Tubers ↗</a><br />\n    <a class=\"dahlia-guide-link\"\n       href=\"/growing-guide/dahlia-planting\">\n       Explore our dahlia growing guide ↗\n    </a>\n  </div>\n</section>\n<section class=\"story\" id=\"our-way\"><div class=\"story-visual\" role=\"img\" aria-label=\"Apple growing at Black Rock orchard\" style=\"background-image:url(/images/black-rock/striped-apple.webp);background-size:cover;background-position:center;\"></div><div class=\"story-copy\"><div class=\"eyebrow\">OUR HERITAGE · ROOTED IN HISTORY</div><h2>Black Rock Commercial Orchard</h2><p><em>Some roots run deeper than others.</em></p><p>Overlooking Lake Coeur d’Alene, Idaho, Black Rock Commercial Orchard holds more than a century of fruit-growing history.</p><p>Today, our family is rediscovering and restoring the orchard, identifying forgotten fruit varieties and preserving its living legacy for future generations.</p><p>This passion for extraordinary fruit, preservation, and discovery is at the heart of Snohomishire.</p><a class=\"button outline\" href=\"/historic-black-rock-commercial-orchard\">Explore the Black Rock Story ↗</a></div></section>\n\n\n<section class=\"sno-guide-index\" id=\"growing-guide\"><div class=\"sno-guide-heading\"><div class=\"eyebrow\">THE SNOHOMISHIRE GROWING GUIDE</div><h2>Good things take growing.</h2><p>From your first graft to your first bouquet, a little knowledge goes a long way.</p></div><div class=\"sno-guide-groups\"><article class=\"sno-guide-card\"><img src=\"/images/growing-guide/sunlight.webp\" alt=\"Growing Apples watercolor illustration\" loading=\"lazy\"/><div class=\"sno-guide-card-body\"><h3>Growing Apples</h3><ul><li><a href=\"/growing-guide/sunlight-and-soil\">Sunlight &amp; Soil<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/pollination\">Pollination<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/harvest-window\">Harvest Window<span aria-hidden=\"true\">↗</span></a></li></ul></div></article><article class=\"sno-guide-card\"><img src=\"/images/growing-guide/pear-sunlight.webp\" alt=\"Growing Pears watercolor illustration\" loading=\"lazy\"/><div class=\"sno-guide-card-body\"><h3>Growing Pears</h3><ul><li><a href=\"/growing-guide/pear-planting\">Planting &amp; Rootstocks<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/pear-pollination\">Pollination &amp; Compatibility<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/pear-harvest\">Harvest &amp; Ripening<span aria-hidden=\"true\">↗</span></a></li></ul></div></article><article class=\"sno-guide-card grape-guide-card\"><div class=\"grape-plate\" role=\"img\" aria-label=\"Watercolor of a blue grape cluster on the vine\"></div><div class=\"sno-guide-card-body\"><h3>Growing Grapes</h3><ul><li><a href=\"/growing-guide/table-grapes\">Planting &amp; Rooting<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/grape-pruning\">Training &amp; Pruning<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/grape-harvest\">Summer Care &amp; Harvest<span aria-hidden=\"true\">↗</span></a></li></ul></div></article><article class=\"sno-guide-card\"><img src=\"/images/growing-guide/dahlia-sunlight.webp\" alt=\"Growing Dahlias watercolor illustration\" loading=\"lazy\"/><div class=\"sno-guide-card-body\"><h3>Growing Dahlias</h3><ul><li><a href=\"/growing-guide/dahlia-planting\">Planting &amp; Soil<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/dahlia-care\">Growing &amp; Flower Care<span aria-hidden=\"true\">↗</span></a></li><li><a href=\"/growing-guide/dahlia-storage\">Dividing &amp; Winter Storage<span aria-hidden=\"true\">↗</span></a></li></ul></div></article></div></section>\n<section class=\"newsletter\" id=\"contact\" style=\"scroll-margin-top:140px;\">\n<div class=\"eyebrow\">GET IN TOUCH</div>\n<h2>We'd love to hear from you.</h2>\n<p>Have questions about our fruit trees, scionwood, grafting, or an order? We're happy to help.</p>\n\n<form class=\"nursery-contact-form\" action=\"https://formspree.io/f/xljngrwk\" method=\"POST\">\n\n<div class=\"contact-name-row\">\n<label>First name *\n<input type=\"text\" name=\"first_name\" autocomplete=\"given-name\" required>\n</label>\n<label>Last name *\n<input type=\"text\" name=\"last_name\" autocomplete=\"family-name\" required>\n</label>\n</div>\n\n<label>Email address *\n<input type=\"email\" name=\"email\" autocomplete=\"email\" required>\n</label>\n\n<label>Subject\n<select name=\"subject\">\n<option>General inquiry</option>\n<option>Fruit tree questions</option>\n<option>Scionwood and grafting</option>\n<option>Order assistance</option>\n<option>Shipping questions</option>\n<option>Historic Black Rock Commercial Orchard</option>\n<option>Other</option>\n</select>\n</label>\n\n<label>Message *\n<textarea name=\"message\" rows=\"6\" placeholder=\"How can we help?\" required></textarea>\n</label>\n\n<input type=\"text\" name=\"_gotcha\" style=\"display:none\" tabindex=\"-1\" autocomplete=\"off\">\n\n<button type=\"submit\" class=\"contact-submit\">Send Message</button>\n</form>\n\n<div class=\"contact-alternative\">\n<p>Prefer to email us directly?</p>\n<a class=\"contact-email-button\" href=\"mailto:snohomishire@gmail.com\">Email Us ↗</a>\n</div>\n\n<div class=\"contact-location\">\n<p>Snohomish, Washington</p>\n<p>Shipping throughout the continental United States.</p>\n</div>\n</section>\n</main>";


const COLLECTIONS = [
  {handle: 'grafted-apple-trees', title: 'Grafted Apple Trees'},
  {handle: 'apple-scions', title: 'Apple Scionwood'},
  {handle: 'pear-scions', title: 'Pear Scionwood'},
  {handle: 'grape-cuttings', title: 'Grape Cuttings'},
  {handle: 'fig-cuttings', title: 'Fig Cuttings'},
  {
    handle: 'historic-black-rock-commercial-orchard',
    title: 'Historic Black Rock Commercial Orchard Varieties',
  },
];

const HOMEPAGE_COLLECTION_QUERY = `#graphql
  query HomepageCollectionImages {
    collections(first: 250) {
      nodes {
        handle
        image {
          url(transform: {maxWidth: 1000})
        }
      }
    }
  }
`;

export async function loader({context}) {
  const result = await context.storefront.query(HOMEPAGE_COLLECTION_QUERY);
  const images = {};

  for (const collection of result?.collections?.nodes || []) {
    if (collection.image?.url) {
      images[collection.handle] = collection.image.url;
    }
  }

  return {images};
}


const COLLECTION_SLIDER_CSS = `

  /* SNOHOMISHIRE_IMAGE_CONTAINMENT_V1 */
  .snohomishire-original #products .product-art {
    overflow: hidden;
  }

  .snohomishire-original #products .product-art > img {
    width: 100% !important;
    height: 100% !important;
    max-width: 100%;
    max-height: 100%;
    object-fit: cover !important;
    display: block;
  }


  /* SNOHOMISHIRE_CLEAN_CAROUSEL_V1 */

  /* Collection cards */
  .snohomishire-original #products {
    display: flex !important;
    gap: 22px;
    overflow-x: auto !important;
    overflow-y: hidden;
    scroll-snap-type: none !important;
    scroll-behavior: smooth;
    overscroll-behavior-x: contain;
    padding-bottom: 14px;
    scrollbar-width: none;
  }

  .snohomishire-original #products::-webkit-scrollbar {
    display: none;
  }

  .snohomishire-original #products > .product {
    display: block !important;
    flex: 0 0 calc((100% - 44px) / 3) !important;
    min-width: 0;
    box-sizing: border-box;
    outline: none;
    cursor: pointer;
    transition:
      box-shadow 250ms ease,
      background-color 250ms ease;
  }

  /* Moving selection highlight */
  .snohomishire-original #products > .product.collection-selected {
    box-shadow: inset 0 0 0 3px #60784c;
    background-color: rgba(112, 141, 83, 0.06);
  }

  .snohomishire-original #products > .product:focus-visible {
    outline: 3px solid #55734c;
    outline-offset: -3px;
  }

  /* Navigation */
  .snohomishire-original .collection-slider-bottom {
    display: flex !important;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 12px;
    width: 100%;
    margin-top: 24px;
  }

  .snohomishire-original .collection-slider-bottom > .collection-slider-arrow {
    flex: 0 0 40px;
    width: 40px;
    height: 40px;
    margin: 0;
  }

  .snohomishire-original .collection-slider-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid currentColor;
    border-radius: 50%;
    background: transparent;
    color: inherit;
    font-size: 24px;
    cursor: pointer;
  }

  .snohomishire-original .collection-slider-arrow:hover {
    background: rgba(100, 110, 70, 0.12);
  }

  /* Navigation dots */
  .snohomishire-original .collection-slider-dots {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }

  .snohomishire-original .collection-slider-dot {
    width: 9px;
    height: 9px;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background: #c8c7b9;
    cursor: pointer;
    transition: background 0.2s, transform 0.2s;
  }

  .snohomishire-original .collection-slider-dot[aria-current="true"] {
    background: #60784c;
    transform: scale(1.35);
  }

  /* Tablet: two cards */
  @media (max-width: 900px) {
    .snohomishire-original #products > .product {
      flex: 0 0 calc((100% - 22px) / 2) !important;
    }
  }

  /* Mobile: one card with a preview of the next */
  @media (max-width: 600px) {
    .snohomishire-original #products > .product {
      flex: 0 0 85% !important;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .snohomishire-original #products {
      scroll-behavior: auto;
    }

    .snohomishire-original #products > .product {
      transition: none;
    }
  }
`;

export default function Homepage() {
  const {images} = useLoaderData();

  let markup = originalHomepageMarkup.replace(
    /(<details[^>]*class="nursery-shop-menu"[^>]*><summary>Shop Now<\/summary>)<div>.*?<\/div>(<\/details>)/,
    (_, start, end) => start + shopMenuMarkup() + end,
  );

  const cards = markup.split('<article class="product">');

  for (let index = 0; index < COLLECTIONS.length - 1; index++) {
    const collection = COLLECTIONS[index];
    const imageUrl = {"grafted-apple-trees":"https://cdn.shopify.com/s/files/1/1032/1520/2675/files/black_rock_beauty_on_tree.jpg?v=1793578079&width=1000","apple-scions":"https://cdn.shopify.com/s/files/1/1032/1520/2675/files/075D18D6-24B6-4B04-BA25-13EE61B5BDC9.heic?v=1793762408&width=1000&height=1000&crop=center","grape-cuttings":"https://cdn.shopify.com/s/files/1/1032/1520/2675/files/IMG_5736.jpg?v=1796180861&width=1000"}[collection.handle] || images[collection.handle] ||
      (collection.handle === 'pear-scions'
        ? '/images/growing-guide/pear-sunlight.webp'
        : undefined);

    if (imageUrl && cards[index + 1]) {
      cards[index + 1] = cards[index + 1].replace(
        '<div class="product-art">',
        '<div class="product-art">' +
          '<img src="' + imageUrl + '" alt="' + collection.title + '" ' +
          'style="width:100%;height:100%;object-fit:cover;display:block;" />'
      );
    }
  }

  markup = cards.join('<article class="product">');

  const fifth = COLLECTIONS.find(c => c.handle === 'historic-black-rock-commercial-orchard');
  const fifthImage = '/images/black-rock/black-rock-lithograph-straightened.webp';

  const fifthCard =
    '<article class="product">' +
      '<div class="product-art">' +
        (fifthImage
          ? '<img src="' + fifthImage + '" alt="' + fifth.title + '" ' +
            'style="width:100%;height:100%;object-fit:cover;display:block;" />'
          : '') +
        '' +
      '</div>' +
      '<div class="product-body">' +
        '<h3>' + fifth.title + '</h3>' +
        '<p>Preserve the past and grow your own piece of Black Rock\'s living history.</p>' +
      '</div>' +
    '</article>';

  const gridEnd = '</div>\n</section>\n<section class="dahlia-shop"';

  if (markup.includes(gridEnd)) {
    markup = markup.replace(
      gridEnd,
      fifthCard + gridEnd
    );
  }

  for (const collection of COLLECTIONS) {
    const url = '/collections/' + collection.handle;
    const escapedTitle = collection.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    markup = markup.replace(
      new RegExp('<h3>(?:<a[^>]*>)?' + escapedTitle + '(?:</a>)?</h3>'),
      '<h3><a href="' + url +
        '" style="color:inherit;text-decoration:none;">' +
        collection.title + '</a></h3>'
    );
  }


  // Give every collection card a full-card link while preserving its design.

  // SNOHOMISHIRE_SLIDER_DOTS_V1
  const dotButtons = COLLECTIONS.map((collection, index) =>
    '<button type="button" class="collection-slider-dot" ' +
    'data-slider-dot="' + index + '" ' +
    'aria-label="Show ' + collection.title + '" ' +
    'aria-current="' + (index === 0 ? 'true' : 'false') + '">' +
    '</button>'
  ).join('');

  const navigationMarkup =
    '<div class="collection-slider-bottom">' +
      '<button type="button" class="collection-slider-arrow" ' +
        'data-slider-direction="previous" aria-label="Previous collections">' +
        '&#8592;</button>' +
      '<div class="collection-slider-dots" aria-label="Collection navigation">' +
        dotButtons +
      '</div>' +
      '<button type="button" class="collection-slider-arrow" ' +
        'data-slider-direction="next" aria-label="Next collections">' +
        '&#8594;</button>' +
    '</div>';

  const sliderEnd = '</div>\n</section>\n<section class="dahlia-shop"';

  if (markup.includes(sliderEnd)) {
    markup = markup.replace(
      sliderEnd,
      '</div>' + navigationMarkup + '\n</section>\n<section class="dahlia-shop"'
    );
  }

  for (const collection of COLLECTIONS) {
    const title = collection.title;
    const url = '/collections/' + collection.handle;
    const titlePosition = markup.indexOf('<h3>', markup.indexOf('id="products"'));

    // Locate this card by its collection heading.
    const headingStart = markup.indexOf(title, markup.indexOf('id="products"'));
    if (headingStart < 0) continue;

    const articleStart = markup.lastIndexOf('<article class="product">', headingStart);
    const articleEnd = markup.indexOf('</article>', headingStart);

    if (articleStart < 0 || articleEnd < 0) continue;

    const article = markup.slice(articleStart, articleEnd + 10);

    const updatedArticle = article.replace(
      '<article class="product">',
      '<article class="product" data-collection-url="' + url +
        '" tabindex="0" role="link" aria-label="Shop ' + title + '">'
    );

    markup = markup.slice(0, articleStart) +
      updatedArticle +
      markup.slice(articleEnd + 10);
  }



  // SNOHOMISHIRE_FIVE_POSITION_NAV_V1
  const [activeCollection, setActiveCollection] = useState(0);


  // SNOHOMISHIRE_CENTERED_CAROUSEL_V2

  // SNOHOMISHIRE_MOVING_HIGHLIGHT_V1
  useEffect(() => {
    const current = () => document.querySelector('.snohomishire-original .nursery-shop-menu[open]');
    function dismiss(event) {
      const menu = current();
      if (!menu) return;
      const link = event.target.closest('a[href="#shop"], a[href="#dahlias"]');
      if (event.type === 'click' && link && menu.contains(link) &&
          !event.defaultPrevented && event.button === 0 &&
          !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
        const hash = link.hash;
        const section = document.getElementById(hash.slice(1));
        if (!section) return;
        event.preventDefault();
        menu.open = false;
        if (location.hash !== hash) {
          history.pushState(history.state, '', hash);
        }
        requestAnimationFrame(() => {
          if (!section.isConnected) return;
          const nav = document.querySelector('.snohomishire-original header.nav');
          const header = document.querySelector('header.header');
          const stickyHeight = (element) =>
            element && ['sticky', 'fixed'].includes(getComputedStyle(element).position)
              ? element.getBoundingClientRect().height : 0;
          const offset = Math.max(stickyHeight(nav), stickyHeight(header)) + 12;
          section.setAttribute('tabindex', '-1');
          section.focus({preventScroll: true});
          window.scrollTo({
            top: window.scrollY + section.getBoundingClientRect().top - offset,
            behavior: 'instant',
          });
        });
        return;
      }
      if (!menu.contains(event.target) || (event.type === 'click' && event.target.closest('a'))) {
        menu.open = false;
      }
    }
    function escapeMenu(event) {
      const menu = current();
      if (menu && event.key === 'Escape') {
        menu.open = false;
        menu.querySelector('summary').focus();
      }
    }
    document.addEventListener('click', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escapeMenu);
    return () => {
      document.removeEventListener('click', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escapeMenu);
    };
  }, []);

  useEffect(() => {
    const root = document.querySelector('.snohomishire-original');
    const grid = root?.querySelector('#products');
    if (!grid) return;

    const cards = [...grid.querySelectorAll('.product')];

    cards.forEach((card, index) => {
      card.classList.toggle(
        'collection-selected',
        index === activeCollection
      );
    });

    root.querySelectorAll('.collection-slider-dot').forEach((dot, index) => {
      dot.setAttribute(
        'aria-current',
        index === activeCollection ? 'true' : 'false'
      );
    });

    const selectedCard = cards[activeCollection];
    if (selectedCard) {
      const cardLeft = selectedCard.offsetLeft - cards[0].offsetLeft;
      const cardRight = cardLeft + selectedCard.offsetWidth;
      const viewLeft = grid.scrollLeft;
      const viewRight = viewLeft + grid.clientWidth;

      if (cardLeft < viewLeft) {
        grid.scrollTo({left: cardLeft, behavior: 'smooth'});
      } else if (cardRight > viewRight) {
        grid.scrollTo({
          left: cardRight - grid.clientWidth,
          behavior: 'smooth',
        });
      }
    }
  }, [activeCollection]);

  const navigateToCollection = (grid, index) => {
    if (!grid) return;
    const total = COLLECTIONS.length;
    setActiveCollection(((index % total) + total) % total);
  };

  const handleSliderClick = (event) => {


    const grid = event.currentTarget.querySelector('#products');

    const dot = event.target.closest('[data-slider-dot]');
    if (dot && grid) {
      navigateToCollection(grid, Number(dot.dataset.sliderDot));
      return;
    }

    const button = event.target.closest('[data-slider-direction]');
    if (button && grid) {
      const direction = button.dataset.sliderDirection === 'next' ? 1 : -1;
      navigateToCollection(grid, activeCollection + direction);
      return;
    }

    const card = event.target.closest('[data-collection-url]');
    if (card && !event.target.closest('a, button')) {
      window.location.assign(card.dataset.collectionUrl);
    }
  };

  const handleSliderKeyDown = (event) => {
    const card = event.target.closest('[data-collection-url]');
    if (card && event.target === card &&
        (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      window.location.assign(card.dataset.collectionUrl);
    }
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: COLLECTION_SLIDER_CSS}} />
    <div
      className="snohomishire-original"
      onClick={handleSliderClick}
      onKeyDown={handleSliderKeyDown}
      dangerouslySetInnerHTML={{__html: markup}}
    />
    </>
  );
}
