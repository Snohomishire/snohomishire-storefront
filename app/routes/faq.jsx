import {CancellationTerms} from '~/components/CancellationTerms';
import {Link, useSearchParams} from 'react-router';

export const meta = () => [{title: 'Frequently asked questions | Snohomishire'}];

export default function FAQ() {
  const [params] = useSearchParams();
  const showVirusTesting = params.get('topic') === 'virus-testing';
  return (
    <article className="nursery-help">
      <p className="care-label">Customer care</p>
      <h1>Frequently asked questions</h1>
      <details open={!showVirusTesting}>
        <summary>Should I order scionwood or a tree?</summary>
        <p>If you want to grow a particular variety without having to graft it yourself, we recommend purchasing a grafted tree.</p>
        <p>Scionwood is intended for those who want to graft a variety onto compatible rootstock or an existing tree. It is a great way to add multiple varieties to a single tree, expand your collection, or preserve rare and heirloom varieties.</p>
        <p>Please note that scionwood is intended for grafting and is not a rooted tree.</p>
      </details>
      <details>
        <summary>What does a quantity of one represent?</summary>
        <p>A quantity of one represents one individual piece of scionwood, one grafted tree, or one cutting, depending on the product selected.</p>
        <p>Scionwood pieces are typically 8–10 inches long unless otherwise specified. If you would like three pieces of scionwood, select a quantity of three.</p>
      </details>
      <details>
        <summary>What can I graft onto?</summary>
        <p>Use compatible apple rootstock or an established apple tree for apple scions. For pear scions, choose compatible pear rootstock or a pear tree. If you’re unsure, send us the names of the variety and rootstock before ordering.</p>
      </details>
      <details id="virus-testing" open={showVirusTesting}>
        <summary>Do you test your scionwood for viruses?</summary>
        <p>We take great care in selecting healthy-looking scionwood from our trees and make every effort to provide high-quality grafting material.</p>
        <p>However, we do not test our scionwood for viruses, including apple mosaic virus (ApMV). Apple mosaic virus can spread through grafting, and symptoms can be difficult to detect in some varieties. For this reason, we cannot guarantee that our scionwood is virus-free.</p>
      </details>
      <details>
        <summary>How should I store my scionwood until I’m ready to graft?</summary>
        <p>Keep each variety clearly labeled. Seal the scionwood in a plastic bag (double-bagging is recommended) with a few drops of water and/or a barely damp paper towel.</p>
        <p>Store it in the refrigerator, away from ripening fruit, which releases ethylene gas that can affect the scionwood. Keep the wood cool without allowing it to freeze, and check periodically for signs of drying or mold.</p>
        <p>Proper storage helps keep scionwood dormant and healthy until you’re ready to graft. Avoid excess moisture, as this can encourage mold growth.</p>
      </details>
      <details>
        <summary>Can I buy a different form of a sold-out variety?</summary>
        <p>Check the other options on the product page. We track scionwood, dwarf trees and semi-dwarf trees separately. The price and availability change with your selection.</p>
      </details>
      <details>
        <summary>Where do you ship? Can I pick up my order?</summary>
        <p>We ship within the continental United States and don’t offer local pickup. See <Link to="/shipping">shipping information</Link> for rates, timing and help with deliveries.</p>
      </details>
      <details>
        <summary>When will my order ship?</summary>
        <p>We ship on Mondays. Shipping timing depends on your USDA growing zone and the type of plant material ordered. See <Link to="/shipping">shipping information</Link> for details.</p>
        <p>Because we ship living plant material, weather conditions may require us to adjust your shipping date. Scionwood is particularly sensitive to warm temperatures, and we may delay or restrict shipments to protect its quality.</p>
        <p>If your shipping date needs to change, we will notify you by email.</p>
      </details>
      <details id="order-cancellations">
        <summary>Can I change or cancel my order?</summary>
        <CancellationTerms />
      </details>
      <details>
        <summary>Do you offer a growing or grafting guarantee?</summary>
        <p>We take great care in growing, selecting, storing and packaging our plant material. However, because growing conditions, storage, grafting techniques and plant care vary, we cannot guarantee grafting success, rooting success or plant survival after delivery.</p>
        <p>We are happy to review any concerns you may have with your order. Please contact us with your order number, a description of your concern and any relevant photographs.</p>
      </details>
      <p className="care-next">Still have a question? <Link to="/#contact">Contact us →</Link></p>
    </article>
  );
}
