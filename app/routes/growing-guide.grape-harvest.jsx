import TableGrapeGuide, {guides} from '../components/TableGrapeGuide';

export const meta = () => [
  {title: 'American Table Grapes | Summer Care & Harvest | Snohomishire'},
  {name: 'description', content: guides[2].intro},
];

export default function GrapeGuidePage() {
  return <TableGrapeGuide index={2}/>;
}
