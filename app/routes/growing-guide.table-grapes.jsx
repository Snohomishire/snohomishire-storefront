import TableGrapeGuide, {guides} from '../components/TableGrapeGuide';

export const meta = () => [
  {title: 'American Table Grapes | Planting & Rooting | Snohomishire'},
  {name: 'description', content: guides[0].intro},
];

export default function GrapeGuidePage() {
  return <TableGrapeGuide index={0}/>;
}
