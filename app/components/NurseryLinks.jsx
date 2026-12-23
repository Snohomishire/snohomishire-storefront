import {Link} from 'react-router';

export const shopLinks = [
  ['Scionwood', '/shop/scionwood', [
    ['Apple Scionwood', '/collections/apple-scions'],
    ['Pear Scionwood', '/collections/pear-scions'],
  ]],
  ['Grafted Trees', '/shop/grafted-trees', [
    ['Grafted Apple Trees', '/collections/grafted-apple-trees'],
  ]],
  ['Cuttings', '/shop/cuttings', [
    ['Grape Cuttings', '/collections/grape-cuttings'],
    ['Fig Cuttings', '/collections/fig-cuttings'],
  ]],
  ['Dahlia Tubers', '/collections/dahlia-tubers', []],
];

export function ShopLinks({onNavigate}) {
  return (
    <div className="shop-link-groups">
      {shopLinks.map(([label, path, children]) => (
        <div className="shop-link-group" key={path}>
          <Link className="shop-link-parent" to={path} onClick={onNavigate}>{label}</Link>
          {children.length > 0 && (
            <ul className="shop-link-children">
              {children.map(([childLabel, childPath]) => (
                <li key={childPath}><Link to={childPath} onClick={onNavigate}>{childLabel}</Link></li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <Link className="shop-link-all" to="/collections/all" onClick={onNavigate}>All Products</Link>
    </div>
  );
}

// The homepage uses static HTML; generate its submenu from the same trusted
// local link definitions so desktop and mobile never drift apart.
export const shopMenuMarkup = () =>
  '<div class="shop-link-groups">' + shopLinks.map(([label,path,children]) =>
    '<div class="shop-link-group"><a class="shop-link-parent" href="' + path + '">' + label + '</a>' +
    (children.length ? '<ul class="shop-link-children">' + children.map(([childLabel,childPath]) =>
      '<li><a href="' + childPath + '">' + childLabel + '</a></li>').join('') + '</ul>' : '') +
    '</div>').join('') + '<a class="shop-link-all" href="/collections/all">All Products</a></div>';

const groups = [
  ['Shop Now', shopLinks],
  ['Growing guides', [
    ['Growing apples', '/growing-guide/sunlight-and-soil'],
    ['Growing pears', '/growing-guide/pear-planting'],
    ['Growing grapes', '/growing-guide/table-grapes'],
    ['Growing dahlias', '/growing-guide/dahlia-planting'],
    ['All guides', '/#growing-guide'],
  ]],
  ['Customer care', [
    ['Shipping information', '/shipping'],
    ['Frequently asked questions', '/faq'],
    ['Contact us', '/#contact'],
    ['About Snohomishire', '/about-us'],
  ]],
];

export function NurseryLinks({mobile = false, onNavigate}) {
  return (
    <div className="nursery-links">
      {groups.map(([name, links]) => {
        const items = name === 'Shop Now' ? <ShopLinks onNavigate={onNavigate} /> : links.map(([label, path]) => (
          <Link key={path} to={path} onClick={onNavigate}>{label}</Link>
        ));
        return mobile ? (
          <details key={name}>
            <summary>{name}</summary>
            {items}
          </details>
        ) : (
          <section key={name}><h2>{name}</h2>{items}</section>
        );
      })}
    </div>
  );
}
