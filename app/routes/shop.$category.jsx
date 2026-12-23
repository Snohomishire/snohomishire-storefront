import {Link, useLoaderData} from 'react-router';

// Use the nursery's existing storefront photographs and growing-guide imagery.
// Collection links continue to resolve directly to the existing Shopify catalog.
const images = {
  apple: '/images/willow-king-sunlit.webp',
  redApple: 'https://cdn.shopify.com/s/files/1/1032/1520/2675/files/075D18D6-24B6-4B04-BA25-13EE61B5BDC9.heic?v=1793762408&width=1000&height=1000&crop=center',
  pear: 'https://cdn.shopify.com/s/files/1/1032/1520/2675/collections/IMG_0145_17bdbaa6-ebc4-43df-84b9-2c9f8c14b736_1000x.png?v=1797806759',
  trees: 'https://cdn.shopify.com/s/files/1/1032/1520/2675/files/black_rock_beauty_on_tree.jpg?v=1793578079&width=1000',
  espalier: '/images/espalier-apple-tree.png',
  grapes: 'https://cdn.shopify.com/s/files/1/1032/1520/2675/files/IMG_5736.jpg?v=1796180861&width=1000',
  figs: 'https://cdn.shopify.com/s/files/1/1032/1520/2675/collections/snohomishire-fig-cuttings-cropped_1000x.png?v=1793764444',
  grapeGuide: '/images/growing-guide/grape-backyard-high-wire.webp',
};

const categories = {
  scionwood: {
    title: 'Scionwood',
    headline: 'Graft a little more variety.',
    description: 'Explore heirloom and distinctive apple and pear varieties. Graft scionwood onto compatible rootstock or an existing tree and grow a collection of your own.',
    hero: images.apple,
    heroAlt: 'A ripening apple among sunlit orchard leaves',
    tone: 'scion',
    links: [
      {title:'Apple Scionwood', handle:'apple-scions', image:images.redApple, alt:'A red-fleshed apple cut open', description:'Discover heirloom, red-fleshed and unusual apple varieties to graft into your orchard.'},
      {title:'Pear Scionwood', handle:'pear-scions', image:images.pear, alt:'A rosy pear ripening on a branch', description:'Explore European and Asian pears, from familiar favorites to less common varieties.'},
    ],
    noteTitle: 'A small piece of wood. A whole new variety.',
    note: 'Each quantity of one is one piece of scionwood, typically 8–10 inches long unless otherwise specified. Scionwood is for grafting and is not a rooted tree.',
    guide: {title:'Scionwood storage & grafting FAQ', path:'/faq'},
  },
  'grafted-trees': {
    title: 'Grafted Trees',
    headline: 'Plant a tree. Grow a legacy.',
    description: 'Bring a little orchard into your own backyard. Explore grafted apple trees and choose a variety and available rootstock suited to your growing space.',
    hero: images.espalier,
    heroAlt: 'A fruiting apple tree trained along horizontal branches',
    tone: 'trees',
    links: [
      {title:'Grafted Apple Trees', handle:'grafted-apple-trees', image:images.trees, alt:'Rosy apples ripening among green leaves', description:'Discover distinctive varieties and available dwarf or semi-dwarf tree options, ready for planting.'},
    ],
    noteTitle: 'Make room for your orchard.',
    note: 'Consider sunlight, drainage, mature tree size and compatible pollination partners when choosing a tree. Grafted trees are the option for gardeners who prefer not to graft their own.',
    guide: {title:'Apple growing guide', path:'/growing-guide/sunlight-and-soil'},
  },
  cuttings: {
    title: 'Cuttings',
    headline: 'Grow something from a cutting.',
    description: 'Start a grapevine or fig of your own. Explore cuttings for home propagation and give your garden a new place to grow.',
    hero: images.grapes,
    heroAlt: 'Clusters of purple table grapes growing on a leafy vine',
    tone: 'cuttings',
    links: [
      {title:'Grape Cuttings', handle:'grape-cuttings', image:images.grapeGuide, alt:'Illustration of grapevines trained along a backyard trellis', description:'Explore American table grapes and find varieties for your own backyard vine.'},
      {title:'Fig Cuttings', handle:'fig-cuttings', image:images.figs, alt:'A bundle of dormant fig cuttings', description:'Choose fig cuttings to root and grow at home.'},
    ],
    noteTitle: 'From cutting to garden.',
    note: 'Each quantity of one represents one cutting. Cuttings are unrooted and are intended for propagation.',
    guide: {title:'American table grape growing guide', path:'/growing-guide/table-grapes'},
  },
};

export function loader({params}) {
  const category = Object.hasOwn(categories, params.category) ? categories[params.category] : null;
  if (!category) throw new Response('Not found', {status:404});
  return category;
}

export const meta = ({data}) => [
  {title: (data?.title || 'Shop') + ' | Snohomishire'},
  ...(data?.description ? [{name:'description', content:data.description}] : []),
];

export default function ShopCategory() {
  const {title, headline, description, hero, heroAlt, tone, links, noteTitle, note, guide} = useLoaderData();
  return (
    <article className={'orchard-category orchard-category--' + tone}>
      <nav className="orchard-category-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/collections">Shop</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
      </nav>
      <div className="orchard-category-hero">
        <div className="orchard-category-copy">
          <h1>{title}</h1>
          <p className="orchard-category-headline">{headline}</p>
          <p className="orchard-category-description">{description}</p>
          <a className="orchard-category-button" href="#category-collections">Explore {title.toLowerCase()} <span aria-hidden="true">↓</span></a>
        </div>
        <div className="orchard-category-hero-image">
          <img src={hero} alt={heroAlt} fetchPriority="high" width="1000" height="720" />
        </div>
      </div>
      <div className="orchard-category-content" id="category-collections">
        <h2>Shop {title.toLowerCase()}</h2>
        <div className={'orchard-category-grid' + (links.length === 1 ? ' orchard-category-grid--single':'')}>
          {links.map(item => (
            <Link key={item.handle} to={'/collections/' + item.handle} prefetch="intent" className="orchard-category-card">
              <div className="orchard-category-card-image"><img src={item.image} alt={item.alt} width="800" height="520" loading="lazy" /></div>
              <div className="orchard-category-card-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="orchard-category-card-link">Browse varieties <span aria-hidden="true">→</span></span>
              </div>
            </Link>
          ))}
        </div>
        <div className="orchard-category-advice">
          <div>
            <h2>{noteTitle}</h2>
            <p>{note}</p>
          </div>
          <div className="orchard-category-help-links">
            <Link to={guide.path}>{guide.title} <span aria-hidden="true">→</span></Link>
            <Link to="/shipping">Shipping information <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </div>
    </article>
  );
}
