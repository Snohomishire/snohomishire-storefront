import {Link} from 'react-router';
import {shopLinks} from '~/components/NurseryLinks';

export const meta = () => [
  {title: 'Shop Collections | Snohomishire'},
  {name:'description',content:'Shop scionwood, grafted apple trees, grape and fig cuttings, dahlia tubers and varieties from the historic Black Rock orchard.'},
];

export default function Collections() {
  return <article className="nursery-help">
    <h1>Shop collections</h1>
    {[...shopLinks, ['Historic Black Rock Orchard Varieties','/collections/historic-black-rock-commercial-orchard',[]]].map(([title,path,links]) =>
      <section className="collection-directory" key={path}>
        <h2><Link to={path}>{title} →</Link></h2>
        {links.map(([name,url]) => <Link key={url} to={url}>{name}</Link>)}
      </section>
    )}
    <p><Link to="/collections/all">All products →</Link></p>
  </article>;
}
