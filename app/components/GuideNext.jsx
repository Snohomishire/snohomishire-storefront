import {Link} from 'react-router';

// Keep the sections in the same order as the homepage guide cards.
const guides = [
  {
    crop: 'Apples',
    sections: [
      ['sunlight-and-soil', 'Sunlight & Soil'],
      ['pollination', 'Pollination'],
      ['harvest-window', 'Harvest Window'],
    ],
  },
  {
    crop: 'Pears',
    sections: [
      ['pear-planting', 'Planting & Rootstocks'],
      ['pear-pollination', 'Pollination & Compatibility'],
      ['pear-harvest', 'Harvest & Ripening'],
    ],
  },
  {
    crop: 'Grapes',
    sections: [
      ['table-grapes', 'Planting & Rooting'],
      ['grape-pruning', 'Training & Pruning'],
      ['grape-harvest', 'Summer Care & Harvest'],
    ],
  },
  {
    crop: 'Dahlias',
    sections: [
      ['dahlia-planting', 'Planting & Soil'],
      ['dahlia-care', 'Growing & Flower Care'],
      ['dahlia-storage', 'Dividing & Winter Storage'],
    ],
  },
];

export function GuideNext({current}) {
  const guide = guides.find(({sections}) =>
    sections.some(([slug]) => slug === current),
  );
  if (!guide) return null;

  const index = guide.sections.findIndex(([slug]) => slug === current);
  const next = guide.sections[index + 1];
  if (next) {
    return (
      <nav className="sg-next" aria-label="Next growing guide section">
        <Link rel="next" to={'/growing-guide/' + next[0]}>
          <span>Next in {guide.crop} · {index + 2} of {guide.sections.length}</span>
          {next[1]}
          <span aria-hidden="true">→</span>
        </Link>
      </nav>
    );
  }

  return (
    <nav className="sg-next" aria-label="Other growing guides">
      <h2>What would you like to grow next?</h2>
      <div className="sg-crop-choices">
        {guides.filter(({crop}) => crop !== guide.crop).map(({crop, sections}) => (
          <Link key={crop} to={'/growing-guide/' + sections[0][0]}>
            <span>{crop}</span>
            {sections[0][1]}
            <span aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
