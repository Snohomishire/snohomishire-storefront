# Seasonal shipping scheduler

The ZIP lookup uses the unmodified zone values from [OSU PRISM's USDA 2023 ZIP-code table](https://prism.oregonstate.edu/phzm/data/2023/phzm_us_zipcode_2023.csv); the JSON excludes records without valid ZIP/zone values. Not the official USDA Plant Hardiness Zone Map. Hardiness zones are estimates, not shipping forecasts.

Customer date selection is deliberately disabled in `app/lib/shipping-config.js`. The draft scionwood recommendations are not shipping windows. Before enabling, populate each product category and zone with confirmed start/end/recommended dates, set blackout Mondays, and confirm handling of mixed carts. Mid-February is under consideration for grafted trees; cuttings and dahlias are not confirmed. Test real checkout order attributes before enabling.

The lookup works without a paid API. Once enabled, cart preferences are written using Hydrogen's cart attributes, including ZIP, estimated zone, preferred shipping Monday, and weather-review status. Existing unrelated attributes are preserved. Final checkout shipping address may differ; review address against stored ZIP before releasing an order. Cart preferences are not guaranteed reservations and do not change Shopify shipping rates. Recheck the date if the cart changes.

Before dispatch, inspect destination and route forecasts for transit days; for scionwood review any high at or above 70°F, missing forecasts, or freezing conditions. Put the shipment on hold and notify the customer by email when conditions are unsafe. The helper implements the 70°F review threshold, but there is no automatic forecast polling or email integration. No shipping guarantee is made.

Tests: `node --test tests/shipping.test.mjs`. Build: `npm run build`.
