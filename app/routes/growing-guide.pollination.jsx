import {GuideNext} from '../components/GuideNext';
import ApplePollinationChart from '../components/ApplePollinationChart';
import {Link} from 'react-router';

export const meta = () => [
  {title: 'Pollination | Snohomishire Growing Guide'},
  {name: 'description', content: 'Find compatible pollination partners for your backyard orchard.'},
];

export default function Pollination() {
  return (
    <main className="sg-page">
      <header className="sg-hero sg-hero-illustrated">
        <img
          className="sg-hero-art sg-hero-art-left"
          src="/images/growing-guide/apple-blossoms.svg"
          alt=""
        />

        <svg
          className="sg-hero-art sg-hero-art-right"
          viewBox="0 0 180 180"
          fill="none"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            d="M16 169 C46 178 83 167 72 149 C60 130 37 147 52 161 C69 176 113 160 104 137 Q100 129 88.5 123.9"
            strokeWidth="1.5"
            strokeDasharray="3.5 5"
            strokeLinecap="round"
          />

          <g
            transform="translate(12 -7) scale(.85)"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {[0, 1].map(side => (
              <g key={side} transform={side ? 'translate(180 0) scale(-1 1)' : undefined}>
                <path d="M77 65 C58 35 15 28 10 43 C2 62 40 83 77 84 Z" fill="currentColor" fillOpacity=".08"/>
                <path d="M76 78 C46 70 14 84 22 103 C32 118 63 99 79 88 Z" fill="currentColor" fillOpacity=".06"/>
                <path d="M77 76 Q45 51 12 43 M54 61 L43 40 M43 54 L25 65 M65 69 L43 78 M77 84 Q48 89 23 103 M50 91 L34 84 M49 92 L42 104" strokeWidth=".7"/>
                <path d="M76 57 L59 47 L48 29 M72 75 L53 91 L37 93 M74 92 L56 119 L43 131" strokeWidth="1.7"/>
                <path d="M81 37 Q65 18 61 23 Q56 25 59 30"/>
              </g>
            ))}

            <path d="M90 77 C55 76 62 129 90 154 C118 129 125 76 90 77 Z" fill="currentColor"/>

            <g fill="#263b2c" stroke="none">
              <path d="M65 91 Q90 103 115 91 L116 102 Q90 115 64 102 Z"/>
              <path d="M66 113 Q90 125 114 113 L109 125 Q90 136 71 125 Z"/>
              <path d="M77 136 Q90 141 103 136 L90 154 Z"/>
            </g>

            <ellipse cx="90" cy="65" rx="24" ry="27" fill="#263b2c"/>

            {Array.from({length: 28}, (_, i) => (
              <path
                key={i}
                d="M90 40 l-2 -5 M90 46 l3 -4"
                transform={`rotate(${i * 360 / 28} 90 65)`}
                strokeWidth=".8"
              />
            ))}

            <ellipse cx="90" cy="36" rx="17" ry="15" fill="#263b2c"/>
            <ellipse cx="78" cy="35" rx="5" ry="9" fill="currentColor"/>
            <ellipse cx="102" cy="35" rx="5" ry="9" fill="currentColor"/>
            <path d="M85 44 Q90 49 95 44"/>
          </g>
        </svg>

        <div className="sg-kicker">
          THE SNOHOMISHIRE GROWING GUIDE · 02
        </div>

        <h1>Pollination</h1>
        <p>Good fruit grows better together.</p>
      </header>

      <div className="sg-content">
        <p className="sg-intro">
          Every great harvest begins with a blossom.
          Choosing compatible fruit tree varieties that
          flower at the same time is one of the most
          important steps in planning a productive
          backyard orchard.
        </p>

        <div className="sg-facts">
          <div>
            <strong>2 or more</strong>
            <span>Compatible varieties</span>
          </div>
          <div>
            <strong>Bloom overlap</strong>
            <span>The key to pollination</span>
          </div>
          <div>
            <strong>Bees</strong>
            <span>Nature's orchard helpers</span>
          </div>
        </div>

        <section className="sg-section sg-illustrated">
<div className="sg-artwork"><img src="/images/growing-guide/pollination-together.webp" alt="Two apple trees flowering together" loading="lazy" /></div>
<div className="sg-section-copy">
          <div className="sg-kicker">01 · THE BASICS</div>
          <h2>Better together.</h2>
          <p>
            Cross-pollination occurs when pollen is
            transferred between compatible varieties.
            Planting compatible apple varieties together,
            or compatible pear varieties together, helps
            encourage reliable fruit production.
          </p>
        </div>
</section>

        <section className="sg-section sg-illustrated">
<div className="sg-artwork"><img src="/images/growing-guide/pollination-timing.webp" alt="Apple buds, open flowers and petal fall" loading="lazy" /></div>
<div className="sg-section-copy">
          <div className="sg-kicker">02 · BLOOM SEASON</div>
          <h2>Timing is everything.</h2>
          <p>
            Choose varieties with overlapping flowering
            periods. Early, midseason and late blooming
            varieties do not necessarily flower together.
            Local weather and growing conditions can
            influence the timing of bloom.
          </p>
        </div>
</section>

        <section className="sg-section sg-illustrated">
<div className="sg-artwork"><img src="/images/growing-guide/pollination-partners.webp" alt="Two flowering apple branches" loading="lazy" /></div>
<div className="sg-section-copy">
          <div className="sg-kicker">03 · COMPATIBILITY</div>
          <h2>Find the right partner.</h2>
          <p>
            Some apple varieties are triploid and produce
            poor-quality pollen. When growing a triploid
            variety, plan for two additional compatible
            pollen-producing varieties with overlapping
            bloom periods.
          </p>
        </div>
</section>

        <ApplePollinationChart />
        <section className="sg-section sg-illustrated">
<div className="sg-artwork"><img src="/images/growing-guide/pollination-bees.webp" alt="Bees visiting apple blossoms" loading="lazy" /></div>
<div className="sg-section-copy">
          <div className="sg-kicker">04 · POLLINATORS</div>
          <h2>Make room for the bees.</h2>
          <p>
            Honeybees, mason bees, bumblebees and other
            insects help carry pollen between blossoms.
            Encourage pollinators with diverse flowering
            plants and avoid insecticide applications
            during bloom.
          </p>
        </div>
</section>

        <section className="sg-checklist">
          <div className="sg-kicker">BEFORE YOU PLANT</div>
          <h2>Your pollination checklist.</h2>
          <ul>
            <li>Choose genetically distinct, compatible varieties.</li>
            <li>Check that their bloom periods overlap.</li>
            <li>Account for triploid varieties.</li>
            <li>Plant compatible trees near one another.</li>
            <li>Create a welcoming habitat for pollinators.</li>
          </ul>
        </section>

        <section className="sg-cta">
          <h2>Find your perfect pairing.</h2>
          <p>Discover something special for your backyard orchard.</p>
          <Link to="/collections/all">Explore the Store ↗</Link>
        </section>

        <GuideNext current="pollination" />
        <Link className="sg-back" to="/">
          ← Back to Snohomishire
        </Link>
      </div>
    </main>
  );
}
