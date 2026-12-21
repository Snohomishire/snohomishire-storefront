import TableGrapeGuide, {guides} from '../components/TableGrapeGuide';

export const meta = () => [
  {title: 'American Table Grapes | Training & Pruning | Snohomishire'},
  {name: 'description', content: guides[1].intro},
];

export default function GrapeGuidePage() {
  return <TableGrapeGuide index={1}/>;
}
