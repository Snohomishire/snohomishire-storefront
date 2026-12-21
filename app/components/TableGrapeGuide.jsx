import {Link} from 'react-router';

export const guides = [
  {
    slug: 'table-grapes', title: 'Planting & Rooting', subtitle: 'Find the sunniest stretch of fence.',
    intro: 'If you remember squeezing a purple grape and feeling the pulp slip out of its skin, you know the pleasure of an American slip-skin grape. You can grow that flavor at home, starting with a single piece of dormant vine.',
    facts: [['8+ hours','Direct sun each day'],['6–8 feet','Between vines'],['Spring','Planting season']],
    sections: [
      ['The site','Save a warm spot for the vine','American table grapevine with shoots hanging from a six-foot wire in a sunny backyard',
       'West of the Cascades, an early grape has a better chance of sweetening before the fall rains. Check your planting spot late in the afternoon. A fence that looks sunny at breakfast may spend the warmest hours in shade.',
       'Choose soil that drains after a downpour. A south-facing wall can lend extra warmth, but leave room behind the trellis for air to move and for you to reach the fruit.'],
      ['Varieties','Start with a flavor you love','Green, red and purple table grapes',
       <>For that familiar Concord aroma, try <Link to="/products/worden-grape">Worden</Link>. This seeded, blue-black seedling of Concord ripens earlier than its parent. Eat a handful right off the vine and save a few bunches for jelly.</>,
       <>For a seedless grape, <Link to="/products/himrod-grape">Himrod</Link> has tender golden-green berries with a hint of honey. <Link to="/products/vanessa-grape">Vanessa</Link> has crisp red berries and a lighter, fruity flavor.</>,
       <><strong>Also growing at Snohomishire</strong> · We’re growing Concord Seedless and expect to offer cuttings in a couple of years.</>],
      ['Dormant cuttings','Which end goes up?','Dormant grape cuttings beside a clay pot and trowel',
       'An unrooted cutting needs time to grow roots. Until you’re ready to pot it, keep it cool and wrapped in barely damp paper. Label each variety while you can still tell them apart.',
       'Look for the small scar where a leaf once joined the cane. With the cutting upright, the bud sits just above that scar. On a three-bud cutting, tuck the lower two buds into moist, loose potting mix and leave the top bud exposed. Use a pot with drainage holes.'],
      ['Planting out','Wait for roots before moving outdoors','A young grapevine sprouting in a terracotta pot',
       'Keep the pot warm in bright, indirect light. Water when the surface begins to dry and let the excess drain away. A cutting can leaf out on stored energy. Roots showing at the drainage holes are a much better sign.',
       'Once roots hold the mix together and frost danger has passed, introduce the vine to outdoor sun and wind gradually over a week. Plant at the depth it grew in the pot, water thoroughly and give the new shoot a stake.'],
    ],
    season: 'Your first spring', checklist: 'Planting checklist',
    tasks: ['Check afternoon sun and drainage.', 'Allow 6–8 feet per vine.', 'Label each cutting and find the top bud.', 'Check for roots before planting out.', 'Ease the vine into full sun.', 'Water in and add a stake.'],
  },
  {
    slug: 'grape-pruning', title: 'Training & Pruning', subtitle: 'One trunk, two canes and room to grow.',
    intro: 'A vigorous American grape can cover a fence in a summer. Give it a sturdy wire and a simple shape to return to each winter. Here’s one way to train a vine whose shoots naturally hang down.',
    facts: [['6 feet','Height of the fruiting wire'],['2 canes','One in each direction'],['Late winter','Prune before budbreak']],
    sections: [
      ['The trellis','Give the shoots somewhere to fall','A post-and-wire trellis in a garden',
       'Many American table grapes send long shoots arching downward. Set a single wire about 6 feet above the ground so those shoots can hang freely. Brace both end posts to support the weight of wet leaves and a full crop.',
       'Set a stake from the base of each vine to the wire. The trunk will grow up the stake. Later, fruiting canes will run along the wire and new shoots will hang down like a curtain.'],
      ['Young vines','Grow a straight trunk','A leafy young vine tied loosely to a stake',
       'In the first summer, choose a strong shoot and tie it loosely to the stake as it grows. Check each tie as the stem thickens. Remove flower clusters so the young vine can put its energy into roots and wood.',
       'If the shoot is still thin or green at wire height by fall, give it another season. Once sturdy wood reaches the wire, train a shoot in each direction. Keep the first crop light.'],
      ['Fruiting wood','Read the wood before you cut','Swelling buds on smooth tan wood above rough older bark',
       'Follow the rough trunk up to the wire. The smoother, tan canes grew last summer. Each plump bud on those canes can send out a green shoot that carries this year’s fruit.',
       'On an established vine, find two healthy, pencil-thick canes close to the top of the trunk, one for each side. Mark them with loose ties so you can see which wood to save.'],
      ['Winter pruning','Save next winter’s canes, too','Pruning shears and freshly cut grape canes',
       'In late winter, before buds open, keep the two marked canes. Shorten each to fit its half of the vine’s space and tie it along the wire. Leave room between neighboring vines.',
       'Near the trunk, save two more short pieces of last summer’s wood. Cut each back to two buds. These are renewal spurs. Their shoots give you fresh canes to choose from next winter. Remove the remaining old fruiting canes and tangled growth.'],
    ],
    season: 'While the vine is dormant', checklist: 'Winter pruning checklist',
    tasks: ['Check posts, wire and ties.', 'Trace the trunk to the wire.', 'Mark two healthy one-year canes.', 'Keep two short renewal spurs.', 'Remove spent fruiting wood.', 'Tie the saved canes loosely.'],
  },
  {
    slug: 'grape-harvest', title: 'Summer Care & Harvest', subtitle: 'Let the berries at the bottom have the last word.',
    intro: 'A Worden cluster can look beautifully blue while the berries still taste sharp. Give the vine steady care through summer, then let a few well-chosen tastes tell you when to bring out the basket.',
    facts: [['½–1 inch','Weekly water for young vines, including rain'],['Late summer–fall','Typical picking season'],['On the vine','Where grapes sweeten']],
    sections: [
      ['Water','Look under the mulch','A watering can beside a mulched grapevine',
       'During the first two summers, start with about half an inch to an inch of water a week, counting rainfall. Feel the soil a few inches down. Sandy ground dries quickly, while heavier soil may still be damp.',
       'Water slowly at the base so moisture reaches the roots. Spread mulch over the root zone, leaving a clear ring around the trunk. Check again during hot, dry weather.'],
      ['Summer growth','Make a little room around each bunch','Sunlight filtering through grape leaves onto small green grapes',
       'While shoots are young, thin out crowded doubles growing from the same bud. Spread the remaining shoots along the wire. Save the shoots on your renewal spurs for next year.',
       'Check leaves and berries for powdery white patches. An open canopy helps reduce mildew pressure. Keep some leaves on the hot afternoon side to protect fruit from sunburn. As berries color, secure bird netting snugly and check it daily.'],
      ['Ripeness','Taste from top to bottom','A ripe cluster of blue-purple grapes hanging on the vine',
       'Try a berry near the stem, then one at the bottom of the bunch. The tip often ripens last. Sample a shaded bunch too. If the bottom berries still make you pucker, wait a few days and taste again.',
       'With Worden, look for a rich grape aroma and a sweet finish. With Himrod, taste for honey. Grapes won’t get sweeter once picked, so leave slower bunches on the vine.'],
      ['Picking','Bring the bunch in whole','A shallow basket of freshly picked table grapes',
       'Pick when the fruit is dry. Support the cluster in one hand and snip its stem with clean scissors. Lay bunches in a shallow basket so the berries underneath stay intact.',
       'Set aside split or damaged fruit. Refrigerate sound bunches unwashed in a vented bag and rinse just before eating. Try a bowl of chilled seedless grapes for snacking and a batch of Worden juice for the freezer.'],
    ],
    season: 'From summer to fall', checklist: 'Harvest checklist',
    tasks: ['Feel the soil before watering.', 'Thin crowded shoots and keep afternoon shade.', 'Check leaves and clusters for mildew.', 'Secure bird netting and inspect it daily.', 'Taste the tip of each sample bunch.', 'Clip dry clusters and chill promptly.'],
  },
];

function Grapes({side}) {
  return <svg className={'sg-hero-art sg-hero-art-' + side} viewBox="0 0 140 140" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    <g transform={side === 'right' ? 'translate(140 0) scale(-1 1)' : undefined}>
      <path d="M70 52Q68 28 91 10M74 34C104 6 130 48 108 50S99 28 109 38M72 38Q48 9 34 15L39 24L12 26L23 38L12 53L42 48L43 58Z M72 38L24 34M46 35L36 42"/>
      {[4,3,2,1].map((n,i)=>Array.from({length:n},(_,j)=><circle key={j} cx={70+(j-(n-1)/2)*20} cy={61+i*18} r="9.6"/>))}
    </g>
  </svg>;
}

export default function TableGrapeGuide({index}) {
  const guide = guides[index];
  const next = guides[(index+1)%guides.length];
  return <main className="sg-page">
    <header className="sg-hero sg-hero-illustrated">
      <Grapes side="left"/><Grapes side="right"/>
      <p className="sg-kicker">Growing American Table Grapes</p>
      <h1>{guide.title}</h1><p>{guide.subtitle}</p>
    </header>
    <div className="sg-content">
      <p className="sg-intro">{guide.intro}</p>
      <div className="sg-facts">{guide.facts.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
      {guide.sections.map(([topic,title,alt,...paragraphs],i)=>{
        const cell = index * 4 + i;
        return <section className="sg-section sg-illustrated" key={topic}>
          {cell === 0 ? <div className="sg-artwork"><img src="/images/growing-guide/grape-backyard-high-wire.webp" width="1448" height="1086" alt="American table grapevine with shoots hanging from a six-foot wire in a sunny backyard" /></div> : <div className="sg-artwork grape-plate" role="img" aria-label={alt} style={{backgroundPosition:(cell%3)*50+'% '+Math.floor(cell/3)*100/3+'%'}}/>}
          <div className="sg-section-copy"><p className="sg-kicker">0{i+1} · {topic}</p><h2>{title}</h2>
            {paragraphs.map((p,j)=><p key={j}>{p}</p>)}
          </div>
        </section>;
      })}
      <section className="sg-checklist"><p className="sg-kicker">{guide.season}</p><h2>{guide.checklist}</h2><ul>{guide.tasks.map(t=><li key={t}>{t}</li>)}</ul></section>
      <section className="sg-cta"><h2>Ready to grow your own grapes?</h2><p>Explore grape cuttings from Snohomishire.</p><Link to="/collections/grape-cuttings">Browse grape cuttings</Link></section>
      <div className="sg-back"><Link to={'/growing-guide/'+next.slug}>{next.title} →</Link> · <Link to="/">Back to home</Link></div>
    </div>
  </main>;
}
