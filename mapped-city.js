/* PLASS Taxi: offline mapped city road networks and vector maps.
   Geometry: OpenStreetMap contributors (ODbL), from PLASS World Driving Simulator.
   The graph honors stored one-way street directions; traffic and fares are simulated. */
'use strict';
const MILES=1609.344,ROAD_MPH=[36,27,23,19,12],CAR_COLORS=['#fff','#f4b938','#1d9b66','#3189c6','#9565c4'];
class MinHeap{
 constructor(){this.a=[]}
 push(v,d){let a=this.a,i=a.length;a.push([v,d]);while(i){let p=(i-1)>>1;if(a[p][1]<=d)break;a[i]=a[p];i=p}a[i]=[v,d]}
 pop(){let a=this.a,top=a[0],last=a.pop();if(a.length){let i=0;while(i*2+1<a.length){let j=i*2+1;if(j+1<a.length&&a[j+1][1]<a[j][1])j++;if(a[j][1]>=last[1])break;a[i]=a[j];i=j}a[i]=last}return top}
 get length(){return this.a.length}
}
class MappedCity{
 constructor(data,config){
  this.config=config;this.data=data;this.nodes=data.nodes;this.graph=data.nodes.map(()=>[]);this.reverse=data.nodes.map(()=>[]);this.trees=new Map();this.spawns=[];this.edgeMap=new Map();
  for(const [ids,name,w,one,type] of data.roads)for(let i=1;i<ids.length;i++){
   const u=ids[i-1],v=ids[i];if(u===v)continue;
   const length=Math.hypot(this.nodes[u][0]-this.nodes[v][0],this.nodes[u][1]-this.nodes[v][1]);if(length<0.01)continue;
   const add=(u,v)=>{let e={u,v,length,name:name||'Local street',type,mph:ROAD_MPH[type]||19};this.graph[u].push(e);this.reverse[v].push(e);let key=u+':'+v;if(!this.edgeMap.has(key)||e.mph>this.edgeMap.get(key).mph)this.edgeMap.set(key,e)};
   if(one>=0)add(u,v);if(one<=0)add(v,u);
  }
  this.connected=this.mainComponent();this.spawns=[...this.connected].filter(i=>this.graph[i].some(e=>e.type<4&&this.connected.has(e.v)));
  if(this.spawns.length<20)throw Error('Mapped street network incomplete.');
  this.places=config.destinations.map(([name,lat,lon])=>{
   let x=(lon-data.origin[0])*111320*Math.cos(data.origin[1]*Math.PI/180),y=(data.origin[1]-lat)*111320;
   let node=this.nearest(x,y),point=this.point(node);return {...point,name,lat,lon,snapMeters:Math.hypot(point.x-x,point.y-y)}
  });
  if(this.places.length<2||new Set(this.places.map(p=>p.node)).size!==this.places.length||this.places.some(p=>p.snapMeters>300))throw Error('Mapped destinations are not connected to nearby streets.');
  let [x0,y0,x1,y1]=data.bounds;
  this.garage={...this.point(this.nearest(config.id==='sacramento'?-510:x0+(x1-x0)*.25,config.id==='sacramento'?480:y0+(y1-y0)*.75)),name:'Simulated service hub'};
  this.fuelStation={...this.point(this.nearest(config.id==='sacramento'?450:x0+(x1-x0)*.75,config.id==='sacramento'?430:y0+(y1-y0)*.75)),name:'Simulated refueling hub'};
 }
 mainComponent(){
  const n=this.nodes.length,seen=new Uint8Array(n),order=[];
  for(let root=0;root<n;root++){if(seen[root])continue;let stack=[root];while(stack.length){let u=stack.pop();if(u<0){order.push(~u);continue}if(seen[u])continue;seen[u]=1;stack.push(~u);for(let e of this.graph[u])if(!seen[e.v])stack.push(e.v)}}
  seen.fill(0);let best=[];for(let i=order.length-1;i>=0;i--){let root=order[i];if(seen[root])continue;let component=[],stack=[root];seen[root]=1;while(stack.length){let u=stack.pop();component.push(u);for(let e of this.reverse[u])if(!seen[e.u]){seen[e.u]=1;stack.push(e.u)}}if(component.length>best.length)best=component}return new Set(best);
 }
 nearest(x,y){let best=-1,d=Infinity;for(let i of this.spawns){let p=this.nodes[i],v=(p[0]-x)**2+(p[1]-y)**2;if(v<d){d=v;best=i}}return best}
 point(node){let p=this.nodes[node];return {node,x:p[0],y:p[1]}}
 spawn(){return this.point(this.spawns[Math.floor(Math.random()*this.spawns.length)])}
 tree(dest){if(this.trees.has(dest))return this.trees.get(dest);
  let n=this.nodes.length,dist=new Float64Array(n).fill(Infinity),meters=new Float64Array(n).fill(Infinity),next=new Int32Array(n).fill(-1),heap=new MinHeap();dist[dest]=0;meters[dest]=0;heap.push(dest,0);
  while(heap.length){let [v,d]=heap.pop();if(d!==dist[v])continue;for(let e of this.reverse[v]){if(!this.connected.has(e.u))continue;let dt=e.length/MILES/e.mph*60,alt=d+dt*(e.type===4?1.25:1);if(alt<dist[e.u]){dist[e.u]=alt;meters[e.u]=meters[v]+e.length;next[e.u]=v;heap.push(e.u,alt)}}}
  let result={dist,meters,next};this.trees.set(dest,result);return result;
 }
 route(start,dest){if(!this.connected.has(start)||!this.connected.has(dest))return null;let t=this.tree(dest),path=[start],u=start,minutes=0;
  while(u!==dest&&path.length<=this.nodes.length){let v=t.next[u];if(v<0)return null;let e=this.edgeMap.get(u+':'+v);if(!e)return null;minutes+=e.length/MILES/e.mph*60;path.push(v);u=v}
  return u===dest?{nodes:path,miles:t.meters[start]/MILES,minutes}:null;
 }
 startNode(a){return a.route&&a.cursor<a.route.length?a.route[a.cursor]:a.node}
 distance(a,b){let start=this.startNode(a),dest=b.node;if(!this.connected.has(start)||!this.connected.has(dest))return Infinity;let p=this.nodes[start],extra=Math.hypot(p[0]-a.x,p[1]-a.y);return (this.tree(dest).meters[start]+extra)/MILES}
 assign(a,target){let start=this.startNode(a),path=this.route(start,target.node);if(!path)return false;a.target=target;a.route=path.nodes;let p=this.nodes[start];a.cursor=Math.hypot(p[0]-a.x,p[1]-a.y)<.05?1:0;return true}
 move(a,delta){let meters=0;
  while(a.cursor<a.route.length&&delta>0){
   let n=a.route[a.cursor],p=this.nodes[n],dx=p[0]-a.x,dy=p[1]-a.y,d=Math.hypot(dx,dy);
   let edge=this.edgeMap.get(a.node+':'+n),mph=edge?.mph||19,rate=mph*MILES/60,travel=Math.min(d,rate*delta);
   if(d>0.001){a.angle=Math.atan2(dy,dx);a.street=edge?.name||a.street||'Local street';a.x+=dx/d*travel;a.y+=dy/d*travel;meters+=travel;delta-=travel/rate}
   if(d<=travel+.001){a.x=p[0];a.y=p[1];a.node=n;a.cursor++}else break;
  }
  return {miles:meters/MILES,arrived:a.cursor>=a.route.length}
 }
 remaining(a){return [[a.x,a.y],...(a.route||[]).slice(a.cursor||0).map(i=>this.nodes[i])]}
}
async function loadMappedCity(config){
 const response=await fetch('./'+config.file);if(!response.ok)throw Error(config.name+' street data unavailable ('+response.status+')');
 const buf=await response.arrayBuffer();const raw=new Uint8Array(buf)[0]===31?await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text():new TextDecoder().decode(buf);
 return new MappedCity(JSON.parse(raw),config);
}
class CityMap{
 constructor(canvas,city){
  this.el=canvas;this.c=canvas.getContext('2d');this.city=city;this.base=document.createElement('canvas');this.base.width=canvas.width;this.base.height=canvas.height;this.zoom=1;this.cx=0;this.cy=0;this.dirty=true;this.drag=null;this.wasDragged=false;this.onSelect=null;this.events=new AbortController();const eventOptions={signal:this.events.signal};
  this.roadLabels=new Map();
  for(let [ids,name,w,one,type] of city.data.roads){if(!name||type>3||/Alley|Ramp|Freeway/.test(name))continue;for(let i=1;i<ids.length;i++){let a=city.nodes[ids[i-1]],b=city.nodes[ids[i]],d=Math.hypot(a[0]-b[0],a[1]-b[1]),old=this.roadLabels.get(name);if(!old||d>old.d)this.roadLabels.set(name,{a,b,d,type})}}
  const pointer=e=>({x:(e.clientX-canvas.getBoundingClientRect().left)*canvas.width/canvas.getBoundingClientRect().width,y:(e.clientY-canvas.getBoundingClientRect().top)*canvas.height/canvas.getBoundingClientRect().height});
  canvas.addEventListener('pointerdown',e=>{this.drag={...pointer(e),cx:this.cx,cy:this.cy};this.wasDragged=false;canvas.setPointerCapture?.(e.pointerId)},eventOptions);
  canvas.addEventListener('pointermove',e=>{if(!this.drag)return;let p=pointer(e),dx=p.x-this.drag.x,dy=p.y-this.drag.y;if(Math.hypot(dx,dy)>4)this.wasDragged=true;if(this.wasDragged){this.cx=this.drag.cx-dx/this.scale;this.cy=this.drag.cy-dy/this.scale;this.clamp();this.dirty=true}},eventOptions);
  canvas.addEventListener('pointerup',e=>{if(this.drag&&!this.wasDragged)this.onSelect?.(this.toWorld(pointer(e)));this.drag=null},eventOptions);
  canvas.addEventListener('pointercancel',()=>this.drag=null,eventOptions);
  canvas.addEventListener('wheel',e=>{e.preventDefault();this.changeZoom(e.deltaY<0?1.2:1/1.2)},{passive:false,signal:this.events.signal});
  this.fit();
 }
 destroy(){this.events.abort();this.onSelect=null}
 resize(){let w=Math.round(this.el.clientWidth||0);if(w<100||w===this.el.width)return;let h=Math.round(w*760/960);this.el.width=w;this.el.height=h;this.base.width=w;this.base.height=h;this.dirty=true}
 get scale(){let [x0,y0,x1,y1]=this.city.data.bounds;return Math.min((this.el.width-34)/(x1-x0),(this.el.height-34)/(y1-y0))*this.zoom}
 clamp(){let [x0,y0,x1,y1]=this.city.data.bounds;this.cx=Math.max(x0,Math.min(x1,this.cx));this.cy=Math.max(y0,Math.min(y1,this.cy))}
 changeZoom(f){this.zoom=Math.max(1,Math.min(6,this.zoom*f));this.clamp();this.dirty=true}
 fit(points){
  this.resize();let [x0,y0,x1,y1]=this.city.data.bounds;
  if(points?.length){x0=Math.min(...points.map(p=>p[0]));x1=Math.max(...points.map(p=>p[0]));y0=Math.min(...points.map(p=>p[1]));y1=Math.max(...points.map(p=>p[1]));}
  this.cx=(x0+x1)/2;this.cy=(y0+y1)/2;this.zoom=1;
  if(points?.length){const base=this.scale;this.zoom=Math.max(1,Math.min(4.6,Math.min((this.el.width-Math.min(90,this.el.width*.19))/Math.max(160,x1-x0),(this.el.height-Math.min(90,this.el.height*.19))/Math.max(160,y1-y0))/base))}
  this.clamp();this.dirty=true;
 }
 fromWorld(p){return [(p[0]-this.cx)*this.scale+this.el.width/2,(p[1]-this.cy)*this.scale+this.el.height/2]}
 toWorld(p){return {x:(p.x-this.el.width/2)/this.scale+this.cx,y:(p.y-this.el.height/2)/this.scale+this.cy}}
 trace(c,pts,close=false){if(!pts.length)return;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);if(close)c.closePath()}
 renderBase(){
  let c=this.base.getContext('2d'),d=this.city.data,w=this.el.width,h=this.el.height,s=this.scale;
  c.setTransform(1,0,0,1,0,0);c.fillStyle='#e9ede8';c.fillRect(0,0,w,h);
  c.setTransform(s,0,0,s,w/2-this.cx*s,h/2-this.cy*s);
  for(let poly of d.parks){this.trace(c,poly,true);c.fillStyle='#cbdcc1';c.fill()}
  for(let poly of d.water){this.trace(c,poly,true);c.fillStyle='#abcbd9';c.fill()}
  for(let building of d.buildings){this.trace(c,building[0],true);c.fillStyle='#d5d9d4';c.fill();c.strokeStyle='#c3cac2';c.lineWidth=.7/s;c.stroke()}
  c.lineCap='round';c.lineJoin='round';
  for(let outline of [true,false])for(let [ids,name,width,one,type] of d.roads){let pts=ids.map(i=>d.nodes[i]);this.trace(c,pts);c.lineWidth=Math.max(width,1.7/s)+(outline?1.9/s:0);c.strokeStyle=outline?'#bcc6bd':type===0?'#ecd9a2':type===1?'#fff9e9':type===4?'#f2f4ef':'#fff';c.stroke()}
  c.setTransform(1,0,0,1,0,0);c.font='600 10px system-ui';c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';
  let reserved=[];
  for(let [name,o] of [...this.roadLabels].sort((a,b)=>a[1].type-b[1].type||b[1].d-a[1].d)){
   let [ax,ay]=this.fromWorld(o.a),[bx,by]=this.fromWorld(o.b),x=(ax+bx)/2,y=(ay+by)/2;let width=c.measureText(name).width;
   if(x<width/2+8||x>w-width/2-8||y<12||y>h-12||Math.hypot(bx-ax,by-ay)<width*.68||reserved.some(p=>Math.hypot(p[0]-x,p[1]-y)<52))continue;
   let angle=Math.atan2(by-ay,bx-ax);if(angle>Math.PI/2)angle-=Math.PI;if(angle< -Math.PI/2)angle+=Math.PI;
   c.save();c.translate(x,y);c.rotate(angle);c.lineWidth=3;c.strokeStyle='#ffffffd9';c.strokeText(name,0,0);c.fillStyle='#6b766e';c.fillText(name,0,0);c.restore();reserved.push([x,y])
  }
  this.dirty=false;
 }
 path(pts,color,width=4,dashed=false){if(!pts?.length)return;let c=this.c;c.save();this.trace(c,pts.map(p=>this.fromWorld(p)));c.lineJoin='round';c.lineCap='round';c.lineWidth=width+3;c.strokeStyle='#fff';c.stroke();c.lineWidth=width;c.strokeStyle=color;if(dashed)c.setLineDash([8,6]);c.stroke();c.restore()}
 dot(p,color,label){let [x,y]=this.fromWorld([p.x,p.y]),c=this.c;c.save();c.beginPath();c.arc(x,y,label?10:4,0,Math.PI*2);c.fillStyle=color;c.fill();c.lineWidth=label?2.5:1.3;c.strokeStyle='#fff';c.stroke();if(label){c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='bold 11px system-ui';c.fillText(label,x,y+.5)}c.restore()}
 car(a,selected=false,subtle=false){let [x,y]=this.fromWorld([a.x,a.y]),c=this.c;if(x<-15||x>this.el.width+15||y<-15||y>this.el.height+15)return;c.save();c.translate(x,y);if(selected){c.beginPath();c.arc(0,0,13,0,Math.PI*2);c.fillStyle='#f9ecae';c.fill();c.strokeStyle='#a76c16';c.lineWidth=2;c.stroke()}c.rotate(a.angle||0);let size=selected?1.4:subtle?.75:1;c.scale(size,size);c.shadowColor='#25352d55';c.shadowBlur=2;c.fillStyle=a.offline?'#afb8b2':CAR_COLORS[a.state]||CAR_COLORS[0];c.strokeStyle='#344a41';c.lineWidth=1;c.beginPath();c.roundRect(-7,-4,14,8,3);c.fill();c.stroke();c.fillStyle='#394b4d';c.fillRect(-1.5,-3,4,6);c.restore()}
 mapKey(){let c=this.c,w=this.el.width,h=this.el.height,s=this.scale;c.save();c.fillStyle='#fff';c.strokeStyle='#9aa99c';c.lineWidth=1;c.fillRect(12,h-36,104,25);c.strokeRect(12,h-36,104,25);let meters=[500,200,100,50,20,10].find(m=>m*s<=76)||10;let pixels=meters*s;c.fillStyle='#314339';c.font='10px system-ui';c.textAlign='left';c.fillText(meters+' m',18,h-24);c.fillRect(18,h-19,pixels,2);c.fillRect(18,h-21,2,6);c.fillRect(18+pixels-2,h-21,2,6);c.fillStyle='#fff';c.beginPath();c.arc(w-25,25,16,0,Math.PI*2);c.fill();c.strokeStyle='#9aa99c';c.stroke();c.fillStyle='#244539';c.font='bold 12px system-ui';c.textAlign='center';c.fillText('N',w-25,20);c.beginPath();c.moveTo(w-25,23);c.lineTo(w-30,34);c.lineTo(w-25,31);c.lineTo(w-20,34);c.closePath();c.fill();c.restore()}
 draw({cars=[],requests=[],selected=null,route=null,approach=null,ride=false,points=[]}={}){
  this.resize();if(this.dirty)this.renderBase();let c=this.c;c.clearRect(0,0,this.el.width,this.el.height);c.drawImage(this.base,0,0);
  if(route)this.path(route,'#1c7955',5);if(approach)this.path(approach,'#d69a19',4,true);
  if(!ride)for(let p of this.city.places)this.dot(p,'#416f58');if(!ride)for(let q of requests)this.dot(q.a,'#c84752');
  for(let a of cars)if(a!==selected)this.car(a,false,ride);if(selected)this.car(selected,true);
  for(let p of points)this.dot(p.point,p.color,p.label);
  this.mapKey();
 }
}
