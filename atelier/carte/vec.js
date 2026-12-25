const fs=require("fs"),t=require("topojson-client"),s=require("topojson-simplify"),ts=require("topojson-server"),d=require("d3-geo");
const W=4096,R=n=>JSON.parse(fs.readFileSync(n));
const P=(clip)=>{const p=d.geoMercator().scale(W/2/Math.PI).translate([W/2,W/2]).precision(.05);if(clip)p.clipExtent(clip);return p};
const path=(f,clip,dg)=>d.geoPath(P(clip)).digits(dg)(f);
const xy=(lo,la)=>P()([lo,la]);
const box=(w,so,e,n)=>[xy(w,n),xy(e,so)];
let l10=R("node_modules/world-atlas/land-10m.json"),l50=R("node_modules/world-atlas/land-50m.json");
const simp=(topo,k,min)=>{let q=s.presimplify(topo);return s.simplify(q,min)};
const E=box(-14,28,49,62);
const cut=o=>o; 
const out={W,boxE:E};
out.world=path(t.feature(simp(l50,0,.02),l50.objects.land?simp(l50,0,.02).objects.land:0),null,1);
const a=simp(l10,0,.0006);out.europe=path(t.feature(a,a.objects.land),E,2);
const rv=R("ne_10m_rivers_lake_centerlines.json").features.filter(f=>f.geometry&&f.properties.scalerank<=6);
const big=rv.filter(f=>f.properties.scalerank<=4);
const mk=(fs_,clip,dg,m)=>{const tp=ts.topology({r:{type:"FeatureCollection",features:fs_}},1e6);const q=simp(tp,0,m);return path(t.feature(q,q.objects.r),clip,dg)};
out.riversW=mk(big,null,1,.05);
const eu=R("ne_10m_rivers_europe.json").features.filter(f=>f.geometry&&f.properties.scalerank<=11);
out.riversE=mk(rv,E,2,.0008);
out.riversF=mk(eu.filter(f=>{const c=f.geometry.type==="LineString"?f.geometry.coordinates:f.geometry.coordinates.flat();return c.some(p=>p[0]>-6&&p[0]<10.4&&p[1]>41.2&&p[1]<52)}),null,2,.0004);
out.lakes=mk(R("ne_50m_lakes.json").features.filter(f=>f.properties.scalerank<=4),null,2,.002);
fs.writeFileSync("out/terre.json",JSON.stringify(out));
for(const[y,n]of[["bc1","0001"],["100","0100"]]){const g=R("w_"+y+".json");
 const m={};for(const f of g.features){const N=f.properties.NAME;if(!N||!f.geometry)continue;(m[N.trim()]??=[]).push(f)}
 const res=[];for(const N in m){let p=mk(m[N],null,1,.01);if(!p)continue;const c=P()(d.geoCentroid({type:"FeatureCollection",features:m[N]}));const ar=d.geoArea({type:"FeatureCollection",features:m[N]});res.push({n:N,p,c:c.map(v=>+v.toFixed(1)),a:+(ar*1000).toFixed(1)})}
 fs.writeFileSync("out/monde-"+n+".json",JSON.stringify(res))}
