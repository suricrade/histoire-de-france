const fs=require("fs"),d=require("d3-geo");const l=JSON.parse(fs.readFileSync("land10.geojson"));
const p=d.geoPath(d.geoMercator().scale(4096/2/Math.PI).translate([2048,2048]).precision(.05).clipExtent([[0,0],[4096,4096]])).digits(3);
const out=[];const fix=g=>d.geoArea(g)>2*Math.PI?{type:"Polygon",coordinates:g.coordinates.map(r=>[...r].reverse())}:g;const add=g=>{const s=p(fix(g));if(!s)return;for(const r of s.split("M").slice(1)){const q=r.replace("Z","").split("L").map(c=>c.split(",").map(Number));if(q.length>2)out.push(q)}};
for(const f of l.features){const g=f.geometry;if(g.type==="Polygon")add(g);else for(const c of g.coordinates)add({type:"Polygon",coordinates:c})}
fs.writeFileSync("rings.json",JSON.stringify(out));console.log(out.length)
