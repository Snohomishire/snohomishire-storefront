import {Link, useLoaderData} from 'react-router';

const categories = {
  scionwood: {title: 'Scionwood', links: [['Apple scionwood', 'apple-scions'], ['Pear scionwood', 'pear-scions']]},
  'grafted-trees': {title: 'Grafted Trees', links: [['Grafted apple trees', 'grafted-apple-trees']]},
  cuttings: {title: 'Cuttings', links: [['Grape cuttings', 'grape-cuttings'], ['Fig cuttings', 'fig-cuttings']]},
};
export function loader({params}) {
  const category = categories[params.category];
  if (!category) throw new Response('Not found', {status: 404});
  return category;
}
export const meta = ({data}) => [{title: (data?.title || 'Shop') + ' | Snohomishire'}];
export default function ShopCategory() {
  const {title, links} = useLoaderData();
  return <article className="nursery-help"><h1>{title}</h1><div className="nursery-category-links">
    {links.map(([label, handle]) => <Link key={handle} to={'/collections/' + handle}>{label} →</Link>)}
  </div></article>;
}
