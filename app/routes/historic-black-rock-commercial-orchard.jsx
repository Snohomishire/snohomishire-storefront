import {useState} from 'react';
const photos = [
  {
    "name": "historic-panorama",
    "caption": "Orchard rows overlooking Lake Coeur d’Alene"
  },
  {
    "name": "historic-bloom",
    "caption": "The orchard in bloom"
  },
  {
    "name": "historic-portrait",
    "caption": "Two people standing among orchard trees"
  },
  {
    "name": "historic-building",
    "caption": "Black Rock Commercial Orchard building"
  },
  {
    "name": "historic-lakeside",
    "caption": "Lakeside building from the archives"
  },
  {
    "name": "historic-waterfront",
    "caption": "Activity along the waterfront"
  },
  {
    "name": "historic-hillside",
    "caption": "Early buildings above the shoreline"
  },
  {
    "name": "historic-rock",
    "caption": "Black Rock viewed from the lake"
  },
  {
    "name": "historic-shore",
    "caption": "The shoreline and hillside in earlier years"
  },
  {
    "name": "fruiting-tree",
    "caption": "Apple tree bearing fruit among forest trees"
  },
  {
    "name": "winter-tree",
    "caption": "Surviving tree in winter"
  },
  {
    "name": "lake-sunset",
    "caption": "Lake Coeur d’Alene at sunset"
  },
  {
    "name": "blossoms",
    "caption": "White blossoms in the orchard"
  },
  {
    "name": "blossom-detail",
    "caption": "Close view of a blossom"
  },
  {
    "name": "surviving-tree",
    "caption": "Mature tree surrounded by woodland"
  },
  {
    "name": "overgrown-tree",
    "caption": "Tree surrounded by tangled branches"
  },
  {
    "name": "orchard-clearing",
    "caption": "Clearing around a mature orchard tree"
  },
  {
    "name": "apple-cluster",
    "caption": "Apples growing on a surviving tree"
  },
  {
    "name": "woodland-tree",
    "caption": "Old tree in the woodland"
  },
  {
    "name": "weathered-trunk",
    "caption": "Weathered hollow trunk"
  },
  {
    "name": "striped-apple",
    "caption": "Red-striped apple growing on a branch"
  },
  {
    "name": "lake-day",
    "caption": "Lake Coeur d’Alene in daylight"
  }
];
export const meta = () => [{title:'Historic Black Rock Commercial Orchard | Snohomishire'},{name:'description',content:'The history and ongoing restoration of Black Rock Commercial Orchard in Idaho.'}];
const url = name => `/images/black-rock/${name}.webp`;
export default function BlackRockOrchard(){
 const [active,setActive]=useState(null);
 const photo=(name)=>{const p=photos.find(x=>x.name===name);return <figure key={name}><button type="button" onClick={()=>setActive(p)} aria-label={'Enlarge '+p.caption}><img src={url(name)} alt={p.caption} loading="lazy" /></button></figure>};
 return <div className="br-page"><style>{`
 .br-page{background:#f5f0e5;color:#34452e;font-family:Georgia,serif;line-height:1.75}.br-hero{background:#34452e;color:#f5f0e5;text-align:center;padding:65px 24px 35px}.br-hero h1{font-size:clamp(36px,6vw,70px);line-height:1.1;margin:18px auto;max-width:950px}.br-page h2{font-size:clamp(28px,4vw,42px);line-height:1.2;margin:12px 0 20px}.br-kicker{font:12px Arial,sans-serif;letter-spacing:2px;text-transform:uppercase}.br-body{max-width:1100px;margin:auto;padding:36px 24px}.br-section{padding:38px 0;border-bottom:1px solid #d4d2c4}.br-page p{margin:12px 0;font-size:17px}.br-page figure{margin:0}.br-page figure button{display:block;width:100%;padding:0;border:0;background:transparent;cursor:zoom-in}.br-page figure img{display:block;width:100%;height:auto}.br-page figcaption{font:13px/1.5 Arial,sans-serif;padding:10px 0;color:#626b59}.br-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:24px}.br-grid img{aspect-ratio:4/3;object-fit:contain;background:transparent}.br-pair{display:grid;grid-template-columns:1fr 1fr;gap:24px;align-items:center}.br-press{display:grid;grid-template-columns:1fr 280px;gap:36px;align-items:center;max-width:800px;margin:24px auto 0}.br-press figure{width:100%}@media(max-width:650px){.br-press{grid-template-columns:1fr;gap:24px}}.br-page a{color:inherit;text-decoration:underline}.br-sunset{margin:40px 0 0}.br-sunset img{width:100%;height:auto}.br-shop{background:#e5e8d9;text-align:center;padding:36px;margin:30px 0}.br-modal{position:fixed;inset:0;z-index:9999;background:#000e;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;color:white}.br-modal img{max-width:95vw;max-height:78vh;object-fit:contain}.br-modal button{color:white;background:#34452e;padding:10px 20px;margin:12px;border:1px solid white}.br-hero figure{max-width:850px;margin:28px auto 0}.br-hero figcaption{color:#e5e8d9}@media(max-width:650px){.br-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.br-pair{grid-template-columns:1fr}}
 `}</style><section className="br-hero"><div className="br-kicker">The Snohomishire Heritage Project</div><h1>Historic Black Rock Commercial Orchard</h1><p><em>Rediscovering the past. Preserving the future.</em></p>{photo('historic-panorama')}</section><div className="br-body"><a href="/">← Back to Snohomishire</a>
 <section className="br-section"><div className="br-kicker">01 · History</div><h2>The History of Black Rock</h2><div className="br-pair"><div><p>Overlooking Lake Coeur d’Alene, Idaho, Black Rock Commercial Orchard holds more than a century of fruit-growing history.</p><p>According to reporting in the Coeur d’Alene Press on November 6, 2021, Fredrick Johnson established the orchard in the 1890s. Records from 1897 describe 700 fruit trees, and Johnson filed a deed for 157 acres in 1901. The reported fruit-selling period continued through 1915.</p></div>{photo('historic-bloom')}</div><div className="br-grid">{['historic-building','historic-waterfront','historic-lakeside'].map(photo)}</div></section>
        <section
          className="br-section"
          id="black-rock-lithograph"
        >
          <div className="br-kicker">
            FROM THE ARCHIVES
          </div>

          <h2>A legacy in print.</h2>

          <figure style={{
            margin: '30px auto',
            maxWidth: '850px'
          }}>
            <a
              href="/images/black-rock/black-rock-lithograph.webp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/black-rock/black-rock-lithograph.webp"
                alt="Original Black Rock Commercial Orchards fruit crate lithograph"
                loading="lazy"
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  borderRadius: '4px',
                  boxShadow: '0 6px 24px rgba(0,0,0,0.12)'
                }}
              />
            </a>

            <figcaption style={{
              fontSize: '13px',
              fontStyle: 'italic',
              textAlign: 'center',
              marginTop: '14px'
            }}>
              Original Black Rock Commercial Orchards
              fruit crate label, Black Rock, Idaho.
              
            </figcaption>
          </figure>

          

          

          
        </section>

 <section className="br-section"><div className="br-kicker">02 · Our family</div><h2>Rediscovering a Forgotten Orchard</h2><div className="br-pair">{photo('fruiting-tree')}<div><p>The property has been in our family since the 1940s. Today, our family is working to rediscover, restore, and preserve the orchard and its living heritage for future generations.</p></div></div><div className="br-grid">{['overgrown-tree','orchard-clearing'].map(photo)}</div></section>
 <section className="br-section"><div className="br-kicker">03 · Preservation</div><h2>The Surviving Fruit Trees</h2><div className="br-grid">{['striped-apple','blossoms','weathered-trunk'].map(photo)}</div></section>
 
<section className="br-section" id="black-rock-video">
  <div className="br-kicker">04 · History &amp; restoration</div>
  <h2>Preserving the Past, Restoring the Orchard</h2>

  <div style={{
    maxWidth:'900px',
    margin:'24px auto 0',
    aspectRatio:'16 / 9',
    overflow:'hidden',
    borderRadius:'4px',
    background:'#20251e'
  }}>
    <iframe
      src="https://www.youtube-nocookie.com/embed/TI4WkGVQWi8"
      title="Black Rock Commercial Orchard"
      loading="lazy"
      style={{
        width:'100%',
        height:'100%',
        border:0,
        display:'block'
      }}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
    />
  </div>

  <p style={{
    textAlign:'center',
    fontSize:'13px',
    fontStyle:'italic'
  }}>
    The story of Black Rock Commercial Orchard and our family's efforts to preserve its living heritage.
  </p>

  <div style={{textAlign:'center'}}>
    <a
      href="https://youtu.be/TI4WkGVQWi8"
      target="_blank"
      rel="noopener noreferrer"
      style={{fontSize:'13px'}}
    >
      Watch on YouTube ↗
    </a>
  </div>
</section>

<section className="br-section"><div className="br-kicker">05 · Photo archives</div><h2>The Orchard Through Time</h2><div className="br-grid">{['historic-portrait','historic-hillside','historic-rock','historic-shore'].map(photo)}</div><p>Historical photograph dates and credits are being researched.</p></section>
 <section className="br-section"><div className="br-kicker">06 · Resources</div><h2>In the Press &amp; Further Reading</h2>

<div className="br-press">
  <div>
    <h3 style={{fontSize:'28px',marginBottom:'8px'}}>
      New life in an ancient orchard
    </h3>

    <p><em>Family bringing back apple obsession</em></p>

    <p style={{fontSize:'14px'}}>
      Coeur d’Alene Press · November 6, 2021 · Hannah Neff
    </p>
    <p>The story of our family's efforts to rediscover and restore Black Rock Commercial Orchard.</p>

    <a
      href="https://cdapress.com/news/2021/nov/06/new-life/"
      target="_blank"
      rel="noopener noreferrer"
      style={{display:'inline-block',marginTop:'16px',border:'1px solid #34452e',padding:'10px 20px',textDecoration:'none'}}
    >
      Read the original article ↗
    </a>
  </div>

  <figure style={{maxWidth:'280px',margin:'0 auto'}}>
    <a
      href="https://cdapress.com/news/2021/nov/06/new-life/"
      target="_blank"
      rel="noopener noreferrer"
    >
      <img
        src="/images/black-rock/black-rock-newspaper.webp"
        alt="Coeur d’Alene Press newspaper featuring Black Rock Commercial Orchard"
        loading="lazy"
        style={{
          width:'100%',
          height:'auto',
          boxShadow:'0 4px 16px rgba(0,0,0,0.12)'
        }}
      />
    </a>
  </figure>
</div>

</section><section className="br-shop"><h2>Help keep history growing.</h2><a href="/collections/historic-black-rock-commercial-orchard">Explore Black Rock Varieties ↗</a></section>
    <section className="br-sunset">
      {photo('lake-sunset')}
    </section></div>{active && <div className="br-modal" role="dialog" aria-modal="true" aria-label={active.caption} onClick={()=>setActive(null)} onKeyDown={e=>{if(e.key==='Escape')setActive(null)}}><button autoFocus onClick={()=>setActive(null)}>Close ×</button><img src={url(active.name)} alt={active.caption}/></div>}</div>;
}
