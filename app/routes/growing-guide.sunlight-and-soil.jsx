import {GuideNext} from '../components/GuideNext';
import {Link} from 'react-router';

export const meta = () => [
  {title: 'Sunlight & Soil | Snohomishire Growing Guide'},
  {
    name: 'description',
    content: 'Learn how to choose and prepare the ideal planting site for your backyard fruit trees.',
  },
];

export default function SunlightAndSoil() {
  return (
    <main className="sg-page">
      <header className="sg-hero sg-hero-illustrated">

        <svg className="sg-hero-art sg-hero-art-left"
          viewBox="0 0 120 150"
          fill="none" stroke="currentColor"
          strokeWidth="1.2" aria-hidden="true">
          <circle cx="60" cy="65" r="25" />
          <circle cx="60" cy="65" r="29" strokeWidth=".5" />
          {Array.from({length: 24}, (_, i) => (
            <line key={i}
              x1="60" y1="30"
              x2="60" y2={i % 2 === 0 ? 10 : 20}
              transform={`rotate(${i * 15} 60 65)`}
            />
          ))}
          <path d="M18 140 Q60 115 102 140
                   M30 132 Q60 112 90 132
                   M48 124 Q60 118 72 124" />
        </svg>

        <svg className="sg-hero-art sg-hero-art-right"
          viewBox="0 0 120 150"
          fill="none" stroke="currentColor"
          strokeWidth="1.2" strokeLinecap="round"
          aria-hidden="true">
          <path d="M60 91 Q55 62 64 25
                   M59 65 Q30 68 18 39 Q47 32 59 65
                   M60 50 Q67 18 99 17 Q95 47 60 50
                   M60 77 Q78 50 103 60 Q91 82 60 77" />
          <path d="M19 39 L59 65
                   M64 48 L99 17
                   M63 75 L103 60" strokeWidth=".7" />
          <path d="M8 93 Q32 87 60 93 T112 93
                   M60 92 Q56 114 61 140
                   M59 101 Q37 105 23 128
                   M58 108 Q83 109 100 133
                   M58 119 Q42 127 39 144
                   M62 124 Q76 131 80 145
                   M39 111 L24 112
                   M32 119 L12 125
                   M83 118 L102 119" />
          <path d="M16 102 l5 -2 M27 138 l5 -2
                   M92 104 l5 -2 M108 113 l5 -2
                   M12 142 l5 -2 M96 144 l5 -2
                   M45 99 l5 -2 M73 98 l5 -2"
                strokeWidth=".7" />
        </svg>

        <div className="sg-kicker">THE SNOHOMISHIRE GROWING GUIDE · 01</div>
        <h1>Sunlight &amp; Soil</h1>
        <p>Good fruit begins with good roots.</p>
      </header>

      <div className="sg-content">
        <p className="sg-intro">
          A thriving backyard orchard begins long before the first
          blossom. Choosing the right location and preparing your
          soil can make all the difference in the health,
          productivity, and longevity of your fruit trees.
        </p>

        <div className="sg-facts">
          <div>
            <strong>6–8 hours</strong>
            <span>Direct sunlight daily</span>
          </div>
          <div>
            <strong>6.0–7.0</strong>
            <span>Generally suitable soil pH</span>
          </div>
          <div>
            <strong>2–4 inches</strong>
            <span>Organic mulch</span>
          </div>
        </div>

        
        <section className="sg-section sg-illustrated">
          <div className="sg-artwork">
            <img
              src="/images/growing-guide/sunlight.webp"
              alt="Botanical illustration of a sunlit apple orchard"
              loading="lazy"
              width="1200"
              height="900"
            />
          </div>
          <div className="sg-section-copy">
            
          <div className="sg-kicker">01 · LOCATION</div>
          <h2>Follow the sunshine.</h2>
          <p>
            Apple and pear trees grow best in full sun. Choose a
            location that receives at least six hours of direct
            sunlight each day, preferably eight or more.
          </p>
          <p>
            Morning sunlight helps dry moisture from leaves, while
            good air circulation can reduce disease pressure.
            Avoid low areas where cold air settles and late spring
            frosts may damage blossoms.
          </p>
        
          </div>
        </section>

        
        <section className="sg-section sg-illustrated">
          <div className="sg-artwork">
            <img
              src="/images/growing-guide/soil.webp"
              alt="Botanical illustration of apple tree roots and soil"
              loading="lazy"
              width="1200"
              height="900"
            />
          </div>
          <div className="sg-section-copy">
            
          <div className="sg-kicker">02 · SOIL</div>
          <h2>Build from the ground up.</h2>
          <p>
            Fruit trees prefer well-drained soil that retains
            moisture without becoming waterlogged. Roots need
            oxygen as much as they need water.
          </p>
          <p>
            A soil test is the best way to understand your soil's
            pH and nutrient levels. Most apple and pear trees
            perform well in slightly acidic to neutral soil.
            Make amendments based on your soil test results.
          </p>
        
          </div>
        </section>

        
        <section className="sg-section sg-illustrated">
          <div className="sg-artwork">
            <img
              src="/images/growing-guide/planting.webp"
              alt="Illustration of planting a young grafted fruit tree"
              loading="lazy"
              width="1200"
              height="900"
            />
          </div>
          <div className="sg-section-copy">
            
          <div className="sg-kicker">03 · PLANTING</div>
          <h2>Give your roots room to grow.</h2>
          <p>
            Dig a planting hole wide enough to spread the roots
            naturally without bending or crowding them. Avoid
            planting too deeply, and keep the graft union above
            the finished soil level.
          </p>
          <p>
            Backfill primarily with native soil and water thoroughly
            after planting. Avoid placing concentrated fertilizer
            directly against newly planted roots.
          </p>
        
          </div>
        </section>

        
        <section className="sg-section sg-illustrated">
          <div className="sg-artwork">
            <img
              src="/images/growing-guide/tree-care.webp"
              alt="Young apple tree with mulch and watering can"
              loading="lazy"
              width="1200"
              height="900"
            />
          </div>
          <div className="sg-section-copy">
            
          <div className="sg-kicker">04 · ESTABLISHMENT</div>
          <h2>A little care goes a long way.</h2>
          <p>
            Newly planted trees need consistent moisture while
            their roots become established. Water deeply as needed,
            adjusting for rainfall, temperature, and soil conditions.
          </p>
          <p>
            Apply two to four inches of organic mulch around the
            tree to conserve moisture and suppress weeds. Keep
            mulch several inches away from the trunk.
          </p>
        
          </div>
        </section>

        <section className="sg-checklist">
          <div className="sg-kicker">BEFORE YOU PLANT</div>
          <h2>Your planting checklist.</h2>
          <ul>
            <li>Choose a sunny location.</li>
            <li>Check soil drainage and pH.</li>
            <li>Allow space for the tree's mature size.</li>
            <li>Consider compatible pollination partners.</li>
            <li>Keep the graft union above the soil.</li>
            <li>Water thoroughly and mulch after planting.</li>
          </ul>
        </section>

        <section className="sg-cta">
          <h2>Ready to grow something good?</h2>
          <p>Find something special for your backyard orchard.</p>
          <Link to="/collections/all">Explore the Store ↗</Link>
        </section>

        <GuideNext current="sunlight-and-soil" />
        <Link className="sg-back" to="/">
          ← Back to Snohomishire
        </Link>
      </div>
    </main>
  );
}
