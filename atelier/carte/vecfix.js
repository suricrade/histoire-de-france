const fs=require("fs"),t=require("topojson-client"),s=require("topojson-simplify"),d=require("d3-geo");
const o=JSON.parse(fs.readFileSync("out/terre.json"));const W=4096;
const P=c=>{const p=d.geoMercator().scale(W/2/Math.PI).translate([W/2,W/2]).precision(.05);if(c)p.clipExtent(c);return p};
const go=(file,min,clip,dg)=>{let l=JSON.parse(fs.readFileSync("node_modules/world-atlas/"+file));l=s.simplify(s.presimplify(l),min);const p=d.geoPath(P(clip)).digits(dg);let r="";
for(const f of t.feature(l,l.objects.land).features){const g=f.geometry;for(const c of g.type==="Polygon"?[g.coordinates]:g.coordinates){let q={type:"Polygon",coordinates:c};if(d.geoArea(q)>2*Math.PI)q.coordinates=c.map(x=>[...x].reverse());r+=p(q)||""}}return r};
o.world=go("land-50m.json",.02,null,1);o.europe=go("land-10m.json",.0006,o.boxE,2);
fs.writeFileSync("/home/user/histoire/app/carte/terre.json",JSON.stringify(o));console.log(o.world.length,o.europe.length)
