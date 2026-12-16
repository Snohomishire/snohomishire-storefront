import * as ScrollReact from 'react';
import {useState,useEffect} from 'react';
import {Link} from 'react-router';
const varieties = [{"name": "Baldwin", "handle": "baldwin-apple", "type": "store", "group": 4, "triploid": true, "pollenUncertain": false, "observation": false, "source": "Cummins Nursery; Fedco differs", "groupEnd": 4}, {"name": "Ben Davis", "handle": "ben-davis-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Benoni", "handle": "benoni-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Red Benoni record only; identity not confirmed"}, {"name": "Bietigheimer", "handle": "bietigheimer-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Home Orchard Society B; normalized", "groupEnd": 3}, {"name": "Black and Red", "handle": "black-and-red-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Oxford", "handle": "black-oxford-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Heirloom references (provisional)"}, {"name": "Black Rock Bashful", "handle": "black-rock-bashful-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Beauty", "handle": "black-rock-beauty-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Bubblegum", "handle": "black-rock-bubblegum-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Jubilee", "handle": "black-rock-jubilee-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Lime", "handle": "black-rock-lime", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Red", "handle": "black-rock-red-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Russet", "handle": "black-rock-russet", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Wealthy Davis", "handle": "wealthy-davis-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Willow King", "handle": "black-rock-willow-king-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Rock Yellow Summer", "handle": "black-rock-yellow-summer-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Strawberry", "handle": "black-strawberry-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Black Twig", "handle": "black-twig-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Roots to Fruits Nursery; Arizona Extension; regional estimate", "groupEnd": 4}, {"name": "Cherry Crush", "handle": "cherry-crush-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Colorado Orange", "handle": "colorado-orange-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Cox’s Orange Pippin", "handle": "coxs-orange-pippin-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Western Washington regional estimate", "groupEnd": 3}, {"name": "Crimson Crisp", "handle": "crimson-crisp-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Cripps Pink", "handle": "cripps-pink-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Orange Pippin and NSW Agriculture; regional estimate", "groupEnd": 3}, {"name": "Dabinett", "handle": "dabinette-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Devonshire Quarrenden", "handle": "devonshire-quarrendon-apple", "type": "store", "group": 2, "triploid": false, "pollenUncertain": false, "observation": false, "source": "RHS flowering group 2; regional estimate", "groupEnd": 2}, {"name": "Duchess of Oldenburg", "handle": "duchess-of-oldenburg-apple", "type": "store", "group": 2, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Heirloom references (provisional)"}, {"name": "Elstar", "handle": "elstar-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Esopus Spitzenburg", "handle": "esopus-spitzenberg-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Heirloom references (provisional)"}, {"name": "Ginger Gold", "handle": "ginger-gold-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Cummins Nursery", "groupEnd": 4}, {"name": "Jacobs Sweet", "handle": "jacobs-sweet-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Rediscovered in 2024; bloom timing under observation.", "groupEnd": null}, {"name": "Jonathan", "handle": "jonathan-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Purdue Extension; normalized", "groupEnd": 3}, {"name": "Liberty", "handle": "liberty-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Western Washington regional estimate", "groupEnd": 3}, {"name": "Maiden’s Blush", "handle": "maidens-blush-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Home Orchard Society; provisional regional estimate", "groupEnd": 4}, {"name": "Nero", "handle": "nero-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Northwest Greening", "handle": "northwest-greening-apple", "type": "store", "group": 5, "triploid": false, "pollenUncertain": false, "observation": false, "source": "USDA GRIN; late, normalized", "groupEnd": 5}, {"name": "November Peach", "handle": "november-peach-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Pink Parfait", "handle": "pink-parfait-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Shiawassee", "handle": "shiawassee-apple", "type": "store", "group": null, "triploid": false, "pollenUncertain": false, "observation": true, "source": "Bloom timing pending orchard observations"}, {"name": "Spartan", "handle": "spartan-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Tompkins County King", "handle": "tompkins-county-king-apple", "type": "store", "group": 5, "triploid": true, "pollenUncertain": false, "observation": false, "source": "Western Washington regional estimate", "groupEnd": 5}, {"name": "Wealthy", "handle": "wealthy-apple", "type": "store", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Heirloom references (provisional)"}, {"name": "Williams’ Pride", "handle": "williams-pride-apple", "type": "store", "group": 1, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Winter Banana", "handle": "winter-banana-apple", "type": "store", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Heirloom references (provisional)"}, {"name": "York Imperial", "handle": "york-imperial-apple", "type": "store", "group": 5, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Home Orchard Society D; normalized", "groupEnd": 5}, {"name": "Akane", "type": "common", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Braeburn", "type": "common", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Chehalis", "type": "common", "group": 2, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Cosmic Crisp", "type": "common", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Cortland", "type": "common", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Purdue Extension; normalized", "groupEnd": 3}, {"name": "Empire", "type": "common", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Purdue Extension; normalized", "groupEnd": 3}, {"name": "Enterprise", "type": "common", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Fuji", "type": "common", "group": 5, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Pacific Northwest regional estimate; normalized from relative bloom timing", "groupEnd": 5}, {"name": "Gala", "type": "common", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Pacific Northwest regional estimate; normalized from relative bloom timing", "groupEnd": 4}, {"name": "Golden Delicious", "type": "common", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Extension references: extended midseason bloom; group 4. Shaded window is approximate.", "groupEnd": 4, "extended": true, "bloomStart": 3, "bloomEnd": 4, "excellent": true}, {"name": "GoldRush", "type": "common", "group": 5, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Burnt Ridge Nursery; Western Washington regional estimate", "groupEnd": 5}, {"name": "Granny Smith", "type": "common", "group": 5, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Purdue Extension; late, normalized", "groupEnd": 5}, {"name": "Gravenstein", "type": "common", "group": 1, "triploid": true, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Honeycrisp", "type": "common", "group": 4, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Jonagold", "type": "common", "group": 3, "triploid": true, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "McIntosh", "type": "common", "group": 2, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Pacific Northwest regional estimate; normalized from relative bloom timing", "groupEnd": 2}, {"name": "Mutsu (Crispin)", "type": "common", "group": 3, "triploid": true, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Red Delicious", "type": "common", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Purdue Extension; normalized", "groupEnd": 3}, {"name": "Yellow Transparent", "type": "common", "group": 2, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Zestar!", "type": "common", "group": 1, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Dolgo", "type": "crab", "group": 2, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Whitney", "type": "crab", "group": 2, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional chart; provisional", "groupEnd": 2}, {"name": "Evereste", "type": "crab", "group": 3, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Regional references (provisional)"}, {"name": "Snowdrift", "type": "crab", "group": 5, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Western Washington regional estimate", "groupEnd": 5}, {"name": "Indian Summer", "type": "crab", "group": 5, "triploid": false, "pollenUncertain": false, "observation": false, "source": "Sky Nursery Puget Sound pollination chart; regional estimate", "groupEnd": 5}];
const labels = ['Early','Early–mid','Midseason','Mid–late','Late'];
function bloomLabel(v){return !v.group?(v.observation?'Under observation':'Unconfirmed'):v.groupEnd&&v.groupEnd!==v.group?`Groups ${v.group}–${v.groupEnd} (uncertain)`:labels[v.group-1]+(v.extended?' · Extended bloom':'');}
function inGroup(v,g){return !!v.group&&g>=(v.bloomStart||v.group)&&g<=(v.bloomEnd||v.groupEnd||v.group);}
function bloomClass(v,g){return !inGroup(v,g)?'':(v.triploid?'triploid':'active')+(uncertain(v)?' uncertain':v.extended&&g!==v.group?' extended':'');}
function compatible(donor,recipient){return !(donor.name==='Golden Delicious'&&recipient.name==='Jonagold');}
function uncertain(v){return !!v.groupEnd&&v.groupEnd!==v.group;}
function BloomCell({v,g}){
 const kind=bloomClass(v,g);
 const known=!!v.group&&!uncertain(v);
 const peak=known&&g===v.group;
 const pre=known&&g===v.group-1;
 const post=known&&g===v.group+1;
 const full=!!kind;
 const visible=full||pre||post;
 const shape=peak?' primary':full?' full':pre?' pre':post?' post':'';
 return <td className="sg-bloom-cell"><span className={'sg-bloom-tail '+(visible?(v.triploid?'triploid':'active'):'empty')+shape+(uncertain(v)&&full?' uncertain':'')} aria-label={peak?'Approximate peak bloom':uncertain(v)&&full?'Uncertain flowering classification':visible?'Estimated flowering window':'No assigned bloom'}>{peak?'PEAK':null}</span></td>;
}
function OrchardPlanner(){
 const [chosen,setChosen]=useState([]);
 const [next,setNext]=useState('');
 const [onlyStore,setOnlyStore]=useState(true);
 const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem('sg-orchard')||'[]');if(Array.isArray(saved))setChosen(saved.filter(n=>varieties.some(v=>v.name===n)));}catch{}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('sg-orchard',JSON.stringify(chosen))}catch{}},[chosen,ready]);
 const all=[...varieties].sort((a,b)=>a.name.localeCompare(b.name));
 const selected=all.filter(v=>chosen.includes(v.name));
 const overlap=(a,b)=>a.name!==b.name&&a.group&&b.group&&!uncertain(a)&&!uncertain(b)&&Math.max(0,(a.bloomStart||a.group)-(b.bloomEnd||b.group),(b.bloomStart||b.group)-(a.bloomEnd||a.group))<=1;
 const partners=v=>selected.filter(w=>!w.triploid&&!w.pollenUncertain&&compatible(w,v)&&overlap(v,w));
 const candidates=all.filter(v=>!chosen.includes(v.name)&&!v.triploid&&!v.pollenUncertain&&(!onlyStore||v.type==='store')&&selected.some(w=>compatible(v,w)&&overlap(v,w)));
 const add=n=>{if(n)setChosen(old=>old.includes(n)?old:[...old,n]);setNext('')};
 return <div className="sg-planner">
 <div className="sg-kicker">YOUR BACKYARD ORCHARD</div><div className="sg-plan-heading">
<h2>Plan your backyard orchard.</h2>
<button type="button" className="sg-plan-reset"
disabled={!chosen.length && !next && onlyStore}
onClick={()=>{
 if(chosen.length && !window.confirm('Clear all trees and start a new orchard?')) return;
 setChosen([]);
 setNext('');
 setOnlyStore(true);
}}>
<span aria-hidden="true">↻ </span>Start Over
</button>
</div>
 <p>Add trees you already grow or are considering buying.</p><p className="sg-poll-note"><strong>Research preview:</strong> published bloom groups are provisional and may vary by region. Potential matches indicate bloom overlap, not confirmed genetic compatibility or pollen fertility.</p>
 <h3>1. Add your apple trees</h3><div className="sg-plan-add"><select aria-label="Choose an apple variety" value={next} onChange={e=>setNext(e.target.value)}><option value="">Choose a variety…</option>{all.filter(v=>!chosen.includes(v.name)).map(v=><option key={v.name}>{v.name}</option>)}</select><button disabled={!next} onClick={()=>add(next)}>Add tree</button></div>
 {selected.map(v=><div className="sg-plan-row" key={v.name}><div><strong>{v.name}</strong><small>{v.triploid?'Triploid · ':v.pollenUncertain?'Pollen fertility disputed · ':''}{bloomLabel(v)}</small></div><button aria-label={'Remove '+v.name} onClick={()=>setChosen(old=>old.filter(n=>n!==v.name))}>Remove</button></div>)}
 <h3>2. Compare flowering periods</h3>
 {!selected.length?<p>Add a tree to start comparing.</p>:<><div className="sg-poll-scroll"><table><thead><tr><th>Variety</th>{labels.map((l,i)=><th key={l} title={l}>{l}</th>)}<th>Potential partners in your orchard</th></tr></thead><tbody>{selected.map(v=><tr key={v.name}><th scope="row">{v.name}{v.triploid?' *':''}</th>{labels.map((l,i)=><BloomCell key={l} v={v} g={i+1} />)}<td>{!v.group?'Unconfirmed':uncertain(v)?'Bloom group uncertain':partners(v).map(w=>w.name).join(', ')||'No known bloom match'}</td></tr>)}</tbody></table></div><p className="sg-poll-note">Dark green or gold: primary flowering group (approximate peak). Pale bars: estimated pre/post-peak bloom; not measured dates. Stripes: uncertain classification, not bloom duration</p><div className="sg-plan-assessment" aria-live="polite">{selected.some(v=>!v.group)&&<p>Some bloom timings are unconfirmed.</p>}{selected.some(uncertain)&&<p>Striped groups indicate uncertain classifications, not measured bloom duration. These varieties are excluded from automatic matching.</p>}{selected.some(v=>v.triploid)&&<p>Triploid selected: plan for two additional mutually compatible pollen-producing varieties with overlapping bloom.</p>}{selected.some(v=>v.group&&!partners(v).length)?<p>Potential pollination gap: add another variety to compare.</p>:<p>Known bloom groups may overlap. Genetic compatibility and pollen fertility still need verification.</p>}</div></>}
 <h3>3. Explore potential partners</h3><label><input type="checkbox" checked={onlyStore} onChange={e=>setOnlyStore(e.target.checked)}/> Show only Snohomishire varieties</label>
 {!candidates.length&&<p>No potential matches to display yet.</p>}{candidates.map(v=><div className="sg-plan-row" key={v.name}><div><strong>{v.handle?<Link to={'/products/'+v.handle}>{v.name} ↗</Link>:v.name}</strong><small>{v.excellent?'Excellent pollenizer · ':''}Possible bloom overlap with {selected.filter(w=>compatible(v,w)&&overlap(v,w)).map(w=>w.name).join(', ')}</small></div><button onClick={()=>add(v.name)}>Compare</button></div>)}
 <small>Your selection is saved on this browser.</small>
 </div>;
}

export default function ApplePollinationChart(){
 const [search,setSearch]=useState('');
 const [type,setType]=useState('all');
 const [group,setGroup]=useState('all');
 const [sort,setSort]=useState('name');
 const rows=varieties.filter(v=>v.name.toLowerCase().includes(search.toLowerCase())&&(type==='all'||v.type===type)&&(group==='all'||(group==='unknown'?!v.group:group==='triploid'?v.triploid:inGroup(v,Number(group))))).sort((a,b)=>(sort==='bloom'?(a.group||99)-(b.group||99):0)||a.name.localeCompare(b.name));
 return <section className="sg-section sg-poll-chart">
 
 <div className="sg-kicker">THE ORCHARD REFERENCE</div><h2>Apple pollination chart.</h2>
 <p>Compare our apple varieties with familiar backyard apples and crabapples.</p>
 <p className="sg-poll-note"><strong>Research dataset:</strong> flowering groups are provisional. Unconfirmed varieties are not assigned a group. Black Rock seedlings are under observation.</p>
 <div className="sg-poll-controls">
 <label>Search varieties<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="e.g. Honeycrisp"/></label>
 <label>Variety type<select value={type} onChange={e=>setType(e.target.value)}><option value="all">All varieties</option><option value="store">Snohomishire</option><option value="common">Common apples</option><option value="crab">Crabapples</option></select></label>
 <label>Flowering group<select value={group} onChange={e=>setGroup(e.target.value)}><option value="all">All groups</option>{labels.map((l,i)=><option key={l} value={i+1}>{i+1} · {l}</option>)}<option value="unknown">Unconfirmed</option><option value="triploid">Triploid</option></select></label>
 <label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="name">Variety name</option><option value="bloom">Flowering group</option></select></label></div>
 <p aria-live="polite">{rows.length} of {varieties.length} varieties</p>
 <ScrollablePollinationChart><div className="sg-poll-scroll"><table><thead><tr><th scope="col">Variety</th>{labels.map((l,i)=><th scope="col" key={l} title={l}>{l}</th>)}<th scope="col">Bloom status</th></tr></thead><tbody>{rows.map(v=><tr key={v.name}><th scope="row">{v.handle?<Link to={'/products/'+v.handle}>{v.name} ↗</Link>:v.name}<small>{v.type==='store'?'Snohomishire':v.type==='crab'?'Crabapple':'Reference variety'}{v.triploid?' · Triploid*':v.pollenUncertain?' · Pollen fertility disputed':''}</small></th>{labels.map((l,i)=><BloomCell key={l} v={v} g={i+1} />)}<td>{bloomLabel(v)}</td></tr>)}</tbody></table>{!rows.length&&<p>No matching varieties.</p>}</div></ScrollablePollinationChart>
 <p className="sg-poll-note"><strong>Pacific Northwest · USDA Zone 8b</strong><br/>Pollination groups and flowering windows are approximate regional estimates adapted to growing conditions in Western Washington. Actual bloom timing may vary depending on location, elevation, microclimate, seasonal weather and growing conditions. Use this chart as a planning guide rather than a fixed flowering calendar.</p>
 <p className="sg-poll-note">Dark green or gold: primary flowering group (approximate peak). Pale bars: estimated pre/post-peak bloom; not measured dates. Stripes: uncertain classification, not bloom duration. * Triploids should not be relied upon as pollen sources. Striped markers indicate uncertain flowering groups, not bloom duration. Pale green indicates estimated pre/post-peak flowering; dark green indicates the primary group. Golden Delicious is an excellent pollenizer but is not recommended for Jonagold. Overlapping bloom does not guarantee genetic compatibility.</p>
 
<OrchardPlanner />
</section>;
}


function ScrollablePollinationChart({children}) {
  const container = ScrollReact.useRef(null);
  const [hasMore, setHasMore] = ScrollReact.useState(false);

  ScrollReact.useEffect(() => {
    const el = container.current?.querySelector('.sg-poll-scroll');
    if (!el) return;

    const update = () => {
      setHasMore(
        el.scrollHeight - el.scrollTop - el.clientHeight > 5
      );
    };

    el.addEventListener('scroll', update, {passive: true});

    const observer = new ResizeObserver(update);
    observer.observe(el);

    const table = el.querySelector('table');
    if (table) observer.observe(table);

    update();

    return () => {
      el.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={container}
      className="hw-scroll-container sg-poll-all-varieties"
    >
      {children}
      <div
        className={'hw-scroll-indicator' + (hasMore ? ' visible' : '')}
        aria-hidden={!hasMore}
      >
        <span>Scroll to see more varieties</span>
        <span className="hw-scroll-arrow" aria-hidden="true">⌄</span>
      </div>
    </div>
  );
}
