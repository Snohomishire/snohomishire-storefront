import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {cardVariant,productDescription,categories} from '../app/lib/catalog.js';

test('stock filtering distinguishes trees from wood in both directions',()=>{
  const variant=(title,availableForSale,amount)=>({title,availableForSale,price:{amount},selectedOptions:[{value:title}]});
  for(const tree of [true,false]){
    const product={variants:{nodes:[variant('Scionwood',!tree,6),variant('Dwarf Tree',tree,40),variant('Semi-Dwarf Tree',false,60)]}};
    assert.equal(cardVariant(product,'apple-scions').availableForSale,!tree);
    assert.equal(cardVariant(product,'grafted-apple-trees').availableForSale,tree);
    assert.equal(cardVariant(product).availableForSale,true);
  }
});
test('SEO snippets keep short descriptions intact and bound long ones',()=>{
  assert.equal(productDescription({title:'Bartlett Pear',description:'Bartlett is a pear.'}),'Bartlett is a pear.');
  assert.ok(productDescription({title:'Baldwin',description:'Apple '.repeat(60)}).length <=160);
  assert.match(productDescription({title:'Baldwin'}),/Baldwin/);
  assert.equal(Object.keys(categories).length,7);
});
test('sitemap covers every guide, with no duplicate or draft URLs',()=>{
  const map=readFileSync('public/nursery-sitemap.xml','utf8');
  const urls=Array.from(map.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1]);
  assert.equal(new Set(urls).size,urls.length);
  for(const file of readdirSync('app/routes').filter(f=>f.startsWith('growing-guide.')))
    assert.ok(urls.includes('https://snohomishire.com/growing-guide/'+file.split('.')[1]));
  assert.ok(urls.every(u=>!u.includes('frontpage')&&!u.includes('checkout')));
});
