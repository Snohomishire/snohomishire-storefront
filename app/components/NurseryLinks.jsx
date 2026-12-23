import {Link} from 'react-router';

export const shopLinks = [
  ['Scionwood', '/shop/scionwood'],
  ['Grafted Trees', '/shop/grafted-trees'],
  ['Cuttings', '/shop/cuttings'],
  ['Dahlia Tubers', '/collections/dahlia-tubers'],
];

const groups = [
  ['Shop', shopLinks],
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
        const items = links.map(([label, path]) => (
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
