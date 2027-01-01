import {Link} from 'react-router';

// Follow the reading order on the homepage's Growing Guide cards.
const guides = [
  ['sunlight-and-soil', 'Apples · Sunlight & Soil'],
  ['pollination', 'Apples · Pollination'],
  ['harvest-window', 'Apples · Harvest Window'],
  ['pear-planting', 'Pears · Planting & Rootstocks'],
  ['pear-pollination', 'Pears · Pollination & Compatibility'],
  ['pear-harvest', 'Pears · Harvest & Ripening'],
  ['table-grapes', 'Grapes · Planting & Rooting'],
  ['grape-pruning', 'Grapes · Training & Pruning'],
  ['grape-harvest', 'Grapes · Summer Care & Harvest'],
  ['dahlia-planting', 'Dahlias · Planting & Soil'],
  ['dahlia-care', 'Dahlias · Growing & Flower Care'],
  ['dahlia-storage', 'Dahlias · Dividing & Winter Storage'],
];

export function GuideNext({current}) {
  const index = guides.findIndex(([slug]) => slug === current);
  if (index < 0) return null;
  const next = guides[index + 1];

  return (
    <nav className="sg-next" aria-label="Growing guide">
      {next ? (
        <Link rel="next" to={'/growing-guide/' + next[0]}>
          <span>Next section</span>
          {next[1]}
          <span aria-hidden="true">→</span>
        </Link>
      ) : (
        <Link to="/#growing-guide">
          <span>Explore more</span>
          All growing guides
          <span aria-hidden="true">→</span>
        </Link>
      )}
    </nav>
  );
}
