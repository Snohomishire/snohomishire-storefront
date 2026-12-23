import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lookupZone, shippingOptions, shippingAttributes, needsScionwoodWeatherReview, cartCategories} from '../app/lib/shipping.server.js';
import {shippingConfig} from '../app/lib/shipping-config.js';

test('2023 ZIP zones preserve leading zero and half-zone values', () => {
  assert.deepEqual(lookupZone('98290'), {zip:'98290',zone:'8b'});
  assert.deepEqual(lookupZone('01001'), {zip:'01001',zone:'6b'});
  for(const zip of ['99999','99501','96815','00601','abcde','9829','982900']) assert.equal(lookupZone(zip),null);
});
test('customer dates are off until config is enabled', () => {
  assert.equal(shippingConfig.enabled, false);
  assert.deepEqual(shippingOptions('8b',['scionwood'],'2026-12-23'),[]);
});
test('only future Mondays in intersection; respect blackouts, recommend next eligible Monday', () => {
  const config = {enabled:true,blackoutDates:['2027-02-01'],windows:{
    scionwood:{8:{start:'2027-01-11',end:'2027-02-15',recommended:'2027-01-25'}},
    trees:{8:{start:'2027-01-25',end:'2027-02-22',recommended:'2027-02-01'}}
  }};
  assert.deepEqual(shippingOptions('8b',['scionwood','trees'],'2027-01-25',config),[
    {date:'2027-02-08',recommended:true},{date:'2027-02-15',recommended:false}
  ]);
  assert.deepEqual(shippingOptions('8b',['cuttings'],'2027-01-25',config),[]);
});
test('classify variant first and preserve unrelated Shopify attributes', () => {
  const cart={lines:{nodes:[{merchandise:{title:'Dwarf Tree',product:{title:'Apple Scionwood or Tree'}}},{merchandise:{title:'Scionwood'}}]}};
  assert.deepEqual(cartCategories(cart),['trees','scionwood']);
  const attrs=shippingAttributes([{key:'Other',value:'yes'},{key:'Shipping ZIP',value:'old'}],lookupZone('98290'),'2027-01-25',['scionwood']);
  assert.ok(attrs.some(a=>a.key==='Other'&&a.value==='yes'));
  assert.equal(attrs.filter(a=>a.key==='Shipping ZIP').length,1);
  assert.ok(attrs.some(a=>a.value==='2027-01-25'));
});
test('70°F, missing and incomplete forecast require review',()=>{
  assert.equal(needsScionwoodWeatherReview([68,69]),false);
  assert.equal(needsScionwoodWeatherReview([68,70]),true);
  assert.equal(needsScionwoodWeatherReview([68,null]),true);
  assert.equal(needsScionwoodWeatherReview([]),true);
});
