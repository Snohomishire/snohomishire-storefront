import test from 'node:test';
import assert from 'node:assert/strict';
import {isScionwoodVariant, scionStockLabel} from '../app/lib/scion-inventory.js';
import {getScionInventory, collectionScions, productScions} from '../app/lib/scion-inventory.server.js';

const scion = {id:'scion', title:'Scionwood', availableForSale:true, selectedOptions:[{name:'Size',value:'Scionwood'}]};
const tree = {id:'tree', title:'Dwarf Tree', availableForSale:true, selectedOptions:[{name:'Size',value:'Dwarf Tree'}]};
const product = {title:'Black Twig Apple', variants:{nodes:[scion,tree]}};

test('collection stock uses scionwood alone', () => {
  assert.equal(isScionwoodVariant(scion, product),true);
  assert.equal(isScionwoodVariant(tree, product),false);
  assert.deepEqual(collectionScions([product],'apple-scions'),[scion]);
  assert.equal(scionStockLabel(scion, 12),'12 available');
  assert.equal(scionStockLabel({...scion,availableForSale:false},0),'0 available');
  assert.equal(scionStockLabel(scion,null),'Available');
});

test('product variant selection queries scions and excludes trees', () => {
  assert.deepEqual(productScions({...product,selectedOrFirstAvailableVariant:tree,adjacentVariants:[scion]}),[scion]);
});

test('queries only requested IDs and safely handles unavailable inventory access', async () => {
  const storefront = {CacheNone:()=> 'no-cache',query:async (_,opts)=>{
    assert.deepEqual(opts.variables.ids,['scion']);
    assert.equal(opts.cache,'no-cache');
    return {nodes:[{id:'scion',quantityAvailable:7}]};
  }};
  assert.deepEqual(await getScionInventory(storefront,[scion,scion]),{scion:7});
  assert.deepEqual(await getScionInventory({...storefront,query:async()=>{throw new Error('Access denied')}},[scion]),{});
});
