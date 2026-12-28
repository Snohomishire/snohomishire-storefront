export function CancellationTerms() {
  return (
    <>
      <p>We understand that plans sometimes change. If you need to modify or cancel your order, please contact us at <a href="mailto:snohomishire@gmail.com">snohomishire@gmail.com</a> as soon as possible with your order number.</p>
      <p>Orders canceled within 24 hours of purchase are eligible for a full refund, provided order preparation has not begun.</p>
      <p>After 24 hours, approved cancellations are subject to a cancellation fee of 10% of the order total or $3, whichever is greater. This fee helps offset payment processing, administrative expenses and the costs associated with reserving and preparing plant material.</p>
      <p>Once an order has been prepared for shipment or shipped, we are unable to accommodate cancellations.</p>
      <p>Cancellation fees do not apply to orders canceled by Snohomishire, cancellations resulting from shipping delays, or situations where a full refund is required by law.</p>
    </>
  );
}

export function CancellationNotice() {
  return (
    <div className="cancellation-notice">
      <strong>Order cancellations</strong>
      <p>Cancel within 24 hours for a full refund if preparation hasn’t started. After 24 hours, approved cancellations incur a fee of <strong>10% of the order total or $3, whichever is greater</strong>. Once prepared for shipment or shipped, orders can’t be canceled.</p>
      <details>
        <summary>Full terms and fee exceptions</summary>
        <CancellationTerms />
      </details>
    </div>
  );
}
