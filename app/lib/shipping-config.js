// Operational settings. Do not enable until every product type has confirmed
// windows, blackout dates, weather policy and fulfillment procedure.
export const shippingConfig = {
  enabled: false,
  season: 2027,
  scionwoodReviewHighF: 70,
  // Draft recommendations, not booking windows.
  recommendedScionwood: {
    1: '2027-04-19', 2: '2027-04-19', 3: '2027-04-05',
    4: '2027-03-22', 5: '2027-03-08', 6: '2027-02-22',
    7: '2027-02-08', 8: '2027-01-25', 9: '2027-01-11', 10: '2027-01-11',
  },
  // Keyed by product type, then numeric zone. Each entry:
  // {start: 'YYYY-MM-DD', end: 'YYYY-MM-DD', recommended: 'YYYY-MM-DD'}
  windows: {scionwood: {}, trees: {}, cuttings: {}, dahlias: {}},
  blackoutDates: [],
};
