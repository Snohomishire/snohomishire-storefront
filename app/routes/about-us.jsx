import {Link, useLoaderData} from 'react-router';

export const meta = () => [
  {title: 'About Us | Snohomishire'},
  {
    name: 'description',
    content: 'Meet Snohomishire, a family-owned nursery in Snohomish, Washington, dedicated to rare fruit, heirloom varieties and preserving living history.',
  },
];

export async function loader({context}) {
  try {
    return await context.storefront.query(ABOUT_APPLES_QUERY);
  } catch (error) {
    console.error('About Us apple images:', error);
    return {jubilee: null, red: null};
  }
}

export default function AboutUs() {
  const {jubilee, red} = useLoaderData();
  return (
    <main className="sg-page sno-about">
      <header className="sg-hero">
        <div className="sg-kicker">
          THE STORY BEHIND SNOHOMISHIRE
        </div>
        <h1>
          Rooted in the past.<br />
          Growing for the future.
        </h1>
        <p>
          Rare fruit. Living history.
          A little something worth growing.
        </p>
      </header>

      <div className="sg-content">

        <section className="sg-section sno-about-meet">
          <div className="sno-about-placeholder">
            <svg viewBox="0 0 100 100" width="76"
              fill="none" stroke="currentColor"
              strokeWidth="1.5" aria-hidden="true">
              <path d="M50 85V25M50 47C20 47 16 22 16 22C42 20 50 37 50 47M50 61C80 61 84 36 84 36C60 34 50 49 50 61M50 32C35 22 42 8 50 5C58 14 65 23 50 32"/>
              <path d="M30 85H70"/>
            </svg>
            <span>Family photograph coming soon</span>
          </div>
          <div className="sg-section-copy">
            <div className="sg-kicker">MEET THE GROWERS</div>
            <h2>Bryan &amp; Lyndsay Glover</h2>
            <p>Owners of Snohomishire LLC</p>
            <p className="sno-about-coming">
              More about our family and how Snohomishire
              came to be will be added soon.
            </p>
          </div>
        </section>

        <section className="sg-section sno-about-story">
          <div className="sg-kicker">01 / OUR STORY</div>
          <h2>From our orchard to yours.</h2>
          <p>
            Snohomishire is a family-owned nursery based in
            Snohomish, Washington, dedicated to growing,
            preserving, and sharing exceptional fruit varieties.
          </p>
          <p>
            We believe that some of the most remarkable fruit
            in the world isn't found on grocery store shelves.
            It's found in backyard orchards, forgotten homesteads,
            historic trees, and the collections of passionate
            fruit growers.
          </p>
          <p>
            Our goal is to bring that diversity back into
            the home garden.
          </p>
        </section>

        <section className="sg-section sno-about-story">
          <div className="sg-kicker">02 / FRUIT DIVERSITY</div>
          <h2>Life beyond the grocery store.</h2>
          <p>
            There are thousands of apple varieties, each with
            its own combination of flavor, texture, color,
            and history. Some taste of berries, citrus, or
            tropical fruit. Others have striking red flesh,
            unusual shapes, or remarkable stories spanning
            generations.
          </p>
          <p>
            We celebrate the wonderfully different, the
            nearly forgotten, and the unexpected. Growing
            your own fruit opens up a world of flavors that
            commercial agriculture often leaves behind.
          </p>
        </section>

        <section className="sg-section sno-about-story">
          <div className="sg-kicker">03 / OUR HERITAGE</div>
          <h2>Preserving living history.</h2>
          <p>
            Fruit trees are more than plants. They are living
            connections to the people and places that came
            before us.
          </p>
          <p>
            Our family's work with the historic Black Rock
            Commercial Orchard reflects our commitment to
            preserving varieties that might otherwise
            disappear. In 2024, Bryan Glover and the Glover
            family rediscovered Jacobs Sweet, helping
            preserve another piece of America's fruit-growing
            heritage.
          </p>
          <p>
            By propagating historic varieties, we hope to
            give these trees a future beyond the orchards
            where they once grew.
          </p>
          <Link
            className="sno-about-link"
            to="/historic-black-rock-commercial-orchard"
          >
            Explore the Black Rock story →
          </Link>
        </section>

        <section className="sg-section sno-about-story">
          <div className="sg-kicker">04 / GROW WITH US</div>
          <h2>A nursery for the home grower.</h2>
          <p>
            Snohomishire is built around the backyard
            orchardist, the curious gardener, and anyone
            who wants to grow something a little different.
          </p>
          <p>
            We offer grafted fruit trees, scionwood, and
            other propagation material, alongside practical
            growing resources to help you make informed
            decisions about your own garden.
          </p>
          <p>
            Whether you're planting your first apple tree
            or adding another rare variety to an established
            collection, we want to help you discover
            something special.
          </p>
          <Link className="sno-about-link" to="/#growing-guide">
            Explore our Growing Guides →
          </Link>
        </section>

        <section className="sg-section sno-about-story">
          <div className="sg-kicker">05 / LOOKING AHEAD</div>
          <h2>Good things take growing.</h2>
          <p>
            An orchard is an investment in the future.
            Every tree planted today has the potential to
            provide years of discovery, enjoyment, and
            memories.
          </p>
          <p>
            We believe the best gardens are a little wild,
            a little heirloom, and uniquely your own.
          </p>
        </section>

        <div className="sno-about-signature">
          <p>From our family to yours, happy growing.</p>
          <h2>Bryan &amp; Lyndsay Glover</h2>
          <div>Owners · Snohomishire LLC</div>
          <div>Snohomish, Washington</div>
        </div>

        <section className="sg-cta sno-about-orchard">
          <div className="sno-about-apple sno-about-apple-left">
            {jubilee?.featuredImage && (
              <Link to="/products/black-rock-jubilee-apple">
                <img
                  src={jubilee.featuredImage.url}
                  alt={jubilee.featuredImage.altText || 'Black Rock Jubilee apple'}
                  loading="lazy"
                />
                <span>Black Rock Jubilee</span>
              </Link>
            )}
          </div>

          <div className="sno-about-orchard-copy">
            <div className="sg-kicker">YOUR ORCHARD STARTS HERE</div>
            <h2>Grow something extraordinary.</h2>
            <p>
              Discover remarkable fruit varieties and find
              something special for your own garden.
            </p>
            <Link className="sno-about-button" to="/collections/all">
              Explore the store →
            </Link>
          </div>

          <div className="sno-about-apple sno-about-apple-right">
            {red?.featuredImage && (
              <Link to="/products/black-rock-red-apple">
                <img
                  src={red.featuredImage.url}
                  alt={red.featuredImage.altText || 'Black Rock Red apple'}
                  loading="lazy"
                />
                <span>Black Rock Red</span>
              </Link>
            )}
          </div>
        </section>

        <Link className="sg-back" to="/">
          ← Back to Snohomishire
        </Link>

      </div>
    </main>
  );
}


const ABOUT_APPLES_QUERY = `#graphql
  query AboutApples {
    jubilee: product(handle: "black-rock-jubilee-apple") {
      featuredImage {
        url
        altText
      }
    }
    red: product(handle: "black-rock-red-apple") {
      featuredImage {
        url
        altText
      }
    }
  }
`;
