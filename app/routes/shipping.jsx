import {ShippingZip} from '~/components/ShippingZip';
import {Link} from 'react-router';

export const meta = () => [{title: 'Shipping information | Snohomishire'}];

export default function Shipping() {
  return (
    <article className="nursery-help">
      <p className="care-label">Customer care</p>
      <h1>Shipping information</h1>
      <p>We ship from Snohomish, Washington, to the continental United States. We don’t offer local pickup.</p>
      <h2>How much will shipping cost?</h2>
      <p>Add the items you want and enter your shipping address at checkout. You’ll see the available shipping options and rates before you pay.</p>
      <h2>When will my order ship?</h2>
      <p>We ship on Mondays. Shipping timing depends on your USDA growing zone and the type of plant material ordered. The transit time shown at checkout starts when the carrier receives your package.</p>
      <p>Because we ship living plant material, weather conditions may require us to adjust your shipping date. Scionwood is particularly sensitive to warm temperatures, and we may delay or restrict shipments to protect its quality.</p>
      <p>If your shipping date needs to change, we will notify you by email.</p>
      <ShippingZip />
      <h2>What should I do when my order arrives?</h2>
      <p>Open the package promptly and check the labels and contents. If anything is missing or damaged, keep the packaging and take photos of the items and shipping label. <Link to="/#contact">Contact us</Link> with your order number and a description of the issue.</p>
      <p className="care-next"><Link to="/faq">Read the nursery FAQ →</Link></p>
    </article>
  );
}
