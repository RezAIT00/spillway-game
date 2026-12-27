import{Ap as ge,Bp as ai,Dl as ta,Dm as na,Dr as i,Du as a,Ea as o,Ep as s,Fp as c,Gp as l,Gu as u,Hf as d,Hp as f,Np as p,Om as m,Op as h,P as g,Pp as _,Qo as v,Rp as y,Sr as b,Tp as x,Uf as S,V as C,Vp as w,Vu as T,Yd as E,Zp as D,_f as O,am as k,bi as A,c as j,cf as M,da as ee,em as N,fm as P,ir as te,jp as F,kc as ne,km as re,l as I,m as ie,mt as ae,nm as L,p as oe,pi as se,qn as ce,rm as R,rn as le,u as ue,vf as de,vm as fe,wl as pe,wp as me}from"./index-BmHOcU29.js";import{t as he}from"./ends-DoLRU1rm.js";import{t as e}from"./three.tsl-Dyvd6UVB.js";function _e(e){let t=e.scene?.userData.ending;return t?.simple?t:null}var et=.15,tt=2.6,nt=4.15,rt=9.81,{smoothstep:it,clamp:at}=N,ot=e=>e.active?e.strength*Math.sin(Math.PI*Math.min(1,e.age/e.life)):0;function st(e){return e<=0?0:3.3*Math.sqrt(Math.min(1,e/.9))+2.5*it(e,1.1,4.4)+1.1*it(e,5.5,9)-1.2*it(e,13,34)}var ct=.35,lt=-3,ut=class{ctx;front=-14.15;frontBefore=this.front;speed=0;gap=14;time=0;intensity=0;squeeze=0;taken=-1;pushed=0;down=!1;channelLead=[lt,lt];bores=0;surges=Array.from({length:10},()=>({x:0,width:1,strength:0,age:0,life:1,back:0,active:!1,thrown:!1}));first=!0;untilSurge=0;burst=0;at={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};spot={distance:0,lateral:0};probe=new m;constructor(e){this.ctx=e}reset(){this.gap=14,this.first=!0,this.front=this.frontBefore=this.ctx.runner.distance-14-et,this.speed=this.time=this.intensity=this.burst=0,this.squeeze=this.squeezeAt(this.front),this.taken=-1,this.down=!1,this.untilSurge=.05,this.bores=0,this.leads();for(let e of this.surges)e.active=!1}step(e){let{ctx:t}=this;this.time+=e,this.frontBefore=this.front,this.gap=t.chase.gap,this.speed=t.chase.floodSpeed,this.pushed=t.chase.phase===`caught`?this.pushed+(_e(t)?.push??0)*e:0,this.front=t.runner.distance-this.gap-et+this.pushed,this.first&&(this.frontBefore=this.front),this.first=!1,this.squeeze=this.squeezeAt(this.front);let n=this.taken;if(this.taken=t.chase.phase===`caught`?n<0?0:n+e:-1,t.chase.lost&&t.runner.hit?.form===`trip`&&(this.down=!0),this.taken>=ct&&n<ct){let e=this.surges.find(e=>!e.active)??this.surges[0];Object.assign(e,{active:!0,thrown:!1,age:0,life:.85,x:at(t.runner.lateral*tt,-2,2),width:1.9,strength:2.1,back:9.5})}if(this.untilSurge-=e,this.untilSurge<=0){this.untilSurge=.16+t.random(`flood`)*.3;let e=this.surges.find(e=>!e.active);if(e){e.active=!0,e.thrown=!1,e.age=0,e.life=.9+t.random(`flood`)*.7,e.x=(t.random(`flood`)*2-1)*4.2,e.width=.9+t.random(`flood`)*1.3;let n=t.random(`flood`);e.strength=.45+1.5*n*n}}for(let n of this.surges){if(!n.active)continue;n.age+=e;let r=n.age/n.life;n.back=N.lerp(9.5,.6,r*r*(1.6-.6*r)),!n.thrown&&r>.72&&(n.thrown=!0,n.strength>.9&&(this.burst=Math.max(this.burst,Math.min(1,n.strength/1.9)),this.ctx.path.frameAt(this.front-n.back,this.at),this.probe.copy(this.at.position).addScaledVector(this.at.right,n.x).addScaledVector(this.at.up,st(n.back)+n.strength),t.events.emit(`surge`,{position:this.probe,strength:Math.min(1,n.strength/1.9)}))),r>=1&&(n.active=!1)}this.burst*=Math.exp(-e*3.2),t.chase.phase!==`ready`&&(this.bores+=e),this.leads(),this.intensity=at(.12+t.chase.pressure*.75+this.burst*.35,0,1)*(t.chase.phase===`ready`?.35:1)}leads(){let e=this.bores,t=it(e,0,3);this.channelLead[0]=N.lerp(lt,6.5+7.5*Math.sin(e*.83+1.2)*Math.sin(e*.31+.4),t),this.channelLead[1]=N.lerp(lt,7.5+8.5*Math.sin(e*.67+3.1)*Math.sin(e*.37+1.9),t)}squeezeAt(e){let t=0;for(let n of this.ctx.chunks)t=Math.max(t,dt(n,e));return t}heightOf(e,t){let n=this.front-e,r=this.squeezeAt(n),i=e-.45*(1+Math.sin(t*1.9+this.time*2.1)*Math.cos(t*.8-this.time*1.3)),a=st(i);if(a<=0)return-1/0;let o=it(i,.4,3);a+=((e,t,n)=>Math.sin(e*1.13+n*1.7+Math.sin(t*.61-n*.9)*1.3)*.5+Math.sin(e*2.21-n*2.3+t*.83)*.3+Math.sin(t*1.37+e*.47+n*1.1)*.35)(t,n,this.time)*.55*o;for(let n of this.surges){if(!n.active)continue;let r=(t-n.x)/n.width,i=(e-n.back)/1.7;a+=ot(n)*Math.exp(-r*r-i*i)*o}a*=1+.38*r;let s=Math.abs(t)-3.6500000000000004;return s>0&&(a-=r>.6?0:s*s*.95),a}heightAt(e,t){let{spot:n}=this;this.ctx.path.project(this.probe.set(e,0,t),this.front,n);let r=n.lateral*tt,i=r<0?0:1,a=Math.abs(r),o=this.front-n.distance;if(o>0){let e=a<6.8?this.heightOf(o,r):-1/0;if(a>4.15&&e<.9&&this.squeezeAt(n.distance)<.6)return a<6.8&&e>-6?e:-1/0;if(e>0)return e}if(a>2.6&&a<3.7){let e=o+this.channelLead[i];if(e>0)return-.45000000000000007+.95*Math.min(1,e/.8)}return-1/0}velocityAt(e,t,n){let{spot:r,at:i}=this;this.ctx.path.project(this.probe.set(e,0,t),this.front,r),this.ctx.path.frameAt(r.distance,i);let a=r.lateral*tt,o=Math.max(0,this.front-r.distance);n.copy(i.tangent).multiplyScalar(this.speed*(1+.25*Math.exp(-o/4)));let s=Math.abs(a)-nt;return s>0&&n.addScaledVector(i.right,Math.sign(a)*2.5).addScaledVector(i.up,-Math.sqrt(2*rt*s)),n}};function dt(e,t){let n=(e,n)=>Math.min(it(t,e-3.5,e+.5),1-it(t,n,n+3.5)),r=e.junction;if(r)return Math.max(n(r.arcStart+r.radius-10,r.arcStart+r.radius-7),n(r.arcEnd+2.5,r.arcEnd+5.5));let i=e.landmark;return i?.kind===`gateTower`?n(i.at-4.5,i.at+4.5):i?.kind===`greatGate`?n(i.at-5,i.at+5)*.4:0}var z={half:17,water:-1.6,bed:-4.6,row:6.9,pitch:12,foot:2.05,shaft:1.25,footTop:.92,top:20,kerb:4.3,kerbTop:.12,channel:-.45,atCorner:6.9,atGate:11,gate:5,doorHalf:3.1,doorHigh:10.2,doorDeep:3.8,doorTop:15},ft=e=>e.district===`pillarHall`;function pt(e){return ft(e)?e.hall??{from:6.5,to:1/0}:null}function mt(e){let t=e.from+(e.came?z.atCorner:z.atGate),n=e.to-(e.turn?z.atCorner:z.atGate);if(n<t)return[];let r=Math.max(1,Math.round((n-t)/z.pitch));return Array.from({length:r+1},(e,i)=>t+(n-t)*i/r)}function ht(e,t,n,r,i){let a=[],o=e=>Math.abs(e)<.01?0:e>0?-1:1;return e.forEach((s,c)=>{let l=e[c-1],u=e[c+1],d=s.distance-4.5,f=s.distance+s.length+4.5,p=l?o(s.heading-l.heading):+(s.distance>1),m=u?o(u.heading-s.heading):1,h=Math.max(d,t.from),g=Math.min(f,t.to);if(g-h<1||f+z.half<n||d-z.half>r)return;let _=Math.sin(s.heading),v=Math.cos(s.heading),y=i.x*v-i.z*_,b=-i.x*_-i.z*v;a.push({from:h,to:g,came:h>d?0:p,turn:g<f?0:m,sun:y>=0?1:-1,slope:b/Math.max(.05,Math.abs(y)),road:s})}),a}function gt(e,t){let{from:n,to:r,came:i,turn:a}=e,o=[];for(let s of mt(e))if(!t.some(e=>Math.abs(e-s)<1.5))for(let e of[-1,1])i!==0&&e!==i&&s-n<9.8||a!==0&&e!==a&&r-s<9.8||i!==0&&e===i&&s-n<9.8||o.push({p:s,side:e});return o}var _t={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};function en(e,t,n){let r=[],i=new Set,a=e.originOffset;for(let o of e.chunks){let s=pt(o);if(!s||i.has(s.from)||o.startDistance>n||o.startDistance+o.length<t)continue;i.add(s.from);let c=e.chunks.flatMap(e=>e.hazards.filter(e=>e.kind===`topplingPillar`).map(e=>(e.start+e.end)/2));for(let i of ht(e.path.legs??[],s,t,n,e.atmosphere.sunDirection))for(let{p:o,side:s}of gt(i,c))o<t||o>n||(e.path.frameAt(o,_t),r.push({x:_t.position.x-a.x+_t.right.x*s*z.row,z:_t.position.z-a.z+_t.right.z*s*z.row,high:z.top}))}return r}function tn(e,t){for(let n of e){let e=pt(n);if(e&&t>e.from-30&&t<e.to+30)return e}return null}var nn=4.5*Math.PI/2,B={length:280,arcs:[46.5,96.5,166.5,216.5],corner:51,wide:50-nn+9,deep:70-nn+9,gates:[13,257],half:2.6,channel:3.7,edge:4.15,foot:7.5,rise:3,run:3.6,period:8,kerb:.5,water:.2,basin:.55,road:.09,ford:.11,pool:-26.15,poolWater:-9.35,poolDeep:2.15,platform:7.5,cut:7.5,wall:.45},{wide:rn,deep:an}=B,on=[{side:`exit`,at:16,wide:7,road:205},{side:`exit`,at:-16,wide:7,road:null},{side:`east`,at:-an/2,wide:9,road:135},{side:`west`,at:-an/2,wide:9,road:null},{side:`entry`,at:21,wide:7,road:70},{side:`entry`,at:-21,wide:7,road:null}],sn=(e,t,n)=>e===`entry`?[t,n]:e===`exit`?[t,-an-n]:e===`east`?[rn+n,t]:[-rn-n,t],cn={entry:[0,1],exit:[0,-1],east:[1,0],west:[-1,0]},ln=[`entry`,`east`,`exit`,`west`];function un(e,t=0){let n=[[0,-1],[1,0],[0,-1],[-1,0],[0,-1]],r=[[0,0],[rn,0],[rn,-an],[0,-an]],i=0;for(;i<4&&e>=B.arcs[i];)i++;let[a,o]=n[i];if(i===0)return{x:t,z:B.corner-e,hx:a,hz:o};let[s,c]=r[i-1],l=e-B.arcs[i-1],[u,d]=n[i-1];if(l>=nn){let e=l-nn+4.5;return{x:s+a*e-o*t,z:c+o*e+a*t,hx:a,hz:o}}let f=l/4.5,p=Math.cos(f),m=Math.sin(f),h=4.5*m-4.5,g=4.5*(1-p),_=u*p+a*m,v=d*p+o*m;return{x:s+u*h+a*g-v*t,z:c+d*h+o*g+_*t,hx:_,hz:v}}var dn=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function fn(e,t,n,r,i,a,o,s,c,l){let u=e===`entry`||e===`exit`,d=e=>o??(u?-rn-e:-an-e),f=e=>s??(u?rn+e:e),p=Math.max(f(i)-d(i),f(a)-d(a)),m=Math.max(2,Math.ceil(p/c)+1),h=Math.max(2,Math.ceil((a-i)/Math.min(c,2))+1),g=(e,t)=>{let n=i+(a-i)*t/(h-1);return[d(n)+(f(n)-d(n))*e/(m-1),n]},_=cn[e];return{rows:m,columns:h,at:(n,r)=>{let[i,a]=g(n,r),[o,s]=sn(e,i,a);return[o,t,s]},who:()=>[-1e3,0,n,r],...l?{run:(e,t)=>{let[n,r,i]=l(...g(e,t));return[-_[0]*r+(u?n:0),-_[1]*r+(u?0:n),i]}}:{}}}function pn(e,t){if(e<B.gates[0]||e>B.gates[1])return 0;let n=B.arcs.some(t=>e>t-3&&e<t+nn+3);return Math.abs(t)>(n?6.8:B.half)?0:on.some(t=>t.road!==null&&Math.abs(e-t.road)<t.wide/2)?B.ford:B.road}var mn=2.6,hn=3.7,gn=4.15,_n=-.8,V=-12,er=8.5,tr=e=>(e.stretches??[]).filter(e=>e.district===`steppedCourt`).map(({start:e,turn:t})=>({start:e,turn:t})),nr=class{behind;ahead;list=[];built=``;constructor(e=40,t=40){this.behind=e,this.ahead=t}gone=new Set;crumbled(e){this.gone.has(e)||(this.gone.add(e),this.built=``)}burst=new Set;update(e,t,n,r,i,a=[]){for(let n of e)if(ft(n))for(let e of n.hazards)e.kind===`door`&&t>e.start+.4&&!this.burst.has(e.id)&&(this.burst.add(e.id),this.built=``);let o=e.filter(e=>e.startDistance<t+this.ahead&&e.startDistance+e.length>t-this.behind),s=o.map(e=>`${e.id}/${e.seed}`).join();if(s===this.built)return!1;this.built=s,this.list.length=0;for(let e of o){let t=e.district===`steppedCourt`?a.find(t=>e.startDistance>=t.start&&e.startDistance<t.start+B.length):void 0;ft(e)?this.hall(e,r):t?this.court(e,r,t):this.chunk(e,n,r)}if(i&&o.some(ft))for(let{x:e,z:n,high:r}of i(t-this.behind,t+this.ahead))this.list.push([e,(z.footTop+z.bed)/2,n,1,z.foot,(z.footTop-z.bed)/2,z.foot,0],[e,r/2,n,1,z.shaft,r/2,z.shaft,0]);return!0}holds(e){for(let t of this.list){let n=e.x-t[0],r=Math.abs(e.y-t[1]),i=e.z-t[2];if(!(r>t[5])&&(t[3]>.5?n*n+i*i<t[4]*t[4]:Math.abs(n)<t[4]&&Math.abs(i)<t[6]))return!0}return!1}forget(){this.built=``,this.gone.clear(),this.burst.clear()}putter(e){let t=new m,n=new m;return(r,i,a,o,s,c,l)=>{a-i<.01||l-c<.01||(t.set(i,o,-c).applyMatrix4(e),n.set(a,s,-l).applyMatrix4(e),this.list.push([(t.x+n.x)/2,(o+s)/2,(t.z+n.z)/2,r,Math.abs(n.x-t.x)/2,(s-o)/2,Math.abs(n.z-t.z)/2,0]))}}hall(e,t){let n=new L().copy(e.entry);n.elements[12]-=t.x,n.elements[14]-=t.z;let r=this.putter(n),i=e.startDistance,a=e.junction,o=pt(e),s=z.water-.3,c=z.half,l=e.hazards.filter(e=>e.kind===`gap`).map(e=>[e.start-i,e.end-i]),u=(e,t)=>{let n=e;for(let[e,i]of[...l,[t,t]]){let a=Math.min(e,t);if(a>n){r(0,-z.kerb,z.kerb,V,z.channel,n,a),r(0,-2.6,mn,z.channel-.3,0,n,a);for(let e of[-1,1])r(0,Math.min(e*hn,e*z.kerb),Math.max(e*hn,e*z.kerb),z.channel-.3,z.kerbTop,n,a)}n=Math.max(n,i)}},d=o.from-i+z.gate,f=o.to-i-z.gate,p=(e,t,n=f)=>{u(e,t),r(0,-c,c,V,s,Math.max(e,d),Math.min(t,n))};for(let t of e.hazards){let e=t.start-i,n=t.end-i;t.kind===`block`&&r(0,t.lateralMin*mn,t.lateralMax*mn,0,t.height,e,n),(t.kind===`fallenPillar`||t.kind===`lowBar`)&&r(0,-c,c,t.height,t.height+2.4,e,n),t.kind!==`door`||this.burst.has(t.id)||(r(0,-z.doorHalf,t.lateralMin*mn,0,z.doorHigh,e,e+.4),r(0,t.lateralMax*mn,z.doorHalf,0,z.doorHigh,e,e+.4))}let m=e.landmark,h=e.hazards.filter(e=>e.kind===`door`).map(e=>e.start-i);m?.kind===`bronzeDoors`&&h.push(m.at-i);for(let e of new Set(h))r(0,-c,-z.doorHalf,V,z.doorTop,e,e+z.doorDeep),r(0,z.doorHalf,c,V,z.doorTop,e,e+z.doorDeep),r(0,-z.doorHalf,z.doorHalf,z.doorHigh,z.doorTop,e,e+z.doorDeep);if(m?.kind===`gateTower`){let e=m.at-i;r(0,-c,-4.15,V,32,e-4.5,e+4.5),r(0,gn,c,V,32,e-4.5,e+4.5),r(0,-4.15,gn,13,32,e-4.5,e+4.5)}if(!a){p(0,e.length);return}let g=a.arcStart-i+a.radius,_=a.side===`right`?1:-1;p(0,g-7),r(0,-c,c,V,s,g-7,g+c),r(0,-7.5,7.5,V,0,g-7,g+7.5),r(0,-6.5,6.5,V,21,g+7.5,g+9.1),r(0,Math.min(-_*7.5,-_*9.1),Math.max(-_*7.5,-_*9.1),V,21,g-6.5,g+6.5),n.multiply(new L().makeRotationY(-_*Math.PI/2).setPosition(0,0,-g)),l.length=0,p(7,e.length-(a.arcEnd-i)+a.radius,o.to-z.gate-(a.arcEnd-a.radius))}court(e,t,{start:n,turn:r}){let i=new L().copy(e.entry);i.elements[12]-=t.x,i.elements[14]-=t.z;let a=this.putter(i),o=e.startDistance,s=e.junction,c=e.landmark,{edge:l,foot:u,run:d,rise:f}=B,p=e.hazards.filter(e=>e.kind===`gap`).map(e=>[e.start-o,e.end-o]),m=(e,t,n,r,i,o)=>a(0,Math.min(e,t),Math.max(e,t),n,r,i,o),h=(e,t,n)=>{a(0,-2.6,mn,V,0,e,t);for(let r of[-1,1]){if(!n){m(r*mn,r*u,V,0,e,t),m(r*u,r*11,V,12,e,t);continue}r===n?(m(r*mn,r*hn,V,-.05,e,t),m(r*hn,r*l,V,B.wall,e,t)):m(r*mn,r*u,V,-.05,e,t);let i=r===n?l:u,a=r===n?-1:1;for(let n=0;n<4;n++)m(r*(i+n*d/4),r*(i+(n+1)*d/4),V,a*f*(a>0?n+1:n+.5)/4,e,t);a>0&&m(r*(u+d),r*19,V,f,e,t)}},g=(e,t,n)=>{let r=e;for(let[e,i]of[...p,[t,t]])Math.min(e,t)>r&&h(r,Math.min(e,t),n),r=Math.max(r,i)};for(let t of e.hazards)t.kind===`block`&&a(0,t.lateralMin*mn,t.lateralMax*mn,0,t.height,t.start-o,t.end-o),t.kind===`lowBar`&&a(0,-4.15,gn,t.height,t.height+1.2,t.start-o,t.end-o);if(c?.kind===`gateTower`||c?.kind===`greatGate`){let e=c.at-o,t=c.kind===`gateTower`?4.5:5;for(let n of[-1,1])m(n*gn,n*12,V,32,e-t,e+t);a(0,-4.15,gn,13,32,e-t,e+t)}let _=e=>e>n+B.arcs[0]+3&&e<n+B.arcs[3]+3?-r:0;if(!s){g(0,e.length,_(o+e.length/2));return}let v=s.arcStart-o+s.radius,y=s.side===`right`?1:-1,b=B.platform;g(0,v-b,_(s.arcStart-1)),a(0,-b,b,V,0,v-b,v+b),a(0,-b,b,0,1.1,v+6.8,v+7.2),m(-y*6.8,-y*7.2,0,1.1,v-b,v+b),i.multiply(new L().makeRotationY(-y*Math.PI/2).setPosition(0,0,-v)),p.length=0,g(b,e.length-(s.arcEnd-o)+s.radius,_(s.arcEnd+1))}chunk(e,t,n){let r=new L().copy(e.entry);r.elements[12]-=n.x,r.elements[14]-=n.z;let i=this.putter(r),a=e.startDistance,o=e.hazards.filter(e=>e.kind===`gap`).map(e=>[e.start-a,e.end-a]),s=e.hazards.filter(e=>e.kind===`collapse`&&this.gone.has(e.id)).map(e=>({a:e.start-a,z:e.end-a,left:e.lateralMin<=-1,x:(e.lateralMin<=-1?e.lateralMax:e.lateralMin)*mn})),c=(e,t)=>{if(t<=e)return;let n=s.find(n=>n.a<t&&n.z>e);if(n){c(e,Math.max(e,n.a));let r=Math.max(e,n.a),a=Math.min(t,n.z);i(0,n.left?n.x:-4.15,n.left?gn:n.x,V,_n,r,a),i(0,n.left?n.x:-2.6,n.left?mn:n.x,-1.3,0,r,a),i(0,n.left?hn:-4.15,n.left?gn:-3.7,-1.3,.9,r,a),c(Math.min(t,n.z),t)}else i(0,-4.15,gn,V,_n,e,t),i(0,-2.6,mn,-1.3,0,e,t),i(0,-4.15,-3.7,-1.3,.9,e,t),i(0,hn,gn,-1.3,.9,e,t)},l=(e,t)=>{let n=e;for(let[e,r]of[...o,[t,t]]){let i=Math.min(e,t);i>n&&c(n,i),n=Math.max(n,r)}},u=(e,t,n)=>{for(let r=n;r<t+10;r+=20){let n=o.find(([e])=>e>r&&e<r+20),a=o.find(([,e])=>e<r&&e>r-20),s=Math.max(e,r-.93*(a?Math.min(10,r-a[1]):10)),c=Math.min(t,r+.93*(n?Math.min(10,n[0]-r):10));if(c-s>.3)for(let e of[-1,1])i(0,Math.min(e*gn,e*er),Math.max(e*gn,e*er),-4,-.1,s,c)}},d=(t,n,r,s,c)=>{for(let l=Math.ceil((t-r-5)/10)*10+5+r;l<n;l+=10){if(l-2.1<t||l+2.1>n+1||[...o,...c].some(([e,t])=>l+2.1>e&&l-2.1<t))continue;let r=e.hazards.some(e=>e.kind===`fallenPillar`&&Math.abs((e.start+e.end)/2-a-l)<5),u=a===0&&!g&&Math.round(l)===25;for(let e of[-s,s]){let t=e!==s&&!r&&!u;if(i(1,e*6.2-1.75,e*6.2+1.75,-4,t?.9:1.6,l-1.75,l+1.75),t&&i(1,e*6.2-1.2,e*6.2+1.2,0,14,l-1.2,l+1.2),u&&e!==s)for(let[t,n,r,a]of[[22,24.3,-.1,1.9],[24.3,26.6,.9,3.7],[26.6,28.8,2.6,5.3]])i(0,Math.min(e*5.4,e*7),Math.max(e*5.4,e*7),r,a,t,n)}}},f=(e,t=[-1,1])=>{for(let n of t)i(0,n*7.5-2.1,n*7.5+2.1,-4,2,e-1.75,e+1.75),i(1,n*7.5-1.15,n*7.5+1.15,2,10,e-1.15,e+1.15)},p=new m().setFromMatrixColumn(e.entry,0),h=Math.sign(p.dot(t))||1,g=e.junction,_=e.landmark;for(let t of e.hazards)t.kind===`block`&&i(0,t.lateralMin*mn,t.lateralMax*mn,0,t.height,t.start-a,t.end-a),(t.kind===`fallenPillar`||t.kind===`lowBar`)&&i(0,-5.15,5.15,t.height,t.height+2.4,t.start-a,t.end-a);if(!g){l(0,e.length);let t=_?_.at-a:-100;if(_?.kind===`gateTower`||_?.kind===`greatGate`){let e=_.kind===`gateTower`?4.5:5,n=_.kind===`gateTower`?12:17,r=_.kind===`gateTower`?32:45;i(0,-n,-4.15,V,r,t-e,t+e),i(0,gn,n,V,r,t-e,t+e),i(0,-4.15,gn,13,r,t-e,t+e);let s=_.kind===`gateTower`&&(a===0&&t<10||o.some(([e,n])=>t-4.4>e&&t-9<n));f(_.kind===`gateTower`?t+(s?6.5:-6.7):t-7)}else _?.kind===`heronPair`&&f(t);u(0,e.length,0),a>=0&&d(0,e.length,0,h,_?[_.kind===`gateTower`?[t-9,t+9]:_.kind===`greatGate`?[t-9.3,t+8]:[t-2.3,t+2.3]]:[]);return}let v=g.arcStart-a+g.radius,y=g.side===`right`?1:-1;l(0,v-7),u(0,v-7,0);let b=g.remains??0;b%2==0&&f(v-12.5,b===4?[-y]:[-1,1]),d(0,v-7,0,h,[[v-14.8,v]]),i(0,-10,10,V,0,v-7,v+10),i(0,-10,-4.15,V,34,v-10,v-7),i(0,gn,10,V,34,v-10,v-7),i(0,-4.15,gn,13,34,v-10,v-7),i(0,-10,10,0,34,v+7,v+10),i(0,Math.min(-y*10,-y*7),Math.max(-y*10,-y*7),0,34,v-7,v+7);let x=Math.min(y*7,y*10),S=Math.max(y*7,y*10);i(0,x,S,0,34,v-7,v-gn),i(0,x,S,0,34,v+gn,v+7),i(0,x,S,13,34,v-gn,v+gn),r.multiply(new L().makeRotationY(-y*Math.PI/2).setPosition(0,0,-v));let C=Math.sign(p.setFromMatrixColumn(r,0).dot(t))||1,w=e.length-(g.arcEnd-a)+g.radius;o.splice(0,o.length,...e.hazards.filter(e=>e.kind===`gap`&&e.start>=g.arcEnd).map(e=>[e.start-g.arcEnd+g.radius,e.end-g.arcEnd+g.radius])),l(7,w),u(7,w,w-40),f(12.5),d(7,w,w-40,C,[[0,14.8]])}},rr=class{name;pipeline;group;bytes;constructor(e,t,n,r){this.name=e,this.pipeline=t,this.group=n,this.bytes=r}run(e,t,n,r=1,i=1){e.setPipeline(this.pipeline),e.setBindGroup(0,this.group,[t*this.bytes]),e.dispatchWorkgroups(n,r,i)}},ir=class{renderer;backend;device;owned=[];quick=!1;constructor(e){this.renderer=e,this.backend=e.backend,this.device=this.backend.device}static works(e){return e.backend.isWebGPUBackend===!0}buffer(e,t,n=0){let r=this.device.createBuffer({label:`flood ${e}`,size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC|n});return this.owned.push(r),r}shared(e,t,n){let r=new ae(t,n);r.name=`flood ${e}`,this.backend.createStorageAttribute(r);let i=this.backend.get(r).buffer;if(!i)throw Error(`no GPU buffer for ${e}`);return{attribute:r,buffer:i}}texture(e){this.renderer.initTexture(e);let t=this.backend.get(e).texture;if(!t)throw Error(`no GPU texture for ${e.name}`);return t}async pass(e,t,n,r,i={}){let{device:a}=this,o=a.createShaderModule({label:`flood ${e}`,code:t});if(!this.quick){let n=(await o.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(n.length){let r=t.split(`
`);throw Error(`WGSL ${e}
${n.map(e=>`${e.lineNum}: ${e.message}
   ${r[e.lineNum-1]??``}`).join(`
`)}`)}}let s=[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:`uniform`,hasDynamicOffset:!0,minBindingSize:n.bytes}}];for(let e of t.matchAll(/@group\(0\)\s*@binding\((\d+)\)\s*var(?:<([^>]+)>)?\s*\w+\s*:\s*([^;]+);/g)){let t=Number(e[1]);if(t===0)continue;let n=e[2]??``,r=e[3].trim(),i={binding:t,visibility:GPUShaderStage.COMPUTE};if(n.startsWith(`storage`))i.buffer={type:n.includes(`read_write`)?`storage`:`read-only-storage`};else if(r.startsWith(`texture_storage`)){let[,e,t]=/texture_storage_(\dd)<(\w+)/.exec(r);i.storageTexture={access:`write-only`,format:t,viewDimension:e}}else r===`sampler`?i.sampler={type:`filtering`}:i.texture={sampleType:`float`,viewDimension:/texture_(\dd)/.exec(r)[1]};s.push(i)}if(s.length-1!==r.length)throw Error(`${e}: the shader declares ${s.length-1} resources, ${r.length} given`);let c=a.createBindGroupLayout({label:e,entries:s}),l={label:`flood ${e}`,layout:a.createPipelineLayout({bindGroupLayouts:[c]}),compute:{module:o,entryPoint:`main`,constants:i}};return new rr(e,this.quick?a.createComputePipeline(l):await a.createComputePipelineAsync(l),a.createBindGroup({label:e,layout:c,entries:[{binding:0,resource:{buffer:n.buffer,size:n.bytes}},...r.map((e,t)=>({binding:t+1,resource:`size`in e&&`usage`in e?{buffer:e}:e}))]}),n.bytes)}static async all(e){let t=await Promise.allSettled(e),n=t.flatMap(e=>e.status===`rejected`?[String(e.reason.message)]:[]);if(n.length)throw Error(n.join(`

`));return t.map(e=>e.value)}dispose(){for(let e of this.owned)e.destroy()}},ar=class e{device;ms;set;resolve=null;names=[];readback=null;busy=!1;on=!1;constructor(e,t=new Map){this.device=e,this.ms=t,this.set=e.features.has(`timestamp-query`)?e.createQuerySet({type:`timestamp`,count:64}):null,this.set&&(this.resolve=e.createBuffer({size:512,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.readback=e.createBuffer({size:512,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}))}begin(e,t){if(!this.set||!this.on||this.busy||this.names.length>=32)return e.beginComputePass({label:t});let n=this.names.length*2;return this.names.push(t),e.beginComputePass({label:t,timestampWrites:{querySet:this.set,beginningOfPassWriteIndex:n,endOfPassWriteIndex:n+1}})}finish(e){this.set&&this.on&&!this.busy&&this.names.length&&(e.resolveQuerySet(this.set,0,this.names.length*2,this.resolve,0),e.copyBufferToBuffer(this.resolve,0,this.readback,0,512))}other=null;lone(t,n){return this.other??=new e(this.device,this.ms),this.other.on=this.on,this.other.begin(t,n)}finishLone(e){this.other?.finish(e)}collectLone(){this.other?.collect()}collect(){if(!this.set||!this.on||this.busy||!this.names.length)return;this.busy=!0;let e=this.names.splice(0),t=this.readback;t.mapAsync(GPUMapMode.READ).then(()=>{let n=new BigInt64Array(t.getMappedRange()),r=new Map;e.forEach((e,t)=>r.set(e,(r.get(e)??0)+Number(n[t*2+1]-n[t*2])/1e6));for(let[e,t]of r)this.ms.set(e,(this.ms.get(e)??t)*.9+t*.1);t.unmap(),this.busy=!1},()=>{this.busy=!1})}},H=e;function or(e,t=0){let n=new L().makeRotationFromEuler(new y(.7331,.4157,1.1873)).elements,r=[0,1,2].map(e=>H.vec3(n[e],n[e+4],n[e+8])),i=[0,1,2].map(e=>H.vec3(n[e*4],n[e*4+1],n[e*4+2]));return n=>{let a=H.vec3(n).toVar(),o=H.texture3D(e,H.vec3(a.dot(r[0]),a.dot(r[1]),a.dot(r[2])),0).toVar();return H.vec4(o.xyz.dot(i[0]),o.xyz.dot(i[1]),o.xyz.dot(i[2]),t?o.w.sub(t):o.w)}}var sr=(e,t,n)=>H.max(e.sub(.6).abs().mul(8).oneMinus(),t.sub(.6).abs().mul(8).oneMinus()).add(n.sub(.6).mul(1.5)),{cross:cr,Fn:lr,instanceIndex:ur,max:dr,normalGeometry:fr,normalize:pr,normalLocal:mr,positionGeometry:hr,positionPrevious:gr,storage:_r,uniform:ei,vec3:ti,vec4:ni}=H,ri=(e,t,n,r)=>Math.sin(e*7.1+r)*Math.sin(t*9.7+r*2.3)*.5+Math.sin(n*11.3+e*5.3+r*1.7)*.35+Math.sin(t*23+n*19+r)*.15;function ii(e,t,n,r,i,a=0){let o=e.getAttribute(`position`),s=new m,c=new m;for(let e=0;e<a;e++){let n=t=>{let n=Math.sin(e*127.1+t*311.7+i*74.7)*43758.5453;return n-Math.floor(n)};c.set(n(1)*2-1,n(2)*2-1,n(3)*2-1).normalize();let r=(Math.abs(c.x)*t[0]+Math.abs(c.y)*t[1]+Math.abs(c.z)*t[2])*(.42+.34*n(4));for(let e=0;e<o.count;e++){s.fromBufferAttribute(o,e);let t=s.dot(c)-r;t>0&&(s.addScaledVector(c,-t),o.setXYZ(e,s.x,s.y,s.z))}}for(let e=0;e<o.count;e++){s.fromBufferAttribute(o,e);let a=[Math.abs(s.x)/t[0],Math.abs(s.y)/t[1],Math.abs(s.z)/t[2]].sort((e,t)=>t-e),c=Math.max(0,a[1]-.8)*5,l=ri(s.x,s.y,s.z,i);s.multiplyScalar(1-c*n*(.35+Math.max(0,l))),r&&(Math.abs(s.x)/t[0]>.86&&(s.x*=1+r*(ri(s.y*6,s.z*6,0,i+Math.sign(s.x))-.35)),s.y+=Math.sin(s.x*.9+i)*t[1]*.12),s.addScaledVector(s.clone().normalize(),l*n*.12*Math.min(...t)),o.setXYZ(e,s.x,s.y,s.z)}return e.computeVertexNormals(),e}var t=(e,t,n,r,i,a,o=0)=>s=>ii(new me(s[0]*2,s[1]*2,s[2]*2,e,t,n),s,r,i,a,o),oi=[{name:`beam`,id:`timber`,count:3,half:[2.3,.17,.2],heavy:.72,build:t(40,5,5,.1,.14,1)},{name:`rafter`,id:`timber`,count:4,half:[1.35,.09,.1],heavy:.66,build:t(26,3,3,.1,.22,4)},{name:`block`,id:`limestone`,count:4,half:[.52,.31,.38],heavy:1.9,build:t(18,14,16,.2,0,7,6)},{name:`drum`,id:`limestone`,count:1,half:[.42,.5,.42],heavy:1.9,build:e=>ii(new ge(e[0],e[0],e[1]*2,28,10),e,.1,0,9,3)}],si=oi.reduce((e,t)=>e+t.count,0),ci=class{fluid;group=new w;lag=ei(0);dt=ei(0);box=ei(new m);constructor(e,t){this.fluid=t,this.group.name=`floodWreck`;let n=0;for(let r of oi){let i=r.build(r.half),a=new l;for(let e of[`position`,`normal`,`uv`])a.setAttribute(e,i.getAttribute(e));a.setIndex(i.getIndex()),a.instanceCount=r.count;let o=e.materials.get({key:`flood ${r.name}`,id:r.id,params:{local:1,wetness:1}});!o.userData.silted&&o.colorNode&&o.roughnessNode&&(o.userData.silted=!0,o.colorNode=o.colorNode.rgb.mul(r.id===`timber`?ti(.4,.33,.25):ti(.27,.205,.14)),o.roughnessNode=dr(o.roughnessNode,.7)),this.move(o,t.things,n),o.needsUpdate=!0,n+=r.count;let s=new R(a,o);s.name=`flood ${r.name}`,s.frustumCulled=!1,s.castShadow=s.receiveShadow=!0,this.group.add(s)}}move(e,t,n){let{lag:r,dt:i,box:a}=this,o=_r(t,`vec4`).toReadOnly(),s=ur.add(n).mul(4),c=o.element(s),l=o.element(s.add(1)),u=o.element(s.add(2)),d=o.element(s.add(3)),f=e=>pr(l.add(((e,t)=>ni(t.xyz.mul(e.w).add(e.xyz.mul(t.w)).add(cr(e.xyz,t.xyz)),e.w.mul(t.w).sub(e.xyz.dot(t.xyz))))(ni(d.xyz,0),l).mul(e.mul(.5)))),p=(e,t)=>t.add(cr(e.xyz,cr(e.xyz,t).add(t.mul(e.w))).mul(2));e.positionNode=lr((e,t)=>{let n=f(r).toVar();mr.assign(p(n,fr));let o=p(n,hr).add(c.xyz).add(u.xyz.mul(r)).add(a);return t.needsPreviousData()&&gr.assign(p(f(r.sub(i)),hr).add(c.xyz).add(u.xyz.mul(r.sub(i))).add(a)),o})()}render(e,t,n){this.lag.value=this.fluid.lagAt(t),this.dt.value=n,this.box.value.copy(this.fluid.origin).add(e.originOffset)}dispose(){this.group.removeFromParent(),this.group.traverse(e=>{e instanceof R&&e.geometry.dispose()})}},U={held:0,stir:1,air:1,settle:.7,top:1,drag:1.8,spray:3.5,hazeIn:1.1,height:1,idle:7,tight:3.5,lump:1.2,small:.35,grain:.05,level:.42,froth:.47,fog:.6,shade:3.5,calm:.35,web:1,life:.8,edge:.08,white:1,silt:1,glow:.8,gloss:1.5,streak:.75,runs:.09,crest:.4,pour:4,drops:.75},li=[`held`,`stir`,`air`,`settle`,`top`,`drag`,`spray`,`hazeIn`,`height`,`tight`,`life`],ui=[`lump`,`small`,`grain`,`level`,`life`,`pour`,`fog`,`shade`,`calm`,`web`,`froth`,`edge`],di={distance:0,lateral:0},fi=new m,pi={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0},mi=new m;function hi(e,t,n,r=!1){let{runner:i,chase:a,camera:o}=e,s=o.position;if(r&&t.taken>0)return n.set(s.x,s.y,s.z,n.w);e.path.frameAt(i.distance,pi),mi.copy(i.position).setY(Math.max(i.position.y,pi.position.y-.8)+1);let c=a.phase===`ready`||t.taken<0&&t.front<i.distance-14||t.taken>gi[1];e.path.project(s,i.distance,di);let l=N.smoothstep(pi.position.y-i.position.y,.8,1.5)*N.smoothstep(t.front-di.distance,1.2,3.8),u=N.clamp(s.distanceTo(mi)-.15,0,6);if(t.down){let e=di.distance-i.distance;u=N.lerp(u,Math.min(u,Math.max(0,e)),N.smoothstep(e,1,2.2))}let d=c?0:u*(1-l)*(1-N.smoothstep(t.taken,gi[0],gi[1]));return n.set(s.x,s.y,s.z,t.down&&t.taken>0?Math.min(n.w,d):d)}var gi=[.02,.26],_i=1536,ea=.5,n=`
struct U {
  origin: vec3f, h: f32,
  shift: vec3f, step: f32,
  dt: f32, time: f32, front: f32, speed: f32,
  squeeze: f32, solids: f32, reset: f32, ppc: f32,
  n: vec3u, count: u32,
  sun: vec3f, gap: f32,
  surges: array<vec4f, 10>,
  rows: array<vec4f, 64>,
  leads: vec4f, // bores in the channels: metres ahead, left and right; how much faster the front got in this step; how much the wall rolls over itself where it stands
  held: f32, stir: f32, air: f32, settle: f32,
  top: f32, drag: f32, spray: f32, hazeIn: f32,
  height: f32, tight: f32, life: f32, pad: f32,
  her: vec4f, // where her hips are in the water, from the corner of the box, and how much it carries her on its face, 0 as long as she runs and once it closes over her
  hall: vec4f, // the Pillar Hall: from and to on the path, height of the water in its aisles, and whether there is one near
  face: vec4f, // from her hips to her head, and how far the water has got over her legs, 0 .. 1
  lens: vec4f, // the lens, from the corner of the box, and how many metres round it are free of the wave until it has her (pocket.ts)
}
@group(0) @binding(0) var<uniform> u: U;

/**
 * How far before her hips the water reaches while it carries her: over her legs and round her waist, but not over her face, a shoulder and an arm.
 * beside, y: from her hips, across the road and up.
 */
fn shore(beside: f32, y: f32, ahead: vec2f) -> f32 {
  let side = u.face.z * ahead.x - u.face.x * ahead.y;
  let free = smoothstep(0.7, 0.3, length(vec2f(beside - side, y - u.face.y)));
  let legs = smoothstep(0.05, 0.35, -beside * sign(side)); // they lie on the side where her head is not
  return mix(-0.25, mix(0.3 + 0.3 * legs, clamp(dot(u.face.xz, ahead) - 0.36, -0.22, 0.05), free), u.face.w);
}
/** How near a place is to her as she lies in the water, 0 .. 1: head on one side of her hips, legs on the other. */
fn nearHer(d: vec3f) -> f32 {
  let f = u.face.xyz; let k = clamp(dot(d, f) / max(dot(f, f), 0.01), -1.1, 1.0);
  return smoothstep(0.8, 0.3, length(d - f * k));
}
fn cell(c: vec3u) -> u32 { return c.x + u.n.x * (c.y + u.n.y * c.z); }
fn within(c: vec3i) -> bool { return all(c >= vec3i(0)) && all(c < vec3i(u.n)); }

/**
 * Before she is caught nothing of the wave stands between the lens and her: a tongue that ran through the lens filled single pictures with a smooth sheet (A14, road 24 at 453 m).
 * How much of a place is water that is drawn: 0 in the ball round the lens that reaches to her, with a ragged inside, 1 outside and in the low water that runs under the lens to her feet.
 */
fn beyond(q: vec3f) -> f32 {
  let d = q - u.lens.xyz; let r = length(d);
  let rag = 0.16 * sin(q.x * 2.9 + q.y * 1.7 + u.time * 5.0) * sin(q.z * 3.3 - q.y * 2.3 - u.time * 4.0) + 0.09 * sin(q.x * 7.3 - q.z * 6.1 + u.time * 9.0) * sin(q.y * 6.7 + q.z * 5.3);
  let low = q.y + u.origin.y - 0.55 - 0.7 * rag;
  return 1.0 - smoothstep(u.lens.w + 0.2, u.lens.w - 0.1, r - abs(rag)) * smoothstep(-0.1, 0.25, low) * step(0.05, u.lens.w);
}
/** 1 where the road has no parapets but black water to both sides, 1.6 m down. */
// Out of the gate it bursts: along the floor it is up to three metres ahead of its number, from the gateway on, as long as she is far enough away for that.
fn gush() -> f32 { return u.hall.w * smoothstep(-12.0, -7.0, u.front - u.hall.x) * smoothstep(20.0, 8.0, u.front - u.hall.x) * smoothstep(5.0, 11.0, u.gap); }
fn halls(d: f32) -> f32 { return smoothstep(u.hall.x - 0.5, u.hall.x + 1.5, d) * smoothstep(u.hall.y + 0.5, u.hall.y - 1.5, d) * u.hall.w; }

fn hash(a: u32) -> u32 {
  let s = a * 747796405u + 2891336453u;
  let w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u;
  return (w >> 22u) ^ w;
}
var<private> seed: u32;
fn random() -> f32 { seed = hash(seed); return f32(seed >> 8u) / 16777216.0; }

/** Height above the road. The same sums as FloodModel. */
fn wall(back: f32, x: f32) -> f32 {
  let b = back - 0.45 * (1.0 + sin(x * 1.9 + u.time * 2.1) * cos(x * 0.8 - u.time * 1.3));
  if (b <= 0.0) { return 0.0; }
  let d = u.front - back;
  let t = u.time;
  var y = 3.3 * sqrt(min(1.0, b / 0.9)) + 2.5 * smoothstep(1.1, 4.4, b) + 1.4 * smoothstep(5.5, 9.0, b);
  let grown = smoothstep(0.4, 3.0, b);
  y += 0.55 * grown * (sin(x * 1.13 + t * 1.7 + sin(d * 0.61 - t * 0.9) * 1.3) * 0.5 + sin(x * 2.21 - t * 2.3 + d * 0.83) * 0.3 + sin(d * 1.37 + x * 0.47 + t * 1.1) * 0.35);
  for (var i = 0; i < 10; i++) {
    let s = u.surges[i];
    let a = (x - s.x) / s.y; let c = (back - s.z) / 1.7;
    y += s.w * exp(-a * a - c * c) * grown;
  }
  return y * u.height * (1.0 + 0.38 * u.squeeze);
}
/** From the path to the box: metres behind the front and to the right. */
fn fromPath(back: f32, x: f32) -> vec4f {
  let r = clamp((back - ${(-16).toFixed(1)}) / ${ea.toFixed(1)}, 0.0, ${62.99.toFixed(2)});
  let i = u32(r);
  let row = mix(u.rows[i], u.rows[i + 1u], fract(r));
  let right = normalize(row.zw);
  return vec4f(row.xy + right * x, right.y, -right.x); // position xz, direction of travel xz
}
`,r=`
struct Solid { centre: vec3f, kind: f32, half: vec3f, pad: f32 }
/** Distance to the nearest stone and the way out of it. */
fn stone(p: vec3f) -> vec4f {
  var best = vec4f(0.0, 1.0, 0.0, 1e3);
  for (var i = 0u; i < u32(u.solids); i++) {
    let s = solids[i];
    var q = p - s.centre;
    if (s.kind > 0.5) {
      let r = max(length(q.xz), 1e-4);
      let e = vec2f(r - s.half.x, abs(q.y) - s.half.y);
      let d = min(max(e.x, e.y), 0.0) + length(max(e, vec2f(0.0)));
      if (d < best.w) {
        let side = vec3f(q.x / r, 0.0, q.z / r); let top = vec3f(0.0, sign(q.y), 0.0);
        let n = select(select(top, side, e.x > e.y), normalize(side * max(e.x, 0.0) + top * max(e.y, 0.0) + vec3f(1e-9)), max(e.x, e.y) > 0.0);
        best = vec4f(n, d);
      }
    } else {
      let e = abs(q) - s.half;
      let m = max(e.x, max(e.y, e.z));
      let o = max(e, vec3f(0.0));
      let d = min(m, 0.0) + length(o);
      if (d < best.w) {
        let axis = select(vec3f(0.0, 0.0, 1.0), select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), e.x >= e.y), max(e.x, e.y) >= e.z);
        best = vec4f(sign(q) * select(axis, normalize(o + vec3f(1e-9)), m > 0.0), d);
      }
    }
  }
  return best;
}
`,ra=n+`
@group(0) @binding(1) var<storage, read_write> pos: array<vec4f>;
@group(0) @binding(2) var<storage, read> vel: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> acc: array<atomic<i32>>;

fn scatter(slot: u32, g: vec3f, v: f32) {
  let b = vec3i(floor(g)); let f = g - vec3f(b);
  for (var k = 0u; k < 8u; k++) {
    let o = vec3u(k & 1u, (k >> 1u) & 1u, k >> 2u);
    let c = b + vec3i(o);
    if (!within(c)) { continue; }
    let w3 = mix(vec3f(1.0) - f, f, vec3f(o));
    let w = w3.x * w3.y * w3.z;
    let at = cell(vec3u(c)) * 8u + slot;
    atomicAdd(&acc[at], i32(v * w * 65536.0));
    atomicAdd(&acc[at + 1u], i32(w * 65536.0));
  }
}
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= u.count) { return; }
  var p = pos[id.x];
  if (p.w <= 0.0) { return; }
  p = vec4f(p.xyz - u.shift * u.h, p.w);
  let g = p.xyz / u.h;
  if (!within(vec3i(floor(g)))) { p.w = 0.0; pos[id.x] = p; return; }
  pos[id.x] = p;
  let v = vel[id.x].xyz;
  scatter(0u, g - vec3f(0.0, 0.5, 0.5), v.x);
  scatter(2u, g - vec3f(0.5, 0.0, 0.5), v.y);
  scatter(4u, g - vec3f(0.5, 0.5, 0.0), v.z);
  let mine = cell(vec3u(g)) * 8u;
  atomicAdd(&acc[mine + 6u], 1);
  atomicAdd(&acc[mine + 7u], i32(vel[id.x].w * 4096.0));
}`,ia=n+r+`
@group(0) @binding(1) var<storage, read> acc: array<i32>;
@group(0) @binding(2) var<storage, read> solids: array<Solid>;
@group(0) @binding(3) var<storage, read_write> kind: array<u32>;
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let i = cell(c);
  let d = stone((vec3f(c) + 0.5) * u.h).w;
  kind[i] = select(select(0u, 1u, acc[i * 8u + 6u] > 0), 2u, d < 0.0);
}`,aa=`
fn wave(p: vec3f) -> vec3f { return vec3f(sin(p.y) + cos(p.z), sin(p.z) + cos(p.x), sin(p.x) + cos(p.y)); }
/** A field that stirs without pushing water together: swirls of about 2.5, 1.2 and 0.7 m that change all the time. */
fn stir(p: vec3f, t: f32) -> vec3f {
  let a = wave(p * 2.4 + wave(p * 0.9 + vec3f(0.0, t * 1.1, 0.0)) * 0.9 + vec3f(t * 1.3, -t * 1.9, t * 0.7));
  let b = wave(p.zxy * 5.1 + a * 0.8 + vec3f(-t * 2.9, t * 2.3, t * 3.1));
  let c = wave(p.yzx * 9.3 + b * 0.7 + vec3f(t * 4.1, -t * 4.7, t * 3.7));
  return a * 0.5 + b * 0.38 + c * 0.25;
}
`,oa=n+aa+`
@group(0) @binding(1) var<storage, read> acc: array<i32>;
@group(0) @binding(2) var<storage, read> kind: array<u32>;
@group(0) @binding(3) var<storage, read> path: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(5) var before: texture_storage_3d<rgba16float, write>;
fn part(i: u32, slot: u32) -> f32 {
  let w = acc[i * 8u + slot + 1u];
  return select(0.0, f32(acc[i * 8u + slot]) / f32(w), w > 0);
}
fn kindAt(c: vec3i) -> u32 { if (!within(c)) { return 0u; } return kind[cell(vec3u(c))]; }
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let i = cell(c);
  var v = vec3f(part(i, 0u), part(i, 2u), part(i, 4u));
  let full = f32(acc[i * 8u + 1u] + acc[i * 8u + 3u] + acc[i * 8u + 5u]) / (3.0 * 65536.0 * u.ppc);
  textureStore(before, c, vec4f(v, full));
  if (acc[i * 8u + 1u] + acc[i * 8u + 3u] + acc[i * 8u + 5u] == 0) { grid[i] = vec4f(0.0); return; }

  let road = path[c.x + u.n.x * c.z]; // distance, metres to the right, direction of travel x and z
  let back = u.front - road.x;
  let y = u.origin.y + (f32(c.y) + 0.5) * u.h;
  let ahead = vec3f(road.z, 0.0, road.w);
  let right = vec3f(-road.w, 0.0, road.z);
  // In the hall the water has the aisles as well, and what runs there does not run on the road: its foot is on the black water, and it hurries ahead between the pillars.
  let hall = halls(road.x); let aisle = hall * smoothstep(4.0, 5.0, abs(road.y));
  let over = max(step(abs(road.y), 4.6), hall); let deepY = y - u.hall.z * aisle;
  let dense = smoothstep(0.15, 0.6, full);
  // Out of the gate it fans out. Between the pillars it has no wall to lean on, so there its sides are never upright.
  let fan = hall * smoothstep(17.0, 9.0, road.x - u.hall.x);
  let burst = gush();

  // The mass carries itself for a moment longer than loose water would, so it stands as a wall. What is thrown clear of it falls freely.
  let top = wall(back, road.y);
  let held = smoothstep(top + 0.4, top - 1.4, y) * smoothstep(0.3, 0.75, full) * smoothstep(1.2, 6.0, back) * smoothstep(4.6, 3.7, abs(road.y)) * (1.0 - (0.3 + 0.45 * fan) * hall * smoothstep(0.8, 3.2, abs(road.y)));
  v.y -= 9.81 * u.dt * (1.0 - u.held * held);
  // In the hall nothing holds it together on top: what is thrown above the wave there comes down at once, or lumps hang in the air.
  if (hall > 0.0) { v.y -= hall * max(0.0, v.y + 2.0) * (1.0 - exp(-u.dt * 7.0 * smoothstep(top * 0.72, top * 0.72 + 1.6, y))); }
  // The lake behind pushes: firmly at the back of the box, lightly near the front. The top runs over the bottom.
  let run = dot(v, ahead);
  let rear = smoothstep(6.5, 9.5, back);
  // When the front quickens, the whole body quickens with it, or it would outrun its own water.
  v += ahead * u.leads.z * smoothstep(-0.8, 0.6, back) * smoothstep(0.05, 0.3, full);
  // While she waits the front stands still, and still it must not sleep: the top runs forward and falls, the foot is sucked back under it, as in
  // a standing wave below a weir. Seen from the front it is the same motion as in the run, so nothing changes when she starts.
  let tall = mix(6.5, 3.2, aisle);
  let rolls = u.leads.w * mix(-0.26, 0.5, clamp(deepY / tall, 0.0, 1.0)) * u.top;
  let want = u.speed * mix(1.0 - 0.26 * u.top, 1.0 + 0.5 * u.top, clamp(deepY / tall, 0.0, 1.0)) * (1.0 + 0.1 * aisle) + rolls;
  v += ahead * (want - run) * (1.0 - exp(-u.dt * mix(1.1, 9.0, rear) * dense * over));
  v -= right * dot(v, right) * (1.0 - exp(-u.dt * 3.0 * rear));
  // Water beyond the parapets hangs on to the mass for a moment before it falls away.
  let out = abs(road.y) - 3.4;
  v -= right * sign(road.y) * 7.5 * u.dt * smoothstep(0.0, 0.8, out) * smoothstep(3.6, 2.4, out) * smoothstep(0.6, 2.0, y) * dense * (1.0 - u.squeeze) * (1.0 - hall);
  let spread = u.speed * (0.2 + 0.8 * fan) * smoothstep(0.3, 4.0, abs(road.y)) * smoothstep(9.5, 7.5, abs(road.y)) * smoothstep(6.0, 1.5, deepY);
  v += right * sign(road.y) * max(0.0, spread - dot(v, right) * sign(road.y)) * (1.0 - exp(-u.dt * 6.0 * hall * dense * smoothstep(-0.5 - 3.5 * burst, 1.0 - 3.5 * burst, back) * smoothstep(10.0, 7.0, back)));
  // The road holds the foot of the wall back, so the top falls over it.
  let foot = smoothstep(1.3, 0.1, deepY) * smoothstep(9.0, 4.0, back) * over * (1.0 - 0.8 * burst);
  v += ahead * 13.0 * u.dt * burst * dense * smoothstep(5.0, 0.5, deepY) * smoothstep(3.5, 0.0, back);
  v -= (vec3f(v.x, 0.0, v.z) + ahead * u.leads.w * 0.6) * (1.0 - exp(-u.dt * u.drag * foot));
  // It may lean out, but the wall as a whole stays where the chase says it is.
  // The line it keeps to is no line: tongues a metre ahead, bays behind them. Here it lies back like a slope, there it stands up and curls over.
  let t = u.time; let x = road.y;
  let tongues = 0.75 * sin(x * 1.05 + t * 1.6) * cos(x * 0.6 - t * 1.1) + 0.45 * sin(x * 2.3 - t * 2.4 + sin(t * 1.3) * 1.6) + 0.25 * sin(x * 4.7 + t * 3.7);
  let slant = 0.17 + 0.13 * sin(x * 0.55 - t * 1.9 + 1.7 * sin(t * 0.7)) + 0.1 * sin(y * 1.1 + x * 0.8 - t * 2.6);
  // The number decides whether she lives. When it is small, no tongue may reach her.
  let room = smoothstep(1.0, 5.0, u.gap);
  // Right behind her the camera sees the lowest three metres and no crest. There the wall stands up, hollow at the foot, and one lip leans out over her head.
  // When it has her the lip has done its work and goes back, or it falls over her before one has seen her taken (R-A06-37).
  let lean = smoothstep(5.5, 3.2, u.gap) * smoothstep(-0.3, 0.9, u.gap) * (1.0 - aisle);
  let lip = lean * smoothstep(1.7, 2.6, y) * smoothstep(4.6, 3.4, y); let hollow = lean * smoothstep(0.2, 0.7, y) * smoothstep(2.1, 1.3, y);
  let limit = u.speed + (back + 0.25 + tongues * room - 1.1 * (1.0 - room) + aisle * 1.8 * (1.0 - fan) + burst * (3.4 * clamp(1.0 - deepY / 6.5, 0.0, 1.0) + 0.7 * tongues * smoothstep(5.0, 1.0, deepY)) + 1.5 * lip * (1.0 + 0.3 * sin(x * 1.3 + t * 0.9)) - 0.7 * hollow - (slant + 0.06 * burst) * max(0.0, deepY - 0.6) * (1.0 - 0.8 * lean * smoothstep(4.6, 3.4, y))) * u.tight;
  let now = dot(v, ahead);
  v -= ahead * max(0.0, now - limit) * (1.0 - exp(-u.dt * (6.0 + 12.0 * dense)));
  // The lip is thrown forward and hangs for a moment before it falls.
  v += (ahead * 9.0 + vec3f(0.0, 6.5, 0.0)) * lip * smoothstep(3.2, 1.4, back) * dense * u.dt;
  // Surges are lifted and thrown.
  for (var k = 0; k < 10; k++) {
    let s = u.surges[k];
    let a = (road.y - s.x) / s.y; let b = (back - s.z) / 1.5;
    let push = s.w * exp(-a * a - b * b) * smoothstep(2.0, 5.0, y) * dense;
    v += (vec3f(0.0, 8.0, 0.0) + ahead * 11.0 + right * a * 5.0) * push * u.dt;
  }
  // The front boils.
  let boil = smoothstep(-1.0, 0.8, back) * smoothstep(9.5, 5.0, back) * smoothstep(0.0, 0.8, deepY) * over;
  let place = vec3f(road.y, y - u.time * 1.2, back * 1.15);
  v += stir(place, u.time) * vec3f(26.0, 17.0, 26.0) * u.stir * boil * dense * u.dt;
  // It swells against her back, carries her on its face and breaks to both sides of her: nothing runs past her until it closes over her.
  if (u.her.w > 0.0) {
    let d = (vec3f(c) + 0.5) * u.h - u.her.xyz;
    let near = smoothstep(1.3, 0.3, length(d * vec3f(1.0, 0.8, 1.0))) * u.her.w * dense;
    let before = dot(d, ahead); let beside = dot(d, right);
    let reach = shore(beside, d.y, ahead.xz);
    v += (vec3f(0.0, 9.0, 0.0) + right * sign(beside) * 9.0 * (1.0 - u.face.w) + ahead * 30.0 * u.face.w * smoothstep(0.1, -0.2, before - reach) + stir(place * 1.3, u.time * 1.4) * 18.0) * near * u.dt;
    let round = smoothstep(1.9, 1.2, abs(beside)) * smoothstep(-0.35, 0.05, d.y + 0.3 * max(before, 0.0)) * smoothstep(1.9, 1.3, d.y) * u.her.w;
    v -= ahead * max(0.0, dot(v, ahead) - u.speed + (before - reach) * u.tight) * round * (1.0 - exp(-u.dt * 24.0));
  }
  // Nothing goes into stone.
  let me = kind[i]; let q = vec3i(c);
  if (me == 2u || kindAt(q - vec3i(1, 0, 0)) == 2u) { v.x = 0.0; }
  if (me == 2u || kindAt(q - vec3i(0, 1, 0)) == 2u) { v.y = 0.0; }
  if (me == 2u || kindAt(q - vec3i(0, 0, 1)) == 2u) { v.z = 0.0; }
  grid[i] = vec4f(v, full);
}`,sa=n+`
@group(0) @binding(1) var<storage, read> grid: array<vec4f>;
@group(0) @binding(2) var<storage, read> kind: array<u32>;
@group(0) @binding(3) var<storage, read> acc: array<i32>;
@group(0) @binding(4) var<storage, read> last: array<f32>;
@group(0) @binding(5) var<storage, read_write> rhs: array<f32>;
@group(0) @binding(6) var<storage, read_write> q: array<f32>;
fn v(c: vec3i) -> vec3f { if (!within(c)) { return vec3f(0.0); } return grid[cell(vec3u(c))].xyz; }
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let i = cell(c);
  if (kind[i] != 1u) { rhs[i] = 0.0; q[i] = 0.0; return; }
  let s = vec3i(c);
  let a = grid[i].xyz;
  var d = v(s + vec3i(1, 0, 0)).x - a.x + v(s + vec3i(0, 1, 0)).y - a.y + v(s + vec3i(0, 0, 1)).z - a.z;
  // Crowded cells spread out again, so the volume holds.
  let crowd = f32(acc[i * 8u + 6u]) / u.ppc;
  d -= clamp((crowd - 1.0) * 0.12, 0.0, 0.35) * u.h / u.dt;
  rhs[i] = d;
  let o = s + vec3i(u.shift);
  q[i] = 0.0;
  if (within(o) && u.reset < 0.5) { q[i] = last[cell(vec3u(o))]; }
}`,ca=n+`
override colour: u32 = 0u;
@group(0) @binding(1) var<storage, read> kind: array<u32>;
@group(0) @binding(2) var<storage, read> rhs: array<f32>;
@group(0) @binding(3) var<storage, read_write> q: array<f32>;
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) g: vec3u) {
  var c = g; c.x = g.x * 2u + ((g.y + g.z + colour) & 1u);
  if (any(c >= u.n)) { return; }
  let i = cell(c);
  if (kind[i] != 1u) { return; }
  var sum = 0.0; var open = 0.0;
  let s = vec3i(c);
  for (var k = 0u; k < 6u; k++) {
    var o = vec3i(0); o[k >> 1u] = select(-1, 1, (k & 1u) == 1u);
    let m = s + o;
    if (!within(m)) { open += 1.0; continue; }
    let j = cell(vec3u(m));
    if (kind[j] == 2u) { continue; }
    open += 1.0; sum += q[j];
  }
  if (open > 0.0) { q[i] = mix(q[i], (sum - rhs[i]) / open, 1.72); }
}`,la=n+`
@group(0) @binding(1) var<storage, read> grid: array<vec4f>;
@group(0) @binding(2) var<storage, read> kind: array<u32>;
@group(0) @binding(3) var<storage, read> q: array<f32>;
@group(0) @binding(4) var after: texture_storage_3d<rgba16float, write>;
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let i = cell(c);
  var v = grid[i];
  let me = kind[i];
  for (var a = 0; a < 3; a++) {
    if (c[a] == 0u) { continue; }
    var o = c; o[a] -= 1u;
    let j = cell(o);
    if (me == 2u || kind[j] == 2u) { v[a] = 0.0; }
    else if (me == 1u || kind[j] == 1u) { v[a] -= q[i] - q[j]; }
  }
  textureStore(after, c, v);
}`,ua=n+r+`
@group(0) @binding(1) var<storage, read_write> pos: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> vel: array<vec4f>;
@group(0) @binding(3) var<storage, read> acc: array<i32>;
@group(0) @binding(4) var<storage, read> solids: array<Solid>;
@group(0) @binding(5) var<storage, read> path: array<vec4f>;
@group(0) @binding(6) var before: texture_3d<f32>;
@group(0) @binding(7) var after: texture_3d<f32>;
@group(0) @binding(8) var smooth3: sampler;
fn take(t: texture_3d<f32>, g: vec3f) -> vec3f {
  let n = vec3f(u.n);
  return vec3f(
    textureSampleLevel(t, smooth3, (g + vec3f(0.5, 0.0, 0.0)) / n, 0.0).x,
    textureSampleLevel(t, smooth3, (g + vec3f(0.0, 0.5, 0.0)) / n, 0.0).y,
    textureSampleLevel(t, smooth3, (g + vec3f(0.0, 0.0, 0.5)) / n, 0.0).z);
}
fn place(id: u32, from0: f32, to0: f32, tries: u32) {
  for (var k = 0u; k < tries; k++) {
    let back = mix(from0, to0, random());
    let hall = halls(u.front - back) > 0.5; let side = random() * 2.0 - 1.0;
    let x = side * select(4.1, 9.2, hall); let far = abs(x);
    var y = 0.0;
    if (hall) {
      // On the road a little lower than on the causeway, in the aisles as deep as it can fill them.
      let floor = select(select(0.02, -0.4, far > 2.65 && far < 3.65), u.hall.z - 0.2, far > 4.4);
      y = mix(floor, 9.0, random());
      // Between the pillars it runs away to both sides, so there it also wells up inside, close behind the front and well under the surface, where nobody sees it come.
      let inside = mix(0.45, 1.0, smoothstep(4.5, 8.5, back));
      let top = select(0.78 * wall(back, x) * inside, u.hall.z + 2.2 * inside * smoothstep(0.0, 3.0, back) + 0.4 * sin(x * 1.7 + u.time * 2.3) + 0.3 * sin(back * 2.1 - u.time * 3.1), far > 4.4);
      if (y > top || (far > 3.65 && far < 4.4 && y < 0.2)) { continue; }
    } else {
      y = mix(select(0.02, -0.75, far > 2.65 && far < 3.65), 11.0, random());
      if (y > wall(back, x)) { continue; }
      if (far > 3.6 && y < 0.95) { continue; }
    }
    let r = fromPath(back, x);
    let p = vec3f(r.x, y - u.origin.y, r.y);
    let c = vec3i(floor(p / u.h));
    if (!within(c)) { continue; }
    if (u.reset < 0.5 && f32(acc[cell(vec3u(c)) * 8u + 6u]) > u.ppc * (0.35 + 0.5 * random())) { continue; }
    pos[id] = vec4f(p, 0.4 + 0.6 * random());
    vel[id] = vec4f(vec3f(r.z, 0.0, r.w) * (u.speed * mix(0.8, 1.3, y / 7.0) + u.leads.w * mix(-0.2, 0.3, y / 7.0)) + (vec3f(random(), random(), random()) - 0.5) * 1.5, 0.15);
    return;
  }
}
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) gid: vec3u) {
  let id = gid.x;
  if (id >= u.count) { return; }
  seed = hash(id ^ hash(u32(u.step) * 7919u + 13u));
  if (u.reset > 0.5) { pos[id] = vec4f(0.0); place(id, 0.0, 11.6, 24u); return; }
  var p = pos[id];
  if (p.w <= 0.0) { let indoors = halls(u.front - 6.0) > 0.5; place(id, select(7.6, 3.0, indoors), 11.6, select(3u, 8u, u.hall.w > 0.5)); return; }
  var v = vel[id];
  let g = p.xyz / u.h;
  let new3 = take(after, g); let old3 = take(before, g);
  let jump = length(v.xyz - old3);
  v = vec4f(mix(new3, v.xyz + new3 - old3, 0.965), v.w);
  let fast = length(v.xyz);
  if (fast > 28.0) { v = vec4f(v.xyz * 28.0 / fast, v.w); }
  var x = p.xyz + new3 * u.dt;
  let s = stone(x);
  let keep = 0.04 + 0.03 * fract(p.w * 7.3);
  if (s.w < keep) {
    x += s.xyz * (keep - s.w);
    let into = min(0.0, dot(v.xyz, s.xyz));
    v = vec4f(v.xyz - s.xyz * into, v.w);
  }
  let c = vec3u(clamp(vec3i(x / u.h), vec3i(0), vec3i(u.n) - 1));
  let road = path[c.x + u.n.x * c.z];
  let back = u.front - road.x;
  let full = textureSampleLevel(after, smooth3, g / vec3f(u.n), 0.0).w;
  // Air gets in where the water is thin and where it is torn, and rises out again slowly.
  // It is beaten in at the toe, where the wall falls on the road and over itself, and along every stone that stands in the way.
  let y = u.origin.y + x.y;
  // In patches: a lump that has just come down is white, the water that wells up beside it is still whole.
  let patches = sin(road.y * 2.4 + 1.5 * sin(u.time * 1.9 + back)) * sin(back * 2.1 + y * 1.9 + u.time * 2.7) + 0.6 * sin(road.y * 5.1 - y * 3.3 + u.time * 3.9);
  let toe = smoothstep(2.5, 0.0, y - select(0.0, u.hall.z, u.hall.w > 0.5 && abs(road.y) > 4.6) + patches * 1.2) * smoothstep(2.4, 0.3, back + patches * 0.8) * smoothstep(-0.7, 0.7, patches);
  let hit = smoothstep(0.6, 0.12, s.w) * (1.0 - abs(s.y)) * smoothstep(1.0, 5.0, length(new3 - vec3f(road.z, 0.0, road.w) * u.speed * 0.4));
  // How much water there is half a metre away in the six directions: 6 inside, 3 at a flat face, 1 in a crest.
  let r = vec3f(2.4) / vec3f(u.n); let q = g / vec3f(u.n);
  let near = textureSampleLevel(after, smooth3, q + vec3f(r.x, 0.0, 0.0), 0.0).w + textureSampleLevel(after, smooth3, q - vec3f(r.x, 0.0, 0.0), 0.0).w
    + textureSampleLevel(after, smooth3, q + vec3f(0.0, r.y, 0.0), 0.0).w + textureSampleLevel(after, smooth3, q - vec3f(0.0, r.y, 0.0), 0.0).w
    + textureSampleLevel(after, smooth3, q + vec3f(0.0, 0.0, r.z), 0.0).w + textureSampleLevel(after, smooth3, q - vec3f(0.0, 0.0, r.z), 0.0).w;
  // Crests break: the thinner and the higher, the whiter.
  let crest = smoothstep(3.1, 1.4, near) * smoothstep(2.0, 4.5, y) * smoothstep(-0.9, 0.5, patches);
  // Between the pillars it has a rim on every side, and where it runs out over the floor it is white (R-A15-42).
  let rim = halls(road.x) * smoothstep(3.9, 2.2, near) * smoothstep(1.7, 0.3, y - select(0.0, u.hall.z, abs(road.y) > 4.6)) * smoothstep(-1.1, 0.4, patches);
  // Whole at the edge of the road, white after a few metres of fall.
  let pour = smoothstep(4.3, 5.4, abs(road.y)) * smoothstep(-2.0, -5.5, new3.y + patches * 0.8);
  let air = clamp((jump - 0.9) * 0.34, 0.0, 1.6) + smoothstep(0.55, 0.12, full) * 1.5 + toe * (3.4 + 4.0 * gush()) + rim * 2.6 + hit * 1.6 + crest * 1.9 + pour * 2.6 + u.her.w * 5.0 * smoothstep(1.5, 0.4, length(x - u.her.xyz) + patches * 0.25);
  v.w = clamp(v.w + air * u.air * u.dt * (1.0 - v.w) - v.w * u.dt * u.settle, 0.0, 1.0);
  // A lump that has left the wall does not stay a lump: in a few tenths of a second the air tears it into drops.
  p.w -= u.dt * 5.0 * smoothstep(0.8, 0.2, near) * smoothstep(1.0, 2.2, y);
  if (y < u.origin.y + 0.3 || back > 12.2 || any(x < vec3f(0.3)) || any(x > vec3f(u.n) * u.h - 0.3)) { p.w = 0.0; }
  pos[id] = vec4f(x, p.w);
  vel[id] = v;
}`,da=n+`
@group(0) @binding(1) var after: texture_3d<f32>;
@group(0) @binding(2) var smooth3: sampler;
@group(0) @binding(3) var<storage, read> acc: array<i32>;
@group(0) @binding(4) var<storage, read> spray: array<i32>;
@group(0) @binding(5) var skin: texture_storage_3d<rgba16float, write>;
@group(0) @binding(6) var cloud: texture_storage_3d<rgba16float, write>;
@group(0) @binding(7) var<storage, read> path: array<vec4f>;
fn full(p: vec3f) -> f32 { return textureSampleLevel(after, smooth3, p, 0.0).w; }
/**
 * While the water carries her one sees her: before her hips, over the slope she lies on, no water is drawn between her and the lens. 0 there, 1 elsewhere, with a ragged rim.
 * The fluid keeps out of there by itself (force), but a lump that is thrown across for a tenth of a second is the picture in which she vanishes.
 */
fn seenThere(q: vec3f, ahead: vec2f) -> f32 {
  let d = q - u.her.xyz; let before = dot(d.xz, ahead); let beside = d.z * ahead.x - d.x * ahead.y;
  let rag = 0.16 * sin(beside * 5.1 + u.time * 9.0) + 0.12 * sin(d.y * 6.3 - u.time * 11.0 + beside * 2.0);
  let reach = shore(beside, d.y, ahead); let front = smoothstep(reach - 0.15, reach + 0.2, before + 0.5 * rag); let over = smoothstep(-0.25, 0.1, d.y + 0.3 * max(before, 0.0) + 0.5 * rag);
  return 1.0 - u.her.w * front * over * smoothstep(1.9, 1.2, abs(beside) + rag) * smoothstep(1.8, 1.3, d.y + rag);
}
/**
 * Share of the water that is drawn. New water stands ready at the back of the box, 8 to 10 m high, higher than the front that breaks: whoever looks back saw it as a
 * smooth hill in cloud. The fluid needs its weight, the picture does not: from 4.5 m behind the front on it is cut down to a ragged back of about 4 m.
 */
fn drawn(back: f32, x: f32, y: f32) -> f32 {
  let top = mix(12.0, 4.3, smoothstep(4.5, 8.0, back)) + 0.5 * sin(x * 1.3 + back * 0.9 + u.time * 1.7) + 0.3 * sin(x * 2.9 - back * 1.7 - u.time * 2.6);
  return 1.0 - smoothstep(top - 0.5, top + 0.9, y);
}
/**
 * Two thrown sheets that meet leave a round window with a firm edge between them, and that is an arch of rock (G1b). Real water goes on falling through it. How much
 * a place is such a window: water above and below within 2 m and on both sides across the road within 1.6 m, each of them up to half a metre nearer or further.
 * And one can look through it: a dent in the front has water behind it and stays as it is, and so does the hollow under the rolling front, which is open to the sides.
 */
fn window(p: vec3f, one: vec3f, ahead: vec2f) -> f32 {
  let deep = one / u.h * vec3f(ahead.x, 0.0, ahead.y) * 0.5; var some = 1.0;
  for (var k = 0; k < 4; k++) {
    let way = one / u.h * select(vec3f(ahead.y, 0.0, -ahead.x) * 1.6, vec3f(0.0, 2.0, 0.0), k < 2) * select(-1.0, 1.0, (k & 1) == 0);
    var here = 0.0;
    for (var r = 1; r < 4; r++) { let q = p + way * f32(r) / 3.0; here = max(here, max(full(q), max(full(q + deep), full(q - deep)))); }
    some = min(some, here);
    if (some < 0.25) { return 0.0; }
  }
  let near = max(full(p + deep * 1.6), full(p - deep * 1.6)); let far = max(full(p + deep * 2.8), full(p - deep * 2.8));
  return smoothstep(0.25, 0.6, some) * smoothstep(0.45, 0.2, max(near, far));
}
/**
 * Mud that is thrown high and hangs there as a rope, a thin tongue or a lump with a neck is a root, an arch of clay (ORCH, 26 December 02:14). So thin it has long broken
 * into drops, and those are drawn anyway. How much of the ball of 0.9 m round a place is water: a sheet of 0.25 m fills a seventh of it, the crest of the body a third.
 */
fn borne(p: vec3f, one: vec3f, y: f32) -> f32 {
  let high = smoothstep(2.6, 3.8, y); var some = 0.0;
  if (high <= 0.0) { return 1.0; }
  for (var k = 0; k < 14; k++) {
    let turn = select(-1.0, 1.0, (k & 1) == 0); let axis = (k - 8) / 2;
    var way = vec3f(turn, select(-1.0, 1.0, (k & 2) == 0), select(-1.0, 1.0, (k & 4) == 0)) * 0.577;
    if (k > 7) { way = vec3f(select(0.0, turn, axis == 0), select(0.0, turn, axis == 1), select(0.0, turn, axis == 2)); }
    some += min(full(p + way * 0.9 * one / u.h), 1.0);
  }
  return mix(1.0, smoothstep(0.12, 0.26, some / 14.0), high);
}
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let one = 1.0 / vec3f(u.n);
  let p = (vec3f(c) + 0.5) * one;
  let e = 1.1;
  let slope = vec3f(
    full(p + one * vec3f(e, 0.0, 0.0)) - full(p - one * vec3f(e, 0.0, 0.0)),
    full(p + one * vec3f(0.0, e, 0.0)) - full(p - one * vec3f(0.0, e, 0.0)),
    full(p + one * vec3f(0.0, 0.0, e)) - full(p - one * vec3f(0.0, 0.0, e)));
  let road = path[c.x + u.n.x * c.z]; let y = u.origin.y + (f32(c.y) + 0.5) * u.h; let back = u.front - road.x;
  var keep = drawn(back, road.y, y); var steeper = vec3f(0.0, full(p) * (drawn(back, road.y, y + e * u.h) - drawn(back, road.y, y - e * u.h)), 0.0);
  if (u.her.w > 0.0) {
    let q = (vec3f(c) + 0.5) * u.h; let free = seenThere(q, road.zw); let s = e * u.h;
    steeper = steeper * free + full(p) * keep * vec3f(
      seenThere(q + vec3f(s, 0.0, 0.0), road.zw) - seenThere(q - vec3f(s, 0.0, 0.0), road.zw),
      seenThere(q + vec3f(0.0, s, 0.0), road.zw) - seenThere(q - vec3f(0.0, s, 0.0), road.zw),
      seenThere(q + vec3f(0.0, 0.0, s), road.zw) - seenThere(q - vec3f(0.0, 0.0, s), road.zw));
    keep *= free;
  }
  if (u.lens.w > 0.05 && length((vec3f(c) + 0.5) * u.h - u.lens.xyz) < u.lens.w + 1.0) {
    let q = (vec3f(c) + 0.5) * u.h; let free = beyond(q); let s = e * u.h;
    steeper = steeper * free + full(p) * keep * vec3f(
      beyond(q + vec3f(s, 0.0, 0.0)) - beyond(q - vec3f(s, 0.0, 0.0)),
      beyond(q + vec3f(0.0, s, 0.0)) - beyond(q - vec3f(0.0, s, 0.0)),
      beyond(q + vec3f(0.0, 0.0, s)) - beyond(q - vec3f(0.0, 0.0, s)));
    keep *= free;
  }
  var number = 0.0; var foam = 0.0; var drops = 0.0;
  for (var k = -1; k <= 1; k++) { for (var j = -1; j <= 1; j++) { for (var i = -1; i <= 1; i++) {
    let o = vec3i(c) + vec3i(i, j, k);
    if (!within(o)) { continue; }
    let a = cell(vec3u(o));
    let w = f32((2 - abs(i)) * (2 - abs(j)) * (2 - abs(k)));
    number += w * f32(acc[a * 8u + 6u]); foam += w * f32(acc[a * 8u + 7u]) / 4096.0;
    drops += w * f32(spray[a]);
  } } }
  // It piles up white against her.
  var piled = 0.0;
  if (u.her.w * u.face.w > 0.0) {
    let q = (vec3f(c) + 0.5) * u.h;
    piled = u.her.w * u.face.w * smoothstep(0.1, 0.7, nearHer(q - u.her.xyz) + 0.22 * sin(q.x * 7.1 + q.y * 5.3 + u.time * 13.0) * sin(q.z * 6.1 - q.y * 7.7 + u.time * 9.0));
  }
  // Where the front beats against the inner face of a parapet it is foam and comes in ragged tongues. Smooth brown water that ends upright at a wall is a board (R-A15-26).
  // Only up to the top of the parapet, 0.9 m: what climbs over it would get slits.
  let side = abs(road.y); var beat = 0.0; var whole = keep;
  if (side > 2.3 && side < 4.3 && y < 1.2 && halls(road.x) < 0.5) {
    let before = full(p + one / u.h * vec3f(road.z, 0.0, road.w) * 0.8);
    beat = smoothstep(2.3, 3.2, side) * smoothstep(4.3, 3.9, side) * smoothstep(1.2, 0.8, y) * smoothstep(0.6, 0.2, before);
    whole *= 1.0 - 0.45 * beat * smoothstep(-0.3, 0.9, sin(y * 5.1 + u.time * 6.0 + sign(road.y) * 1.3) + 0.7 * sin(y * 2.3 - road.y * 4.0 - u.time * 4.0));
  }
  var solid = 1.0;
  if (number > 0.0) { solid = borne(p, one, y); whole *= solid; }
  let body = min(1.5, number / 64.0 / u.ppc) * whole;
  var gap = 0.0;
  if (body < 0.35 && y > 1.0 && y < 9.0) { gap = window(p, one, road.zw) * smoothstep(1.0, 1.8, y) * keep * smoothstep(0.35, 0.15, body); }
  textureStore(skin, c, vec4f(-slope * keep * solid - steeper, max(foam / max(number, 1e-3), max(1.6 * piled, max(0.6 * gap, 0.62 * beat * step(0.05, body))))));
  // What stops light: the water itself, and the drops in the air (1 = as thick as water full of foam).
  textureStore(cloud, c, vec4f(max(body, 0.6 * gap), drops / 64.0 / 4096.0, whole, 0.6 * gap));
}`,fa=n+r+`
@group(0) @binding(1) var cloud: texture_3d<f32>;
@group(0) @binding(2) var smooth3: sampler;
@group(0) @binding(3) var<storage, read> solids: array<Solid>;
@group(0) @binding(4) var lit: texture_storage_3d<rgba16float, write>;
fn thick(p: vec3f) -> f32 { let c = textureSampleLevel(cloud, smooth3, p, 0.0); return c.x + c.y; }
/** 0 when stone stands between here and the sun. */
fn sunSeen(p: vec3f) -> f32 {
  for (var i = 0u; i < u32(u.solids); i++) {
    let s = solids[i];
    let q = p - s.centre;
    if (s.kind > 1.5) { continue; }
    if (s.kind > 0.5) {
      let a = dot(u.sun.xz, u.sun.xz); let b = dot(q.xz, u.sun.xz); let c = dot(q.xz, q.xz) - s.half.x * s.half.x;
      let d = b * b - a * c;
      if (d <= 0.0) { continue; }
      let t = (-b - sqrt(d)) / a;
      if (t > 0.0 && abs(q.y + u.sun.y * t) < s.half.y) { return 0.0; }
    } else {
      let t0 = (-s.half - q) / u.sun; let t1 = (s.half - q) / u.sun;
      let near3 = min(t0, t1); let far3 = max(t0, t1);
      let near = max(near3.x, max(near3.y, near3.z)); let far = min(far3.x, min(far3.y, far3.z));
      if (near < far && far > 0.0 && near > 0.0) { return 0.0; }
    }
  }
  return 1.0;
}
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let one = 1.0 / vec3f(u.n);
  let p = (vec3f(c) + 0.5) * one;
  let m = u.h;
  var depth = 0.0; var s = 0.6; 
  for (var i = 0; i < 14; i++) { let w = 0.8 + f32(i) * 0.12; depth += thick(p + u.sun * one * s) * w * m; s += w; }
  var sky = 0.0;
  let ways = array<vec3f, 6>(vec3f(0.0, 1.0, 0.0), vec3f(0.8, 0.6, 0.0), vec3f(-0.8, 0.6, 0.0), vec3f(0.0, 0.6, 0.8), vec3f(0.0, 0.6, -0.8), vec3f(0.0, -1.0, 0.0));
  for (var k = 0; k < 6; k++) {
    var t = 0.0;
    for (var i = 1; i < 6; i++) { t += thick(p + ways[k] * one * f32(i) * 1.3) * 1.3 * m; }
    sky += exp(-t * 2.6) * select(1.0, 0.35, k == 5);
  }
  let seen = sunSeen((vec3f(c) + 0.5) * u.h);
  // Direct light dies quickly, light that has bounced between bubbles goes much deeper.
  textureStore(lit, c, vec4f(exp(-depth * 2.6), sky / 5.35, seen * exp(-depth * 0.75), seen));
}`,pa=n+r+`
@group(0) @binding(1) var<storage, read> pos: array<vec4f>;
@group(0) @binding(2) var<storage, read> vel: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> dpos: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> dvel: array<vec4f>;
@group(0) @binding(5) var<storage, read_write> count: array<atomic<i32>>;
@group(0) @binding(6) var<storage, read> solids: array<Solid>;
@group(0) @binding(7) var after: texture_3d<f32>;
@group(0) @binding(8) var skin: texture_3d<f32>;
@group(0) @binding(9) var smooth3: sampler;
override drops: u32 = 1u;
fn take(t: texture_3d<f32>, g: vec3f) -> vec3f {
  let n = vec3f(u.n);
  return vec3f(
    textureSampleLevel(t, smooth3, (g + vec3f(0.5, 0.0, 0.0)) / n, 0.0).x,
    textureSampleLevel(t, smooth3, (g + vec3f(0.0, 0.5, 0.0)) / n, 0.0).y,
    textureSampleLevel(t, smooth3, (g + vec3f(0.0, 0.0, 0.5)) / n, 0.0).z);
}
fn birth(id: u32) {
  // Water is thrown in bursts: 64 neighbours leave from one place in one direction, eight of them on each rope.
  seed = hash((id >> 6u) ^ hash(u32(u.step) * 104729u + 7u));
  let parent = u32(random() * f32(u.count)) % u.count;
  let p = pos[parent]; var v = vel[parent];
  if (p.w <= 0.0) { return; }
  let g = p.xyz / u.h;
  let here = textureSampleLevel(after, smooth3, g / vec3f(u.n), 0.0).w;
  let out = textureSampleLevel(skin, smooth3, g / vec3f(u.n), 0.0);
  let edge = smoothstep(0.95, 0.45, here) + 1.5 * smoothstep(0.35, 0.12, here);
  let fast = length(v.xyz - vec3f(0.0)) / max(u.speed, 4.0);
  if (random() > u.spray * edge * (0.12 + 0.9 * v.w * v.w) * clamp(fast, 0.2, 1.5)) { return; }
  let n = normalize(out.xyz + vec3f(0.0, 1e-3, 0.0));
  let hard = random();
  let away = 0.3 + 4.2 * hard * hard * hard;
  let whole = (vec3f(random(), random(), random()) - 0.5) * (1.0 + 2.6 * hard);
  // The hardest ones are flung forward, over her head and past the camera.
  let fling = smoothstep(0.82 - 0.3 * gush(), 1.0, hard) * random();
  let ahead = fromPath(0.0, 0.0).zw;
  v += vec4f(ahead.x * 8.5, 3.6, ahead.y * 8.5, 0.0) * fling;
  seed = hash((id >> 3u) ^ hash(u32(u.step) * 7577u + 3u));
  let line = normalize(vec3f(random(), random(), random()) - 0.5 + v.xyz * 0.04);
  let long = 0.02 + 0.2 * random() * random();
  let kick = whole + (vec3f(random(), random(), random()) - 0.5) * (0.5 + 1.6 * hard);
  let start = (vec3f(random(), random(), random()) - 0.5) * 0.3;
  let pull = (random() - 0.2) * 2.4;
  // Most fall back at once, so the air is full at the crest and nearly empty further out.
  let far = random();
  let life = 0.18 + 2.0 * far * far * far * far;
  let coarse = random();
  let k = f32(id & 7u) / 7.0 - 0.5;
  seed = hash(id ^ hash(u32(u.step) * 65537u));
  let own = (vec3f(random(), random(), random()) - 0.5);
  dpos[id] = vec4f(p.xyz + start + n * 0.06 + line * long * k + own * 0.04, life * (0.85 + 0.3 * random()));
  // size of the drop, metres: many fine, few coarse
  var size = mix(0.0005, 0.0032, pow(random(), 5.0)) * mix(0.7, 1.9, pow(coarse, 6.0));
  if (random() < 0.012 * smoothstep(0.7, 0.3, life)) { size = 0.004 + 0.011 * pow(random(), 4.0); } // gobbets, few, only near the crest
  dvel[id] = vec4f(v.xyz + n * away + kick + line * k * pull + own * 0.7, size);
}
@compute @workgroup_size(64) fn main(@builtin(global_invocation_id) gid: vec3u) {
  let id = gid.x;
  if (id >= drops) { return; }
  if (u.reset > 0.5) { dpos[id] = vec4f(0.0); return; }
  var p = dpos[id];
  if (p.w <= 0.0) { birth(id); return; }
  p = vec4f(p.xyz - u.shift * u.h, p.w - u.dt);
  var v = dvel[id];
  let g = p.xyz / u.h;
  let inBox = within(vec3i(floor(g)));
  var here = 0.0;
  if (inBox) { here = textureSampleLevel(after, smooth3, g / vec3f(u.n), 0.0).w; }
  let wet = smoothstep(0.25, 0.7, here);
  // In the air: weight, and drag that bites the small ones.
  let speed = length(v.xyz);
  let terminal = mix(5.0, 9.5, clamp(v.w / 0.012, 0.0, 1.0));
  var a = vec3f(0.0, -9.81, 0.0) - v.xyz * speed * 9.81 / (terminal * terminal);
  v = vec4f(v.xyz + a * u.dt * (1.0 - wet), v.w);
  if (wet > 0.0) {
    // On the water: it rides along and is squeezed back out to the surface.
    let flow = take(after, g);
    let n = textureSampleLevel(skin, smooth3, g / vec3f(u.n), 0.0).xyz;
    v = vec4f(mix(v.xyz, flow + n * 1.6, wet * 0.35), v.w);
    p.w -= u.dt * wet * 0.6;
  }
  var x = p.xyz + v.xyz * u.dt;
  if (inBox) {
    let s = stone(x);
    if (s.w < 0.01) {
      x += s.xyz * (0.01 - s.w);
      v = vec4f(v.xyz - s.xyz * min(0.0, dot(v.xyz, s.xyz)) * 1.15, v.w);
      v = vec4f(v.xyz * 0.9, v.w);
      p.w -= u.dt * 2.0;
    }
    let c = vec3i(floor(x / u.h));
    // How much light a drop stops, drawn as the area it stands for.
    if (within(c)) { atomicAdd(&count[cell(vec3u(c))], i32(4096.0 * 0.004 * clamp(p.w * 3.0, 0.0, 1.0) * v.w / 0.006)); }
  } else if (u.origin.y + x.y < -14.0) { p.w = 0.0; }
  dpos[id] = vec4f(x, p.w);
  dvel[id] = v;
}`,ma=n+`
@group(0) @binding(1) var made: texture_storage_3d<rgba16float, write>;
fn point(c: vec3i, n: i32, s: u32) -> vec4f {
  let w = ((c % n) + n) % n;
  seed = hash(u32(w.x) + hash(u32(w.y) + hash(u32(w.z) + s)));
  return vec4f(random(), random(), random(), random());
}
fn domes(p: vec3f, n: i32, s: u32) -> f32 {
  let q = p * f32(n); let c = vec3i(floor(q));
  var best = 0.0;
  for (var k = -1; k <= 1; k++) { for (var j = -1; j <= 1; j++) { for (var i = -1; i <= 1; i++) {
    let o = c + vec3i(i, j, k);
    let r = point(o, n, s);
    let e = vec3f(o) + r.xyz - q;
    let size = 0.62 + 0.5 * r.w;
    let d = 1.0 - dot(e, e) / (size * size);
    if (d > 0.0) { best = max(best, sqrt(d) * size); }
  } } }
  return best;
}
fn value(p: vec3f) -> f32 { return domes(p, 4, 11u) * 0.62 + domes(p, 9, 77u) * 0.36; }
@compute @workgroup_size(4, 4, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  let p = (vec3f(c) + 0.5) / 64.0; let e = 1.0 / 64.0;
  let v = value(p);
  let slope = vec3f(value(p + vec3f(e, 0.0, 0.0)) - value(p - vec3f(e, 0.0, 0.0)), value(p + vec3f(0.0, e, 0.0)) - value(p - vec3f(0.0, e, 0.0)), value(p + vec3f(0.0, 0.0, e)) - value(p - vec3f(0.0, 0.0, e))) * 32.0;
  textureStore(made, c, vec4f(slope, v));
}`,ha=n+`
@group(0) @binding(1) var after: texture_3d<f32>;
@group(0) @binding(2) var smooth3: sampler;
@group(0) @binding(3) var<storage, read> path: array<vec4f>;
@group(0) @binding(4) var one0: texture_3d<f32>;
@group(0) @binding(5) var two0: texture_3d<f32>;
@group(0) @binding(6) var one1: texture_storage_3d<rgba16float, write>;
@group(0) @binding(7) var two1: texture_storage_3d<rgba16float, write>;
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let n = vec3f(u.n);
  let g = vec3f(c) + 0.5;
  let m = textureSampleLevel(after, smooth3, g / n, 0.0);
  let road = path[c.x + u.n.x * c.z];
  let calm = vec3f(road.z, 0.0, road.w) * u.speed;
  let v = mix(calm, vec3f(textureSampleLevel(after, smooth3, (g + vec3f(0.5, 0.0, 0.0)) / n, 0.0).x, textureSampleLevel(after, smooth3, (g + vec3f(0.0, 0.5, 0.0)) / n, 0.0).y, textureSampleLevel(after, smooth3, (g + vec3f(0.0, 0.0, 0.5)) / n, 0.0).z), smoothstep(0.02, 0.2, m.w));
  let origin = (g + u.shift - v * u.dt / u.h) / n;
  let p = vec2f(fract(u.time / u.life), fract(u.time / u.life + 0.5));
  let start = u.dt / u.life * 1.01;
  var a = vec3f(0.0); var b = vec3f(0.0);
  if (p.x > start && u.reset < 0.5) { a = textureSampleLevel(one0, smooth3, origin, 0.0).xyz + v * u.dt; }
  if (p.y > start && u.reset < 0.5) { b = textureSampleLevel(two0, smooth3, origin, 0.0).xyz + v * u.dt; }
  // How well the water here hangs together with the wall: 1 in its mass, a little less with every cell further out. The word goes from cell to
  // cell, one in every step, so a piece that has come loose forgets it in about half a second.
  var held = 0.0;
  if (m.w > 0.12 && u.reset < 0.5) {
    let r = 1.0 / n;
    let x = max(textureSampleLevel(one0, smooth3, origin + vec3f(r.x, 0.0, 0.0), 0.0).w, textureSampleLevel(one0, smooth3, origin - vec3f(r.x, 0.0, 0.0), 0.0).w);
    let y = max(textureSampleLevel(one0, smooth3, origin + vec3f(0.0, r.y, 0.0), 0.0).w, textureSampleLevel(one0, smooth3, origin - vec3f(0.0, r.y, 0.0), 0.0).w);
    let z = max(textureSampleLevel(one0, smooth3, origin + vec3f(0.0, 0.0, r.z), 0.0).w, textureSampleLevel(one0, smooth3, origin - vec3f(0.0, 0.0, r.z), 0.0).w);
    held = max(x, max(y, z)) - mix(0.05, 0.015, smoothstep(0.15, 0.4, m.w));
  }
  let high = u.origin.y + g.y * u.h;
  held = max(held, smoothstep(0.3, 0.6, m.w) * max(smoothstep(3.0, 2.0, high), smoothstep(6.0, 7.5, u.front - road.x)));
  textureStore(one1, c, vec4f(a, held));
  textureStore(two1, c, vec4f(b, 0.0));
}`,ga=n+`
override axis: u32 = 0u;
@group(0) @binding(1) var cloud: texture_3d<f32>;
@group(0) @binding(2) var<storage, read> read0: array<f32>;
@group(0) @binding(3) var<storage, read_write> write0: array<f32>;
@group(0) @binding(4) var result: texture_storage_3d<rgba16float, write>;
fn half(c: vec3u) -> u32 { let n = u.n / 2u; return c.x + n.x * (c.y + n.y * c.z); }
@compute @workgroup_size(8, 4, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  let n = u.n / 2u;
  if (any(c >= n)) { return; }
  var best = 49.0;
  for (var i = -6; i <= 6; i++) {
    var o = vec3i(c); o[axis] += i;
    if (o[axis] < 0 || o[axis] >= i32(n[axis])) { continue; }
    var d = 0.0;
    if (axis == 0u) {
      let q = vec3i(o) * 2; var most = 0.0;
      for (var k = 0; k < 8; k++) { most = max(most, textureLoad(cloud, q + vec3i(k & 1, (k >> 1) & 1, k >> 2), 0).x); }
      d = select(49.0, 0.0, most > 0.15); // thinner than 0.19 no billow makes a surface of it (floodShape, with level and lump of tune.ts)
    } else { d = read0[half(vec3u(o))]; }
    best = min(best, d + f32(i * i));
  }
  write0[half(c)] = best;
  if (axis == 2u) { textureStore(result, c, vec4f(sqrt(best), 0.0, 0.0, 0.0)); }
}`,_a=n+aa+`
@group(0) @binding(1) var after: texture_3d<f32>;
@group(0) @binding(2) var smooth3: sampler;
@group(0) @binding(3) var<storage, read> path: array<vec4f>;
@group(0) @binding(4) var cloud: texture_3d<f32>;
@group(0) @binding(5) var skin: texture_3d<f32>;
@group(0) @binding(6) var haze0: texture_3d<f32>;
@group(0) @binding(7) var haze1: texture_storage_3d<rgba16float, write>;
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let n = vec3f(u.n);
  let g = vec3f(c) + 0.5;
  let m = textureSampleLevel(after, smooth3, g / n, 0.0);
  let road = path[c.x + u.n.x * c.z];
  let ahead = vec3f(road.z, 0.0, road.w);
  let back = u.front - road.x; let y = u.origin.y + g.y * u.h;
  // The front pushes air before it, the air rolls up over the crest and falls behind.
  let gust = ahead * (u.speed * mix(0.55, 1.05, smoothstep(-4.0, 1.5, back)) - 0.3 * u.leads.w * smoothstep(1.5, -4.0, back)) + vec3f(0.0, 1.9 * smoothstep(-2.0, 0.5, back) * smoothstep(7.0, 2.0, back) - 0.3, 0.0);
  let air = gust + stir(vec3f(road.y, y - u.time * 0.8, back) * 0.42, u.time * 0.8) * 1.5;
  let v = mix(air, m.xyz, smoothstep(0.05, 0.35, m.w));
  let origin = (g + u.shift - v * u.dt / u.h) / n;
  var d = 0.0;
  if (u.reset < 0.5 && all(origin > vec3f(0.0)) && all(origin < vec3f(1.0))) {
    // It spreads as it drifts, along one axis after the other: what a cell gives off must not stay a cell with corners.
    let way = u32(u.step) % 3u; let off = 0.7 * vec3f(f32(way == 0u), f32(way == 1u), f32(way == 2u)) / n;
    d = 0.5 * (textureSampleLevel(haze0, smooth3, origin + off, 0.0).w + textureSampleLevel(haze0, smooth3, origin - off, 0.0).w);
  }
  let thing = textureSampleLevel(cloud, smooth3, g / n, 0.0);
  let foam = textureSampleLevel(skin, smooth3, g / n, 0.0).w;
  // The foam that gather lays along the parapets makes none, or a pale curtain hangs on the wall.
  let along = smoothstep(2.3, 3.2, abs(road.y)) * smoothstep(1.4, 1.0, y);
  let torn = smoothstep(0.02, 0.2, thing.x) * smoothstep(0.75, 0.3, thing.x) * foam * (1.0 - along);
  let hit = length(m.xyz - air) * smoothstep(0.02, 0.1, m.w);
  // Where the wall comes down on the road it bursts into mist, which rolls ahead of it and hides the foot.
  let foot = smoothstep(1.6, 0.1, y) * smoothstep(-1.2, -0.2, back) * smoothstep(1.6, 0.4, back) * smoothstep(4.0, 3.0, abs(road.y));
  // Thick to about 6 m, thin above: the temple behind stays to be seen.
  // In the hall much more of it is torn, and all that mist would hide the wave: there it is a fringe at the foot and at the top, and hardly any before the body.
  let roofed = halls(road.x);
  d = d * exp(-u.dt * (1.4 + 1.4 * roofed + 3.5 * smoothstep(3.0, 7.5, y))) + (1.0 - roofed * (0.5 + 0.35 * smoothstep(1.0, 2.2, y) * smoothstep(5.6, 4.4, y))) * u.hazeIn * u.dt * (torn * (0.5 + 0.22 * hit) + foot * 2.6 + 16.0 * min(thing.y, 0.12));
  textureStore(haze1, c, vec4f(air, min(d, 2.5)));
}`,eo=n+`
struct Moment { lag: f32, a: f32, b: f32, c: f32 }
@group(0) @binding(1) var<storage, read> moment: Moment;
@group(0) @binding(2) var after: texture_3d<f32>;
@group(0) @binding(3) var smooth3: sampler;
@group(0) @binding(4) var skin: texture_3d<f32>;
@group(0) @binding(5) var cloud: texture_3d<f32>;
@group(0) @binding(6) var one0: texture_3d<f32>;
@group(0) @binding(7) var two0: texture_3d<f32>;
@group(0) @binding(8) var a1: texture_storage_3d<rgba16float, write>;
@group(0) @binding(9) var b1: texture_storage_3d<rgba16float, write>;
@group(0) @binding(10) var n1: texture_storage_3d<rgba16float, write>;
@group(0) @binding(11) var haze: texture_3d<f32>;
@group(0) @binding(12) var v1: texture_storage_3d<rgba16float, write>;
@compute @workgroup_size(8, 8, 4) fn main(@builtin(global_invocation_id) c: vec3u) {
  if (any(c >= u.n)) { return; }
  let n = vec3f(u.n);
  let g = vec3f(c) + 0.5;
  let m = textureSampleLevel(after, smooth3, g / n, 0.0);
  let v = vec3f(textureSampleLevel(after, smooth3, (g + vec3f(0.5, 0.0, 0.0)) / n, 0.0).x, textureSampleLevel(after, smooth3, (g + vec3f(0.0, 0.5, 0.0)) / n, 0.0).y, textureSampleLevel(after, smooth3, (g + vec3f(0.0, 0.0, 0.5)) / n, 0.0).z);
  let p = (g - v * moment.lag / u.h) / n;
  let s = textureSampleLevel(skin, smooth3, p, 0.0);
  let d = textureSampleLevel(cloud, smooth3, p, 0.0);
  let first = textureSampleLevel(one0, smooth3, p, 0.0);
  let one = first.xyz + v * moment.lag;
  let two = textureSampleLevel(two0, smooth3, p, 0.0).xyz + v * moment.lag;
  // Whole water is drawn from the smooth average, so that it can mirror. Torn water keeps what each cell holds.
  // A piece that hangs on nothing is not drawn as a body: by then it is drops and mist.
  // Only the curtain in a window between two sheets is drawn although no cell holds it: it is thin, and the march tears it into threads.
  textureStore(a1, c, vec4f(one, max(d.w, mix(d.x, m.w * d.z, 0.5 * smoothstep(0.12, 0.4, s.w)) * smoothstep(0.1, 0.35, first.w))));
  textureStore(b1, c, vec4f(two, s.w));
  let air = textureSampleLevel(haze, smooth3, g / n, 0.0);
  let mist = textureSampleLevel(haze, smooth3, (g - air.xyz * moment.lag / u.h) / n, 0.0).w;
  textureStore(n1, c, vec4f(s.xyz, mist));
  textureStore(v1, c, vec4f(mix(air.xyz, v, smoothstep(0.02, 0.2, m.w)), d.x));
}`,to=n+r+`
struct Thing { place: vec4f, turn: vec4f, motion: vec4f, spin: vec4f }
@group(0) @binding(1) var<storage, read_write> things: array<Thing>;
@group(0) @binding(2) var<storage, read> kinds: array<vec4f>;
@group(0) @binding(3) var<storage, read> solids: array<Solid>;
@group(0) @binding(4) var after: texture_3d<f32>;
@group(0) @binding(5) var smooth3: sampler;
fn rotate(q: vec4f, a: vec3f) -> vec3f { return a + 2.0 * cross(q.xyz, cross(q.xyz, a) + q.w * a); }
fn times(a: vec4f, b: vec4f) -> vec4f { return vec4f(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz)); }
fn flow(p: vec3f) -> vec4f {
  let g = p / u.h; let n = vec3f(u.n);
  if (any(g < vec3f(1.0)) || any(g > n - 1.0)) { return vec4f(0.0); }
  return vec4f(
    textureSampleLevel(after, smooth3, (g + vec3f(0.5, 0.0, 0.0)) / n, 0.0).x,
    textureSampleLevel(after, smooth3, (g + vec3f(0.0, 0.5, 0.0)) / n, 0.0).y,
    textureSampleLevel(after, smooth3, (g + vec3f(0.0, 0.0, 0.5)) / n, 0.0).z,
    textureSampleLevel(after, smooth3, g / n, 0.0).w);
}
@compute @workgroup_size(8) fn main(@builtin(global_invocation_id) gid: vec3u) {
  let id = gid.x;
  if (id >= arrayLength(&things)) { return; }
  var a = things[id];
  let kind = kinds[id]; let size = kind.xyz; let heavy = kind.w; // half size, weight against water
  seed = hash((id * 977u) ^ hash(u32(u.step) * 31337u + 5u));
  if (u.reset > 0.5) { a.place = vec4f(0.0, -99.0, 0.0, -0.15 * f32(id) - 0.05); things[id] = a; return; }
  if (a.place.w <= 0.0) {
    // Waiting. Then it comes in with the water at the back, high enough to be seen soon.
    a.place.w += u.dt;
    if (a.place.w > 0.0) {
      let x = (random() * 2.0 - 1.0) * 2.7;
      let r = fromPath(mix(6.5, 9.0, random()), x);
      a.place = vec4f(r.x, mix(2.5, 5.8, random()) - u.origin.y, r.y, 1.0);
      a.turn = normalize(vec4f(random() - 0.5, random() - 0.5, random() - 0.5, random() - 0.5) + vec4f(1e-3));
      a.motion = vec4f(r.z * u.speed * 1.1, 1.0, r.w * u.speed * 1.1, 0.0);
      a.spin = vec4f((vec3f(random(), random(), random()) - 0.5) * 5.0, 0.0);
    }
    things[id] = a; return;
  }
  a.place = vec4f(a.place.xyz - u.shift * u.h, a.place.w + u.dt);
  let mass = 8.0 * size.x * size.y * size.z * heavy * 1000.0;
  let inertia = max((size.yzx * size.yzx + size.zxy * size.zxy) / 3.0, vec3f(0.02)); // per kilogram, round its own axes
  var push = vec3f(0.0, -9.81, 0.0); var twist = vec3f(0.0);
  let area = (size.x * size.y + size.y * size.z + size.z * size.x) * 8.0 / 3.0;
  let bite = 0.5 * 1000.0 * 1.5 * area / mass / 15.0;
  for (var k = 0; k < 15; k++) {
    // Ends, middle and corners.
    let c = vec3f(f32(k % 5) * 0.5 - 1.0, f32((k / 5) - 1), f32(((k * 7) % 3) - 1)) * 0.86;
    var arm = size * select(select(c.xyz, c.yxz, size.y > size.x), c.yzx, size.z > max(size.x, size.y));
    arm = rotate(a.turn, arm);
    let w = flow(a.place.xyz + arm);
    let under = smoothstep(0.12, 0.6, w.w);
    let slip = w.xyz - (a.motion.xyz + cross(a.spin.xyz, arm));
    let f = (vec3f(0.0, 9.81 / heavy / 15.0, 0.0) + slip * min(length(slip) * bite, 0.3 / u.dt / 15.0)) * under;
    push += f; twist += cross(arm, f);
  }
  a.motion = vec4f(a.motion.xyz + push * u.dt, 0.0);
  let back4 = vec4f(-a.turn.xyz, a.turn.w);
  a.spin = vec4f((a.spin.xyz + rotate(a.turn, rotate(back4, twist) / inertia) * u.dt) * (1.0 - 0.6 * u.dt), 0.0);
  // Stone stops it: every corner is kept out and pushed back.
  for (var k = 0; k < 8; k++) {
    let arm = rotate(a.turn, size * (vec3f(f32(k & 1), f32((k >> 1) & 1), f32(k >> 2)) * 2.0 - 1.0));
    let s = stone(a.place.xyz + arm);
    if (s.w < 0.0) {
      a.place = vec4f(a.place.xyz - s.xyz * max(s.w, -0.3) * 0.5, a.place.w);
      let speed = dot(a.motion.xyz + cross(a.spin.xyz, arm), s.xyz);
      if (speed < 0.0) {
        let lever = cross(arm, s.xyz); let own = rotate(back4, lever);
        let kick = -1.25 * speed / (1.0 + dot(own / inertia, own)) * 0.5;
        a.motion = vec4f(a.motion.xyz + s.xyz * kick, 0.0);
        a.spin = vec4f(a.spin.xyz + rotate(a.turn, own / inertia) * kick, 0.0);
      }
    }
  }
  // While the water carries her, nothing that drifts comes between her and the lens: it stays behind her in the water. What is already past her when the blow comes is gone in the spray.
  if (u.her.w > 0.0 && a.place.y > -50.0) {
    let to = fromPath(0.0, 0.0).zw; let d = a.place.xyz - u.her.xyz;
    let x = rotate(a.turn, vec3f(size.x, 0.0, 0.0)); let y = rotate(a.turn, vec3f(0.0, size.y, 0.0)); let z = rotate(a.turn, vec3f(0.0, 0.0, size.z));
    let tip = dot(d.xz, to) + abs(dot(x.xz, to)) + abs(dot(y.xz, to)) + abs(dot(z.xz, to));
    let v = dot(a.motion.xz, to); let less = max(0.0, v - u.speed + (tip + 0.5) * 9.0) * u.her.w;
    a.motion -= vec4f(to.x, 0.0, to.y, 0.0) * less; a.spin *= 1.0 - 0.15 * u.her.w;
    if (tip > 0.25) { a.place = vec4f(0.0, -99.0, 0.0, -1.5); things[id] = a; return; }
  }
  // Nor between her and the lens before it has her: what the wave carries past the lens comes in again later, and what drifts towards it from the wave is held back in it.
  if (u.lens.w > 0.05 && a.place.y > -50.0) {
    let d = a.place.xyz - u.lens.xyz; let r = length(d); let free = u.lens.w + max(size.x, max(size.y, size.z)) * 0.6;
    if (r < 0.75 * u.lens.w) { a.place = vec4f(0.0, -99.0, 0.0, -1.5); things[id] = a; return; }
    let near = -dot(a.motion.xyz - vec3f(fromPath(0.0, 0.0).z, 0.0, fromPath(0.0, 0.0).w) * u.speed, d / r); let less = max(0.0, near - (r - free) * 9.0) * smoothstep(free + 1.5, free, r);
    a.motion += vec4f(d / r, 0.0) * less;
  }
  let most = length(a.spin.xyz); if (most > 9.0) { a.spin *= 9.0 / most; }
  // It never gets far ahead of the front: the number says she is alive.
  // And what the wave throws before itself in the middle of the road hung beside her head in the look back as a grey box in the air (face-read-3): there it stays in the water.
  let middle = smoothstep(2.4, 1.4, abs(dot(a.place.xz - fromPath(0.0, 0.0).xy, vec2f(-fromPath(0.0, 0.0).w, fromPath(0.0, 0.0).z))));
  let ahead = fromPath(mix(-0.2, 1.3, middle), 0.0);
  let over = dot(a.place.xz - ahead.xy, ahead.zw);
  if (over > 0.0) { let v = dot(a.motion.xz, ahead.zw); let less = max(0.0, v - u.speed * 0.9 + over * 4.0 * middle); a.motion.x -= ahead.z * less; a.motion.z -= ahead.w * less; }
  a.place = vec4f(a.place.xyz + a.motion.xyz * u.dt, a.place.w);
  a.turn = normalize(a.turn + 0.5 * u.dt * times(vec4f(a.spin.xyz, 0.0), a.turn));
  let far3 = fromPath(12.5, 0.0);
  if (a.place.y + u.origin.y < -9.0 || dot(a.place.xz - far3.xy, far3.zw) < 0.0 || over > 4.0 || abs(dot(a.place.xz - ahead.xy, vec2f(-ahead.w, ahead.z))) > 9.0) {
    a.place = vec4f(0.0, -99.0, 0.0, -0.2 - 1.2 * random());
  }
  things[id] = a;
}`,no={nx:64,ny:48,nz:64,h:.3,particles:114688,ppc:5,sweeps:12,drops:131072},ro={low:no,medium:no,high:{nx:80,ny:56,nz:80,h:.25,particles:188416,ppc:4.107,sweeps:14,drops:262144},ultra:{nx:96,ny:72,nz:96,h:.2,particles:393216,ppc:4.125,sweeps:20,drops:589824}},io=-3,ao=1/60,oo=5.5,so=75,co=1,lo=[.85,1.5],uo=150,fo=class{size;kit;watch;pos;vel;dpos;dvel;things;lit;skin;drawA;drawB;drawN;drawV;far;noise;motion;origin=new m;solids=new nr;pocket=null;free=new re;time=0;data=new ArrayBuffer(_i);f=new Float32Array(this.data);i=new Uint32Array(this.data);uniforms;acc;count;moment;drifts;q;qLast;pathBuffer;solidBuffer;solidData=new Float32Array(768);columns;columnKey;columnData;passes=new Map;at={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};probe=new m;spot={distance:0,lateral:0};shift=new m;momentData=new Float32Array(4);step=0;fresh=!0;catching=!1;speedBefore=0;warmed=!1;kept=null;carry=!1;ahead=0;views=[];built=!1;constructor(e,t,n){this.size=t;let r=this.kit=new ir(e);this.watch=new ar(r.device);let{nx:i,ny:a,nz:o,particles:s}=t,c=i*a*o,l=r.shared(`pos`,s,4),u=r.shared(`vel`,s,4);this.pos=l.attribute,this.vel=u.attribute,this.dpos=r.shared(`dpos`,t.drops,4).attribute,this.dvel=r.shared(`dvel`,t.drops,4).attribute,this.things=r.shared(`things`,si*4,4).attribute,this.count=r.buffer(`count`,c*4),this.uniforms=r.device.createBuffer({size:_i,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.acc=r.buffer(`acc`,c*32),this.q=r.buffer(`q`,c*4),this.qLast=r.buffer(`qLast`,c*4),this.pathBuffer=r.buffer(`path`,i*o*16),this.solidBuffer=r.buffer(`solids`,this.solidData.byteLength),this.columns=new Float32Array(i*o*4),this.columnData=new Float32Array(i*o*4),this.columnKey=new Int32Array(i*o*2).fill(0x7fffffff);let d=(e,t=i,n=a,r=o)=>{let s=new oe(t,n,r);return s.format=P,s.type=f,s.name=`flood ${e}`,s.generateMipmaps=!1,s};this.lit=d(`lit`),this.motion=d(`motion`),this.skin=d(`skin`),this.drawA=d(`drawA`),this.drawB=d(`drawB`),this.drawN=d(`drawN`),this.drawV=d(`drawV`),this.far=d(`far`,i/2,a/2,o/2),this.noise=n??d(`noise`,64,64,64),this.noise.wrapS=this.noise.wrapT=this.noise.wrapR=fe,this.moment=r.buffer(`moment`,16);let p=e=>r.device.createTexture({label:`flood ${e}`,size:[i,a,o],dimension:`3d`,format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST});this.drifts=[`one0`,`two0`,`haze0`,`one1`,`two1`,`haze1`].map(p)}async build(){let{kit:e,size:t}=this,n=t.nx*t.ny*t.nz,r=e.backend.get(this.pos).buffer,i=e.backend.get(this.vel).buffer,a=e.buffer(`kind`,n*4),o=e.buffer(`grid`,n*16),s=e.buffer(`rhs`,n*4),c=e.backend.get(this.dpos).buffer,l=e.backend.get(this.dvel).buffer,u=e.device.createTexture({label:`flood before`,size:[t.nx,t.ny,t.nz],dimension:`3d`,format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),d=e.texture(this.motion).createView(),f=e.texture(this.lit).createView(),p=u.createView(),m=e.texture(this.skin).createView(),h=e.device.createTexture({label:`flood cloud`,size:[t.nx,t.ny,t.nz],dimension:`3d`,format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING}),g=h.createView();this.views.push(()=>u.destroy(),()=>h.destroy());let _=e.device.createSampler({magFilter:`linear`,minFilter:`linear`}),v={buffer:this.uniforms,bytes:_i},{acc:y,count:b,q:x,qLast:S,pathBuffer:C,solidBuffer:w}=this,[T,E,D,O,k,A]=this.drifts.map(e=>e.createView()),j=n/8,M=e.buffer(`far0`,j*4),ee=e.buffer(`far1`,j*4),N=e.buffer(`far2`,j*4),P=e.texture(this.far).createView(),te=e.device.createTexture({size:[1,1,1],dimension:`3d`,format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING}).createView(),F=e.buffer(`kinds`,si*16);e.device.queue.writeBuffer(F,0,new Float32Array(oi.flatMap(e=>Array.from({length:e.count},()=>[...e.half,e.heavy]).flat())));let ne=await ir.all([e.pass(`p2g`,ra,v,[r,i,y]),e.pass(`mark`,ia,v,[y,w,a]),e.pass(`force`,oa,v,[y,a,C,o,p]),e.pass(`divergence`,sa,v,[o,a,y,S,s,x]),e.pass(`red`,ca,v,[a,s,x],{colour:0}),e.pass(`black`,ca,v,[a,s,x],{colour:1}),e.pass(`project`,la,v,[o,a,x,d]),e.pass(`g2p`,ua,v,[r,i,y,w,C,p,d,_]),e.pass(`gather`,da,v,[d,_,y,b,m,g,C]),e.pass(`light`,fa,v,[g,_,w,f]),e.pass(`noise`,ma,v,[e.texture(this.noise).createView()]),e.pass(`drift`,ha,v,[d,_,C,T,E,O,k]),e.pass(`haze`,_a,v,[d,_,C,g,m,D,A]),e.pass(`wreck`,to,v,[e.backend.get(this.things).buffer,F,w,d,_]),e.pass(`farX`,ga,v,[g,N,M,te],{axis:0}),e.pass(`farY`,ga,v,[g,M,ee,te],{axis:1}),e.pass(`farZ`,ga,v,[g,ee,N,P],{axis:2}),e.pass(`frame`,eo,v,[this.moment,d,_,m,g,T,E,e.texture(this.drawA).createView(),e.texture(this.drawB).createView(),e.texture(this.drawN).createView(),D,e.texture(this.drawV).createView()]),e.pass(`spray`,pa,v,[r,i,c,l,b,w,d,m,_],{drops:t.drops})]);for(let e of ne)this.passes.set(e.name,e);let re=e.device.createCommandEncoder(),I=re.beginComputePass();this.passes.get(`noise`).run(I,0,16,16,16),I.end(),e.device.queue.submit([re.finish()]),this.built=!0}reset(e){this.carry=e&&!this.fresh&&!this.catching,this.carry||(this.fresh=!0,this.ahead=0),this.solids.forget(),this.columnKey.fill(0x7fffffff)}hips=new m(0,co,0);face=new m;roadAt(e,t){let{at:n}=this,r=e.originOffset,i=new Float32Array(33);for(let a=0;a<11;a++)e.path.frameAt(t+4-a*2,n),i.set([n.position.x-r.x,n.position.z-r.z,n.right.x],a*3);return i}copy(e,t){let{nx:n,ny:r,nz:i}=this.size,a=this.kit.device.createCommandEncoder({label:`flood start`});for(let[n,r]of e.buffers)a.copyBufferToBuffer(t?r:n,0,t?n:r,0,n.size);for(let[o,s]of e.volumes)a.copyTextureToTexture({texture:t?s:o},{texture:t?o:s},[n,r,i]);this.kit.device.queue.submit([a.finish()])}keep(e,t){let{kit:n,size:r}=this,i=[this.pos,this.vel,this.dpos,this.dvel,this.things].map(e=>n.backend.get(e).buffer).concat(this.qLast);this.kept??={step:0,speed:0,front:t,road:this.roadAt(e,t),origin:new m,buffers:i.map((e,t)=>[e,n.buffer(`start ${t}`,e.size)]),volumes:this.drifts.slice(0,3).map(e=>[e,n.device.createTexture({label:`flood start`,size:[r.nx,r.ny,r.nz],dimension:`3d`,format:`rgba16float`,usage:GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST})])},Object.assign(this.kept,{step:this.step,speed:this.speedBefore,front:t,road:this.roadAt(e,t)}),this.kept.origin.copy(this.origin),this.copy(this.kept,!1)}recall(e,t){let{kept:n}=this;return!n||Math.abs(n.front-t)>.001||this.roadAt(e,t).some((e,t)=>Math.abs(e-n.road[t])>.001)?!1:(this.copy(n,!0),this.step=n.step,this.speedBefore=n.speed,this.origin.copy(n.origin),!0)}advance(e,t){if(!this.built)return;this.carry&&(this.carry=!1,this.ahead=this.time-Math.floor(t.time/ao+1e-6)*ao);let n=t.time+this.ahead,r=Math.floor(n/ao+1e-6),i=r-Math.round(this.time/ao),a=!1;if((this.fresh||i>(this.catching?105:30)||i<0)&&(this.catching=!0,(a=t.time===0)&&this.recall(e,t.front)?(this.fresh=a=!1,i=1):(this.fresh=!0,a&&=!this.kept,i=a?uo:so),this.time=(r-i)*ao),!(i<=0)){this.catching?(this.warmed&&!a&&(i=Math.min(i,7)),this.time+i*.016666666666666666>(r-.5)*.016666666666666666&&(this.catching=!1),this.warmed=!0):i>3&&(this.time+=(i-3)*ao,i=3);for(let r=i;r>0;r--){this.time+=ao;let i=this.fresh?t.speed-this.speedBefore:Math.max(-3,Math.min(3,t.speed-this.speedBefore));this.speedBefore+=i,this.one(e,t,t.front-t.speed*(n-this.time),r===1,this.fresh?0:i),a&&r===2&&this.keep(e,t.front)}}}one(e,t,n,r,i){let{size:a,kit:o,f:s,i:c,at:l,origin:u}=this,{nx:d,ny:f,nz:p,h:m}=a,h=e.originOffset;e.path.frameAt(n-oo,l);let g=Math.round((l.position.x-h.x)/m-d/2),_=Math.round((l.position.z-h.z)/m-p/2),v=this.fresh?0:g-Math.round(u.x/m),y=this.fresh?0:_-Math.round(u.z/m);u.set(g*m,io,_*m),this.shift.copy(h),this.solids.update(e.chunks,n,e.atmosphere.sunDirection,h,(t,n)=>en(e,t,n),tr(e.path)),this.columnsAt(e,g,_,n),s.set([u.x,u.y,u.z,m,v,0,y,this.step++,ao,this.time,n,t.speed]),s.set([t.squeezeAt(n-9),this.stonesNear(),+!!this.fresh,a.ppc],12),c.set([d,f,p,a.particles],16);let b=e.atmosphere.sunDirection;s.set([b.x,b.y,b.z,t.gap],20);for(let e=0;e<10;e++){let n=t.surges[e];s.set([n.x,n.width,n.back,ot(n)],24+e*4)}for(let t=0;t<64;t++)e.path.frameAt(n-(-16+t*ea),l),s.set([l.position.x-h.x-u.x,l.position.z-h.z-u.z,l.right.x,l.right.z],64+t*4);s.set([t.channelLead[0],t.channelLead[1],i,Math.max(0,U.idle-t.speed)],320);for(let e=0;e<li.length;e++)s[324+e]=U[li[e]];let{runner:x}=e,S=t.taken<0?0:N.smoothstep(t.taken,-.02,.05)*(1-N.smoothstep(t.taken,he.ride-.03,he.ride+.2)),C=this.hips;S>0&&e.runnerVisual&&(e.runnerVisual.joint(`head`,this.face).sub(e.runnerVisual.joint(`pelvis`,C)),C.sub(e.interpolated.position)),(S<=0||!(C.length()<3))&&C.set(0,co,0),s.set([x.position.x+C.x-h.x-u.x,x.position.y+C.y-h.y-u.y,x.position.z+C.z-h.z-u.z,S],336),s.set([this.face.x,this.face.y,this.face.z,t.down?0:N.smoothstep(t.taken,.12,.32)],344),s.set([this.free.x-h.x-u.x,this.free.y-h.y-u.y,this.free.z-h.z-u.z,this.free.w],348);let w=tn(e.chunks,n-oo);s.set(w?[w.from+z.gate,Math.min(w.to,1e6)-z.gate,z.water,1]:[1e6,-1e6,0,0],340);let{queue:T}=o.device;T.writeBuffer(this.uniforms,0,this.data),T.writeBuffer(this.solidBuffer,0,this.solidData),T.writeBuffer(this.pathBuffer,0,this.columnData);let E=o.device.createCommandEncoder({label:`flood step`}),D=[d/8,f/8,p/4],O=[d/16,f/8,p/4],k=a.particles/64,A=(e,t)=>{let n=this.watch.begin(E,e);for(let[e,[r,i,a]]of t)this.passes.get(e).run(n,0,r,i??1,a??1);n.end()};E.clearBuffer(this.acc),this.fresh&&A(`fill`,[[`g2p`,[k]]]),A(`p2g`,[[`p2g`,[k]]]),A(`force`,[[`mark`,D],[`force`,D],[`divergence`,D]]),A(`pressure`,Array.from({length:a.sweeps*2},(e,t)=>[t&1?`black`:`red`,O])),E.copyBufferToBuffer(this.q,0,this.qLast,0,this.q.size),A(`project`,[[`project`,D]]),A(`g2p`,[[`g2p`,this.fresh?[0]:[k]]]),A(`gather`,[[`gather`,D]]),A(`drift`,[[`drift`,D],[`haze`,D]]);for(let e of[0,1,2])E.copyTextureToTexture({texture:this.drifts[e+3]},{texture:this.drifts[e]},[d,f,p]);E.clearBuffer(this.count),A(`spray`,[[`spray`,[a.drops/64]],[`wreck`,[Math.ceil(si/8)]]]),r&&(A(`light`,[[`light`,D]]),A(`far`,[[`farX`,[d/16,f/8,p/8]],[`farY`,[d/16,f/8,p/8]],[`farZ`,[d/16,f/8,p/8]]])),r&&this.watch.finish(E),T.submit([E.finish()]),r&&this.watch.collect(),this.fresh=!1}lagAt(e){return Math.min(e-this.time,2*ao)}present(e){if(!this.built)return;let{size:{nx:t,ny:n,nz:r},kit:i}=this;this.momentData[0]=this.lagAt(e),i.device.queue.writeBuffer(this.moment,0,this.momentData);let a=i.device.createCommandEncoder({label:`flood frame`}),o=a.beginComputePass({label:`frame`});this.passes.get(`frame`).run(o,0,t/8,n/8,r/4),o.end(),i.device.queue.submit([a.finish()])}stonesNear(){let{origin:e,size:t,solidData:n,solids:r}=this,i=t.nx*t.h,a=t.nz*t.h,o=0;if(this.pocket){let{x:t,y:r,z:i}=this.pocket;n.set([t-this.shift.x-e.x,r-this.shift.y-e.y,i-this.shift.z-e.z,2,lo[0],lo[1],lo[0],0]),o=1}for(let t of r.list){let r=t[0]-e.x,s=t[2]-e.z;if(r+t[4]<-5||r-t[4]>i+5||s+t[6]<-5||s-t[6]>a+5||o===96)continue;let c=o++*8;for(let e=3;e<8;e++)n[c+e]=t[e];n[c]=r,n[c+1]=t[1]-e.y,n[c+2]=s}return o}columnsAt(e,t,n,r){let{size:{nx:i,nz:a,h:o},columns:s,columnKey:c,columnData:l,probe:u,spot:d,at:f}=this,p=e.originOffset;for(let m=0;m<a;m++)for(let h=0;h<i;h++){let g=t+h,_=n+m,v=(g%i+i)%i+i*((_%a+a)%a),y=v*4;(c[v*2]!==g||c[v*2+1]!==_)&&(c[v*2]=g,c[v*2+1]=_,e.path.project(u.set((g+.5)*o+p.x,0,(_+.5)*o+p.z),r,d),e.path.frameAt(d.distance,f),s[y]=d.distance,s[y+1]=d.lateral*tt,s[y+2]=f.tangent.x,s[y+3]=f.tangent.z);let b=(h+i*m)*4;l[b]=s[y],l[b+1]=s[y+1],l[b+2]=s[y+2],l[b+3]=s[y+3]}}dispose(e=!1){for(let e of this.views)e();this.uniforms.destroy(),this.kit.dispose(),this.lit.dispose(),this.motion.dispose();for(let e of[this.skin,this.drawA,this.drawB,this.drawN,this.drawV,this.far])e.dispose();e||this.noise.dispose();for(let e of this.drifts)e.destroy();for(let[,e]of this.kept?.volumes??[])e.destroy()}},{attribute:po,clamp:mo,float:ho,Fn:go,mix:_o,normalize:es,positionPrevious:ts,positionWorld:ns,select:rs,sin:is,smoothstep:as,transformNormalToView:os,uniform:ss,vec2:cs,vec3:ls}=H,us=2.6,ds=9,fs=460,ps=e=>{let t=e/459;return-5+27*t+105*t**5},ms=-.8+.35,hs=2.6,gs=1.12,_s=class{road;mesh;front=ss(0);clock=ss(0);dt=ss(0);fast=ss(8);leads=[ss(0),ss(0)];hall=ss(new na(1e6,-1e6));constructor(e,t,n){this.road=n;let r=new s,i=[],a=[];for(let e of[0,1]){let t=i.length/3;for(let n=0;n<fs;n++)for(let r=0;r<ds;r++)if(i.push(ps(n),r/8,e),n+1<fs&&r+1<ds){let i=t+n*ds+r;e?a.push(i,i+1,i+ds,i+1,i+ds+1,i+ds):a.push(i,i+ds,i+1,i+1,i+ds,i+ds+1)}}r.setAttribute(`position`,new x(new Float32Array(i),3)),r.setIndex(a),this.mesh=new R(r,this.material(e,t)),this.mesh.name=`floodChannels`,this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0}material(e,t){let{front:n,clock:r}=this,i=e.atmosphere.light,a=new I;a.name=`floodChannels`,a.userData.mirror=!0;let o=po(`position`,`vec3`),s=o.z.greaterThan(.5),c=rs(s,this.leads[1],this.leads[0]),l=n.add(o.x).toVar(),u=_o(ho(2.58),ho(3.72),o.y).toVar(),d=or(t),f=e=>_o(r.mul(hs),n.mul(gs),e),p=c.sub(o.x).add(is(u.mul(3.1).add(r.mul(5))).mul(.22)).toVar(),m=as(this.hall.x,this.hall.x.add(1),l).mul(as(this.hall.y,this.hall.y.sub(1),l)).toVar(),h=go(([e,t])=>{let i=c.sub(e.sub(n)),a=as(0,1.6,i),o=as(16,5,i).mul(.45).add(.55),s=ls(e.sub(n.mul(gs)),t,r.mul(.9)),l=d(s.mul(ls(.42,.5,.3))).w.sub(.5).mul(1.15).add(d(s.mul(ls(1.3,1.2,.8)).add(.4)).w.sub(.5).mul(.42)),u=as(4.5,.6,i).mul(.75).add(.25),f=d(ls(e.sub(r.mul(hs)).mul(.5),t.mul(.6),r.mul(.21))).w.sub(.6).mul(.03),p=d(s.mul(ls(3.9,3.7,2.4)).add(.7)).w.sub(.55).mul(.2);return _o(f,a.mul(o).mul(.2).add(l.add(p).mul(u).mul(.34)),a).mul(m.mul(.6).oneMinus())}),g=h(l,u).toVar(),_=h(l.add(.07),u).toVar(),v=h(l,u.add(.07)).toVar(),y=this.road.row(l),b=rs(s,ho(1),ho(-1)),x=y.channel.mul(as(.4,.9,rs(s,y.sides.y,y.sides.x))),S=y.place.add(y.right.mul(u.mul(b))).add(ls(0,g.add(ms).add(m.mul(z.channel+.24-ms)).sub(x.oneMinus().mul(6)),0)).toVar();a.maskNode=x.toVarying(`fcThere`).greaterThan(.98);let C=_o(ho(hs),this.fast,as(0,.6,p)).toVar();a.positionNode=go((e,t)=>(t.needsPreviousData()&&ts.assign(S.sub(y.ahead.mul(C.mul(this.dt)))),S))();let w=cs(_.sub(g).div(.07),v.sub(g).div(.07).mul(b)).toVarying(`fcLean`),T=ls(l,u.mul(b),p).toVarying(`fcWho`),E=g.toVarying(`fcUp`),D=y.ahead.toVarying(`fcAhead`),O=y.right.toVarying(`fcSide`),k=ho(0).toVar(),A=ho(0).toVar();return a.colorNode=go(()=>{let e=as(-.1,.5,T.z).toVar(),t=T.x.sub(f(e)),n=d(ls(t.mul(.3),T.y.mul(.8),r.mul(.5).add(.3).add(E.mul(.4)))).toVar(),a=d(ls(t.mul(.6).add(n.x.mul(.03)),T.y.mul(1.5).add(n.y.mul(.03)),r.mul(.6).add(E.mul(.9)))).toVar(),o=d(ls(t.mul(.66).add(T.y.mul(.6)).sub(n.y.mul(.03)),T.y.mul(1.4).sub(t.mul(.3)).add(n.x.mul(.03)),r.mul(.5).add(.62).add(E.mul(.9)))).toVar(),s=d(ls(t.mul(2.9).add(a.x.mul(.02)),T.y.mul(5).add(a.y.mul(.02)),r.mul(1.5).add(.5).add(E.mul(4)))).toVar(),c=as(3,0,T.z).mul(e),l=sr(a.w,o.w,s.w),u=l.add(c.mul(.8)).sub(as(.5,.72,n.w).mul(c.oneMinus()).mul(1.2));A.assign(_o(as(.7,1,l.sub(as(.35,.5,n.w).mul(1.2))).mul(.6),as(.5,1.15,u).mul(as(-.05,.3,T.y.abs().sub(us).add(s.w.sub(.6).mul(.5))).mul(.7).add(.3)),e)),k.assign(_o(_o(ho(.05),ho(.14),e),ho(.75),A));let p=_o(ls(.045,.047,.031),ls(.068,.064,.04),n.w),m=i?.sunVisibility?i.sunVisibility(ns):ho(1);return _o(_o(p,ls(.075,.063,.038),e),_o(_o(ls(.84,.72,.58),ls(.63,.585,.51),m),_o(ls(.62,.5,.37),ls(.47,.4,.31),m),e),A)})(),a.roughnessNode=k,a.metalnessNode=ho(0),a.iorNode=ho(1.33),a.normalNode=go(()=>{let e=as(-.1,.5,T.z),t=T.x.sub(f(e)),n=d(ls(t.mul(1.7),T.y.mul(2.1),r.mul(.6))),i=d(ls(t.mul(5.2),T.y.mul(5.7),r.mul(1.3).add(.6))),a=w.add(n.xy.mul(_o(ho(.011),ho(.13),e))).add(i.xy.mul(_o(ho(.007),ho(.09),e)));return os(es(ls(0,1,0).sub(D.mul(a.x)).sub(O.mul(a.y))))})(),a}render(e,t,n,r,i){let a=tn(e.chunks,n);this.hall.value.set(a?a.from+z.gate:1e6,a?Math.min(a.to,1e6)-z.gate:-1e6),this.front.value=n,this.clock.value=r%4096,this.dt.value=i,this.fast.value=Math.max(4,t.speed*gs),this.leads[0].value=t.channelLead[0],this.leads[1].value=t.channelLead[1]}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},ec=[.63,.585,.51],tc=[.135,.095,.056],nc=[.056,.04,.023],rc=`
fn floodPaint(
  ray: vec3f, n: vec3f, bright: vec3f, what: vec4f, lit: vec4f, both: f32, air: f32, sun: vec3f, sunLight: vec3f, seen: f32, sky: vec3f, mirrored: vec3f, through: vec3f, tune: vec4f, runs: vec4f
) -> vec3f {
  // In the shade of a tower or a cliff (lit.w: how freely the sun comes to this place) no sunlight goes about inside the water either, and white has to
  // stand against dark by itself: foam takes the cold light of the sky, whole water turns dark and glassy, and the way from one to the other is short.
  // runs.x: how near this is, 1 from 24 m on, 2 from 7 m on. Whole water is what one sees there: dark brown, and right behind her it mirrors like a skin, bright above and dark below.
  let close = max(runs.x - 1.0, 0.0); let fore = min(runs.x, 1.0) - close;
  let cold = 1.0 - smoothstep(0.0, 0.6, lit.w); let dim = cold * fore; let murk = cold * min(runs.x, 1.0); let bounce = lit.z * (1.0 - 0.9 * cold);
  // With the sun behind the eye every slope is lit full in the face and gives glints: brown turns tan and the glints run together into folded satin. There it stays as dark
  // as from the side: the sun and the bright temple behind the eye are thrown back only faintly.
  let front = smoothstep(0.15, 0.8, dot(-ray, sun)) * (1.0 - cold) * min(runs.x, 1.0);
  // Right behind her and in the shade every slope gave back the open sky, evenly pale: grey rock, and she ran out of a cave (A15, road 24, the last half second before the catch).
  // There the water is brown and the sky lies on it in small streaks.
  let shut = cold * close;
  let froth = mix(what.x, smoothstep(0.22, 0.78, what.x), cold); let shade = what.y; let crease = what.z; let thin0 = fract(what.w);
  // Water full of silt lets light through only where it is a few centimetres thick, at the last torn rim: anything more is wax or jelly (ORCH, 25 December, hall against the light).
  let thin = thin0 * thin0 * thin0 * smoothstep(0.35, 0.8, thin0);
  // How much of its gloss it loses here, in eighths: dull in march.ts.
  let dull = floor(what.w) / 8.0; let gloss = tune.w * (1.0 - 0.9 * dull);
  // The way out of the smooth water, and in its length how many bubbles lie below the surface.
  // In whole steps of two above that: how far this is seen from the middle distance, where single ripples are lost and the swell has to carry the gloss.
  let long = length(bright); let steps = floor((long - 0.9) * 0.5); let roll = steps / 32.0; let milk = long - 1.0 - 2.0 * steps; let glass = bright / long;
  let toEye = -ray; let miss = fract(both) * 2.0;
  // Where neither sun nor sky comes in, light still goes to and fro between brown water and wet stone: a hollow is dark brown, never black or blue.
  let glow = sunLight * vec3f(1.0, 0.83, 0.64) * 0.070 * (1.0 - 0.6 * clamp(lit.y, 0.0, 1.0)) * (0.4 + 0.6 * crease) * (1.0 - 0.45 * cold);
  // Whole water: river silt, darker and greener where it is deep, browner where air is stirred in.
  let deep = vec3f(${nc.join()}); let silt = vec3f(${tc.join()});
  let body = (1.0 - 0.3 * roll * (1.0 - crease)) * (1.0 - 0.35 * cold) * (1.0 - 0.55 * close - 0.3 * fore) * (1.0 + 0.2 * dim) * (1.0 + vec3f(3.0, 2.5, 1.9) * shut) * (1.0 - 0.45 * front * (1.0 - 0.7 * close)) * (1.0 - 0.3 * dull) * tune.y * mix(mix(deep, silt, clamp(air * 1.6 + thin * 0.5, 0.0, 1.0) * (1.0 - 0.55 * close)), vec3f(0.27, 0.225, 0.17), milk * 0.8);
  // Light goes into water and comes out beside the place where it went in: its own shade has no hard side as on stone. What stands before it does throw one.
  let own = clamp(lit.x, 0.0, 1.0); let open = min(seen / max(own, 0.02), 1.0); let inside = open * pow(own, 0.4);
  // Light that comes through from the far side: not where a wall keeps the sun off, or a lip in the shade glows like the rim of torn cardboard.
  let farSun = floor(both) / 32.0 * mix(1.0, open, smoothstep(0.02, 0.05, own));
  let wetSun = clamp((dot(glass, sun) + 0.5) / 1.5, 0.0, 1.0) * inside * mix(1.0, shade, 0.35);
  var water = body * (sunLight * (wetSun + bounce * 0.05) + mix(sky, vec3f(dot(sky, vec3f(0.2126, 0.7152, 0.0722))) * vec3f(1.05, 1.0, 0.92), 0.75) * lit.y * crease + glow) / 3.14159;
  // A thin lip gets lighter and clearer: what is behind it comes through.
  // A flood is full of silt: even a lip as thin as a finger hides most of it and takes the blue out of the rest.
  let clear = thin * thin * 0.3 * (1.0 - 0.7 * roll) * tune.z * mix(1.0, mix(0.25, 1.0, open), smoothstep(0.02, 0.05, own));
  water = mix(water, (through * 0.75 + sunLight * max(farSun, seen * 0.5) * 0.045) * vec3f(0.95, 0.78, 0.52), clear);
  // Where the crest is thin the sun comes through it: light brown with a touch of green.
  water += sunLight * max(farSun, seen * 0.35) * thin * vec3f(0.19, 0.165, 0.09) * runs.z * mix(1.0, 1.3, roll);
  // It mirrors sky and temple, and the sun in small hard glints.
  let cosine = clamp(dot(glass, toEye), 0.0, 1.0);
  let fresnel = 0.035 + 0.085 * close + 0.5 * pow(1.0 - cosine, 4.2 - 1.4 * close); // small waves turn some of the face to a slant everywhere, and keep it from ever becoming a perfect mirror
  // Ripples too small to see mix the blue of the sky with cloud and stone: over brown water a pure blue would read as violet.
  let grey = mix(mirrored, vec3f(dot(mirrored, vec3f(0.2126, 0.7152, 0.0722))) * vec3f(1.05, 1.0, 0.91), 0.9) * mix(vec3f(1.0), vec3f(0.92, 0.80, 0.63), murk);
  // A stretched wet back has the sky on its upper side and the dark of the valley on its lower one: that change is what says "wet".
  // In the shade there is no sun to say so: a whole wall that mirrors evenly is blue rock, one that gives back brown light is clay. Dark, with hard bright backs, it is water.
  let bar = 0.5 + 0.5 * sin(dot(reflect(ray, normalize(mix(glass, n, 0.75))), vec3f(8.0, 5.0, 6.0))); let up = smoothstep(-0.25, 0.75, reflect(ray, glass).y); let upward = mix(up, up * up * up * 1.3 - 0.12, dim);
  water = water * (1.0 - fresnel) + grey * fresnel * (1.0 - 0.5 * front) * tune.w * (1.0 - 0.4 * dull) * (1.0 + 0.6 * cold) * mix(0.35, 1.0, lit.y) * mix(1.0, mix(mix(0.25 + 0.35 * close, 1.7, upward), 0.05 + 2.2 * up * up * pow(bar, 6.0), shut), max(roll, close));
  let h = normalize(sun + toEye);
  // Ripples smaller than a pixel spread each glint a little: a soft sheen with hard sparks in it.
  let far = 1.0 - clamp(dot(glass, h), 0.0, 1.0); let bend = 0.02 + 0.98 * pow(1.0 - dot(sun, h), 5.0);
  let sheen = 1.0 / (0.05 * 3.14159) * exp(-2.0 * far / 0.05) * 0.25; let spark = 1.0 / (0.004 * 3.14159) * exp(-miss * miss / 0.004) * 0.25;
  let streaks = 1.0 / (0.01 * 3.14159) * exp(-2.0 * far / 0.01) * (1.3 * roll + 0.5 * close);
  water += sunLight * seen * (sheen * 0.7 * (1.0 - 0.5 * roll) + streaks + spark * 3.0) * (1.0 - (0.9 - 0.2 * close) * front) * bend * gloss * clamp(dot(glass, sun) * 4.0, 0.0, 1.0);
  // Foam: bubbles throw the light about inside, so it is soft in itself, white in the sun and blue-grey in the shade.
  // It has beaten silt into itself: dirty, darker than pale stone in the same sun, never the white of soap or snow.
  let white = vec3f(${ec.join()}) * tune.x;
  // In the shade it is lit by the water and stone round it as much as by the blue sky: grey with a touch of blue.
  // Where it is beaten to white water, along the foot and against stone, it stays pale in the shade too: that rim is what tells a wave from a rock (R-A15-42).
  let beaten = murk * smoothstep(0.42, 0.75, air); let brown = murk - 0.7 * beaten;
  let dome = mix(sky, vec3f(dot(sky, vec3f(0.2126, 0.7152, 0.0722))) * vec3f(1.05, 1.0, 0.92), 0.75 - 0.4 * cold + 0.55 * murk) * mix(vec3f(1.0), vec3f(1.0, 0.9, 0.74), brown) * (1.0 + 0.5 * cold - 0.35 * brown + 0.35 * beaten);
  let soft = normalize(mix(glass, n, 0.8));
  // One lump throws its shade on the next: that is what gives the white its weight.
  let direct = clamp((dot(soft, sun) + 0.45) / 1.45, 0.0, 1.0) * open * pow(own, 0.65) * mix(1.0, shade, 0.7);
  let foam = white * (sunLight * (direct * mix(0.12, 0.95, min(crease, 1.15)) + bounce * 0.12 * crease) + (dome * mix(lit.y, 1.0, 0.25 * cold + 0.4 * beaten) * mix(crease, 1.0, 0.1 + 0.15 * cold) + glow) * (1.0 - 0.5 * roll * (1.0 - clamp(direct * 2.0, 0.0, 1.0)))) / 3.14159
    + sunLight * white * thin * max(farSun, seen * 0.6) * 0.12 * mix(1.0, 2.5, roll)
    // Its bubbles are wet too: single points of it throw the sun at the eye.
    + sunLight * seen * roll * 0.12 * exp(-2.0 * (1.0 - clamp(dot(n, h), 0.0, 1.0)) / 0.03);
  return mix(water, foam, froth);
}`,{attribute:ic,cameraPosition:ac,clamp:oc,cross:sc,exp:cc,float:lc,Fn:uc,max:dc,min:fc,mix:pc,normalize:mc,positionPrevious:hc,positionWorld:gc,reflect:_c,select:el,smoothstep:W,transformNormalToView:tl,uniform:nl,vec2:rl,vec3:G,vec4:il,wgslFn:al}=H,ol=120,sl=110,cl=[[0,-1.5],[.15,-.95],[.4,-.1],[.7,.3],[.85,.75],[1,1.6],[1.2,2.4]],ll=[.08,.19],ul=[[`head`,.32],[`chest`,.4],[`pelvis`,.3]],dl=e=>e*e*(3-2*e)*.45+e*.55,fl={climb:.1,from:.12,to:.6},pl={climb:.8,from:.3,to:1};function ml(e,t,n={distance:0,lateral:0}){return!e.chase.lost||e.runner.hit?.form!==`stopped`?!1:(e.path.project(e.camera.position,e.runner.distance,n),n.distance>t+.2)}var hl=class{mesh;foot=nl(new m);way=nl(new m(0,0,1));far=nl(3.4);near=nl(0);level=nl(0);wall=nl(0);climb=nl(fl.climb);back=nl(0);roof=nl(1);since=nl(0);clock=nl(0);rise=nl(0);on=!1;edge={on:!1,line:0,foot:this.foot.value,way:this.way.value,height:0,behind:1,half:4};before=0;pace=0;parts=ul.map(()=>({y:0,z:0}));part=new m;hips=new m;at={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};constructor(e,t,n=!0){let r=new s,i=new Float32Array(39600),a=[];for(let e=0;e<ol;e++)for(let t=0;t<sl;t++){let n=(e*sl+t)*3,r=t/109*2-1;if(i[n]=r*(.55+.45*Math.abs(r)),i[n+1]=e/119,e+1<ol&&t+1<sl){let n=e*sl+t,r=n+1,i=n+sl;a.push(n,r,i,r,i+1,i)}}r.setAttribute(`position`,new x(i,3)),r.setIndex(a),this.mesh=new R(r,this.material(e,t,n)),this.mesh.name=`floodClosing`,r.setDrawRange(0,3),this.mesh.frustumCulled=!1,this.mesh.castShadow=!1,this.mesh.receiveShadow=!0}material(e,t,n){let{foot:r,way:i,far:a,near:o,level:s,wall:c,climb:l,back:u,roof:d,since:f,clock:p,rise:m}=this,h=or(t,.1),g=e=>e.w.sub(.6),_=e.atmosphere.light,v=n?new j({fog:!1}):new ue({metalness:0});v.name=`floodClosing`,v.side=2;let y=uc(([e,t,n])=>{let r=t.mul(a.add(3.4)).sub(a).sub(.9).toVar(),i=e.mul(pc(lc(4),lc(9),t)).toVar(),m=f.sub(r.add(a).add(.9).div(34)).toVar(),_=W(0,.1,m.sub(i.abs().mul(.008))).toVar(),v=oc(r.add(a).div(a),0,1),y=v.mul(v).mul(v.mul(-2).add(3)).mul(.45).add(v.mul(.55)),b=W(.7,3,i.abs()).mul(.25).mul(v.mul(.5).add(.5)).toVar(),x=pc(o,s,y).add(c.mul(W(.1,.8,r.sub(u).add(i.abs().mul(.12))))).add(b.mul(_)).toVar(),S=W(.01,l,m).mul(cc(dc(m.sub(.1),0).mul(-6))).mul(W(.5,2.5,i.abs()).mul(-.35).add(1)).mul(1.1).add(W(.05,.2,m).mul(.3)).toVar();x.addAssign(W(.05,.9,r.sub(u)).mul(S));let C=G(i,x.mul(.6).sub(p.mul(2.6)),r.sub(p.mul(5))),w=(e,t,n)=>g(h(C.mul(e).add(t))).add(g(h(C.mul(e).add(t+n)))).add(g(h(C.mul(e).add(t-n)))).div(3),T=w(G(.28,.13,.15),0,.075).toVar(),E=w(G(.85,.3,.32),.31,.085).toVar(),D=g(h(C.mul(G(2.1,.75,.8)).add(.17))).toVar(),O=W(.2,1.6,rl(i,r.mul(.7)).length()).mul(.6).add(.4).toVar(),k=T.mul(.4).sub(E.mul(.36)).sub(D.mul(.2)).mul(O).mul(W(0,.3,m).mul(.65).add(.35)).toVar();return x.addAssign(k.mul(W(0,.5,x.add(.4)))),x.assign(fc(x,d.add(W(.5,2.2,r.add(a)).mul(4)))),x.assign(pc(x,lc(-.5),W(.93,.99,t).mul(W(.8,.9,f)))),x.assign(pc(lc(-.5),x,_)),il(i,x,r.add(E.mul(.15)),pc(k,pc(lc(-.5),s.add(c).add(b).add(S).add(k),_).sub(x),n))}),b=G(i.z.negate(),0,i.x),x=ic(`position`,`vec3`),S=y(x.x,x.y,0).toVar(),C=y(x.x.add(.012),x.y,1).toVar(),w=y(x.x,x.y.add(.012),0).toVar(),T=pc(G(0,-900,0),(e=>r.add(b.mul(e.x)).add(i.mul(e.z)).add(G(0,e.y,0)))(S.xyz),W(0,1e-4,f)).toVar();v.positionNode=uc((e,t)=>(t.needsPreviousData()&&hc.assign(T.sub(pc(i.mul(.08),G(0,.07,0),W(.1,.8,S.z))).sub(G(0,m,0))),T))();let E=mc(sc(w.xyz.sub(S.xyz),C.xyz.sub(S.xyz))).toVar(),D=mc(b.mul(E.x).add(i.mul(E.z)).add(G(0,E.y,0))).toVarying(`closeNormal`),O=G(S.x,S.y.sub(S.w).mul(.7).sub(p.mul(3)),S.z.sub(p.mul(5))).toVarying(`closeSpot`),k=S.w.toVarying(`closeStand`),A=S.xyz.toVarying(`closeHere`),M=C.w.toVarying(`closeUnder`),ee=gc.sub(ac).length().toVar(),N=h(O.mul(.33)).toVar(),P=h(O.mul(G(.9,.6,.5))).toVar(),te=P.xyz.mul(.112).add(N.xyz.mul(.128)).toVar(),F=(e,t,n)=>h(O.mul(e).add(te.mul(n)).add(t)).toVar(),ne=F(G(2.9,1.74,1.45),.07,.8),re=F(G(8.5,5.1,4.25),.29,1.6),I=F(G(22,13.2,11),.61,2.4),ie=h(O.mul(G(37,17,13)).add(.13)).toVar(),ae=W(7,3,ee).toVar(),L=g(ne).negate().toVar(),oe=g(re).negate().toVar(),se=g(I).negate().toVar(),ce=g(ie).mul(ae).negate().toVar(),R=W(.15,.9,A.z.sub(u)).toVar(),le=W(.9,0,M).mul(R).toVar(),de=W(.42,.04,M).mul(R).toVar(),fe=W(-.5,-1.1,A.z),pe=cc(rl(A.x,A.z.mul(.8)).length().sub(.34).abs().mul(-5.5)).mul(W(.6,.25,A.z)).toVar(),me=W(.32,.12,f.sub(A.z.add(a).div(34))).mul(.15),he=g(N).mul(.8).add(g(P).mul(.6)).add(oc(k,-.4,.6).mul(.3)).add(pe.mul(.5)).add(me).add(le.mul(.3)).add(de.mul(.3)).sub(fe.mul(.12)).sub(n?.2:.27).toVar(),ge=he.add(L.mul(.62)).add(oe.mul(.6)).add(se.mul(.28)).add(ce.mul(.1)).toVar(),_e=W(-.28,.2,se.mul(.9).add(ce.mul(.5)).add(oe.mul(.3))).toVar(),et=dc(W(.1,.95,L.add(se.mul(.2)).abs().mul(-9).add(1)),W(.2,.95,oe.add(L.mul(.3)).abs().mul(-7).add(1)).mul(.85)),tt=oc(dc(W(-.02,.45,ge),et.mul(W(-.25,.2,he.add(L.mul(.4)))).mul(.5)).mul(_e.mul(.6).add(.4)),0,.9).toVar(),nt=oc(se.mul(1.1).add(ce.mul(.9)).add(oe.mul(.9)).add(1),.45,1.3),rt=oc(k.mul(.4).add(g(P).mul(.5)).add(L.mul(.9)).add(oe.mul(.7)).add(se.mul(.25)).add(.66),.18,1.15).mul(pc(lc(1),nt,tt)).toVar(),it=mc(D.add(P.xyz.mul(.06).add(ne.xyz.mul(.2)).add(re.xyz.mul(.18)).add(I.xyz.mul(.09)).add(ie.xyz.mul(ae).mul(.04)))).toVar(),at=mc(D.add(P.xyz.mul(.05).add(ne.xyz.mul(.17)).add(re.xyz.mul(.17)).add(I.xyz.mul(.05)))).toVar(),ot=W(-.5,.35,ge).mul(.45).toVar(),st=oc(tt.mul(.5).add(ot.mul(.4)).add(.25),0,1).toVar();if(n){let e=mc(gc.sub(ac)).toVar(),t=_?.sunDirection??G(.86,.375,-.347),n=_?.sunColor??G(7.8,5.7,4.1),r=G(.72,.88,1.12),i=b.mul(L).add(G(0,oe,0)).mul(.5),a=(_?.sunVisibility?[[-.45,-.2],[.2,-.45],[.45,.2],[-.2,.45]].map(([e,t])=>_.sunVisibility(gc.add(D.mul(.05)).add(b.mul(e)).add(G(0,t,0)).add(i))).reduce((e,t)=>e.add(t)).mul(.25):lc(1)).mul(.45).add(.55).toVar(),o=_?.irradiance?_.irradiance(gc,it):r.mul(it.y.mul(.38).add(.62)),s=_c(e,at).toVar(),c=(_?.radiance?_.radiance(gc,s,lc(.2)):r.div(Math.PI)).toVar(),l=(_?.sky?pc(c,dc(c,_.sky(mc(G(s.x,dc(s.y,.06),s.z)))),W(-.05,.45,s.y).mul(.85)):c).mul(.38),u=_?.radiance?_.radiance(gc,e,lc(.3)):r.div(Math.PI),d=mc(at.add(re.xyz.mul(.12)).add(I.xyz.mul(.03))).sub(mc(t.sub(e))).length().mul(.5),f=il(tt,oc(L.mul(1.2).add(oe.mul(1.1)).add(.8),.15,1),rt,oc(M.div(-.3).add(1),0,.99).mul(R)),p=il(oc(rt.mul(.6).add(.4),0,1),oc(rt,0,1).mul(.6).add(.35),.5,a),m=oc(le.add(.2),0,1).mul(a).mul(32).floor().add(oc(d,0,.99));v.colorNode=al(rc)(e,it,at.mul(ot.add(29)),f,p,m,st,t,n,a.mul(oc(D.dot(t).mul(3).add(.5),0,1)),o,l,u,il(.95,U.silt*1.6,U.glow,U.gloss),il(1,U.streak,U.runs,U.crest))}else{let e=v,t=(_?.sunVisibility?_.sunVisibility(gc.add(G(0,.3,0))):lc(1)).toVar(),n=_?.irradiance?_.irradiance(gc,G(0,1,0)):G(.72,.88,1.12),r=pc(G(.044,.03,.016),G(.121,.084,.047),oc(ot.mul(1.2),0,1)).toVar();e.colorNode=pc(r,G(.55,.475,.37).mul(rt.mul(.5).add(.45)),tt),e.normalNode=tl(it),e.roughnessNode=pc(lc(.55),lc(.9),tt),e.aoNode=pc(lc(.22),lc(.9),tt),e.receivedShadowPositionNode=gc.add(G(L,oe,L).mul(2)),e.receivedShadowNode=(e=>e.mul(.4).add(.6)),e.emissiveNode=n.mul(r).mul(tt.oneMinus()).mul(pc(lc(1.35),lc(.75),t))}let ct=W(.82,.95,f).oneMinus(),lt=g(F(G(3.1,2.4,3.1),.17,1)).add(g(F(G(9,7.5,9),.43,2))).mul(1.2).add(el(R.greaterThan(.3),.52,9));return v.maskNode=gc.sub(ac).length().greaterThan(L.add(oe).mul(.5).add(.55).mul(ct)).and(W(.45,0,M).mul(R).mul(ct).lessThan(dc(lt,.02))),v}missing(e){let{runner:t,camera:n}=e,{at:r}=this;e.path.frameAt(t.distance,r);let i=t.position.x-n.position.x,a=t.position.z-n.position.z;return(i*r.tangent.x+a*r.tangent.z)/Math.max(Math.hypot(i,a),.001)>-.5}shown=!1;clear(e){return this.on&&!this.shown?(this.far.value+.35+this.back.value)*N.smoothstep(e,.03,.12):0}dry(){this.on=this.edge.on=this.shown=!1,this.since.value=0,this.mesh.geometry.setDrawRange(0,3)}render(e,t,n,r=!0,i=he.lens){let{runner:a}=e,o=t.taken<0?-1:t.taken*he.lens/i;if(o<0&&(this.pace=a.speed),o<0||!r)return this.dry();e.path.frameAt(a.distance,this.at);let s=this.at.position.y;if(a.position.y<s-1.2||(!this.on&&o<.1&&(this.on=this.missing(e),this.shown=this.on&&ml(e,t.front),this.before=0),!this.on))return this.dry();this.mesh.geometry.setDrawRange(0,1/0),e.runnerVisual?e.runnerVisual.joint(`pelvis`,this.hips):this.hips.copy(a.position).setY(a.position.y+.9),this.hips.distanceTo(a.position)<3||this.hips.copy(a.position).setY(a.position.y+.9);let c=e.camera.position,l=Math.max(-.4,this.hips.y-s+function(e){let t=1;for(;t<cl.length-1&&e>cl[t][0];)t++;let[n,r]=cl[t-1],[i,a]=cl[t];return N.lerp(r,a,N.clamp((e-n)/(i-n),0,1))}(o)),u=this.way.value;u.set(this.hips.x-c.x,0,this.hips.z-c.z);let d=Math.max(1.6,u.length());u.divideScalar(Math.hypot(u.x,u.z)||1),this.foot.value.set(this.hips.x,s,this.hips.z);let f=c.y-s-1+.4*N.smoothstep(o,.4,.95)+.9*N.smoothstep(o,.92,1.15),p=0;if(this.pace>3&&e.runnerVisual){for(let t=0;t<ul.length;t++){let n=e.runnerVisual.joint(ul[t][0],this.part),r=this.parts[t];r.y=n.y-s+ul[t][1],r.z=(n.x-this.hips.x)*u.x+(n.z-this.hips.z)*u.z,p=Math.max(p,r.z+.2)}l=Math.max(l,N.lerp(-.4,function(e,t,n){let r=-.4;for(let{y:i,z:a}of e)r=Math.max(r,i<=t?i:t+(i-t)/Math.max(dl(N.clamp((a+n)/n,0,1)),.4));return r}(this.parts,f,d),N.smoothstep(t.taken,ll[0],ll[1])),this.before||-.4)}this.far.value=d,this.level.value=this.edge.line=l,this.back.value=Math.min(p,1),this.near.value=Math.min(l,f),this.roof.value=c.y-s-.5+9*N.smoothstep(o,.88,1);let{climb:m,from:h,to:g}=this.pace>3?fl:pl;this.climb.value=m,this.wall.value=.35+1.5*N.smoothstep(o,h,g);let{edge:_}=this,v=o-((_.behind=1+this.back.value)+d+.9)/34;_.height=l+this.wall.value+.1+.95*N.smoothstep(v,.01,m)*Math.exp(-6*Math.max(v-.1,0))+.3*N.smoothstep(v,.05,.2),_.on=v>.01,this.rise.value=this.before?N.clamp(l-this.before,-.2,.2):0,this.before=l,this.since.value=Math.max(o,.001),this.clock.value=n%512}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},{cameraWorldMatrix:gl,clamp:_l,cos:eu,exp:tu,float:nu,Fn:ru,max:iu,min:au,mix:ou,normalize:su,positionGeometry:cu,pow:lu,screenSize:uu,screenUV:du,select:fu,sin:pu,smoothstep:K,sqrt:mu,texture3D:hu,uniform:gu,vec2:_u,vec3:q,vec4:ed}=H,td=he.lens;function nd(e,t,n,r,i=.3){let{smoothstep:a}=N,o=n?a(t,1.2,3.8):0;if(r!==void 0)return Math.max(o,a(e,r-i,r+.04),a(e,r-.06,r+.12));let s=a(e,td-.18,td+.04)*a(t,-4,-1.5);return Math.max(o,s,a(e,he.under-.2,he.under-.02))}var rd=class{mesh;amount=gu(0);clock=gu(0);since=gu(0);cream=gu(1);dusk=gu(0);began=-1;run=new m(0,0,1);way=gu(new m(0,0,1));drift=gu(new m);last=0;probe=new m;spot={distance:0,lateral:0};at={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};value=0;constructor(e,t){let n=new s;n.setAttribute(`position`,new x(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,2,1,3]),this.mesh=new R(n,this.material(e,t)),this.mesh.name=`floodDrown`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=55}material(e,t){let{amount:n,clock:r,drift:i}=this,a=e.atmosphere.light,o=new j({transparent:!0,depthWrite:!1,depthTest:!1,fog:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100});o.name=`floodDrown`,o.vertexNode=ed(cu.xy.add(fu(n.greaterThan(.001),nu(0),nu(9))),.5,1);let s=a?.sunColor??q(7.8,5.7,4.1),c=a?.sunDirection??q(.86,.375,-.347),l=q(.72,.88,1.12),{since:u}=this,d=(e,t)=>e.sub(this.way.mul(e.dot(this.way)).mul(t.oneMinus())),f=ru(()=>{let e=du.sub(.5).mul(_u(uu.x.div(uu.y),-1)).toVar(),o=K(0,.8,u).mul(.62),f=pu(u.mul(1.9)).mul(K(0,.6,u)).mul(.3).toVar(),p=e.x.mul(eu(f)).sub(e.y.mul(pu(f))),m=e.x.mul(pu(f)).add(e.y.mul(eu(f))),h=su(q(p,m.mul(eu(o)).add(pu(o).mul(1.5)),m.mul(pu(o)).sub(eu(o).mul(1.5)))),g=gl.mul(ed(h,0)).xyz.toVar(),_=g.y,v=K(.04,.42,u).toVar(),y=K(0,1.3,u).mul(1.9).add(K(.8,4.5,u).mul(1.3)).add(.45).toVar(),b=e=>hu(t,e,0),x=q(0).toVar(),S=nu(1).toVar(),C=e.y.negate().mul(.9).add(e.x.abs().mul(.55)).add(.3),w=n.mul(3.2).sub(1.15).add(C.mul(n.oneMinus()).mul(1.3)).toVar(),T=K(.25,1.2,u).mul(.64).add(.13),E=v.mul(K(.4,1.6,u).mul(.5).add(1.5).sub(_l(_,0,1).mul(.22))).toVar(),D=tu(v.mul(y).mul(-.55)).toVar(),O=g.dot(this.way).toVar(),k=mu(iu(O.mul(O).oneMinus(),.05)).toVar(),A=g.div(k).toVar(),j=K(.25,.8,k).toVar(),M=K(-.02,.12,u).toVar();for(let[e,t,n]of[[.35,1.9,1],[.8,1.25,.85],[1.7,.8,.7],[3.4,.5,.6]]){let r=d(A.mul(e).sub(i.mul(n)),T).sub(q(0,u.mul(.9),0)).toVar().mul(t).toVar(),a=b(r).add(b(r.add(q(.11,.05,-.08)))).add(b(r.add(q(-.06,.12,.09)))).div(3).toVar(),o=r.zxy.mul(2.3).add(a.xyz.mul(.02)).toVar(),c=a.w.mul(M.mul(.24).add(.62)).add(b(o).w.add(b(o.add(q(.1,-.09,.06))).w).mul(M.mul(-.12).add(.19))).sub(.1).toVar(),f=ou(c,ou(nu(.62),b(r.mul(.42).add(.37)).w.sub(.1),j),M),p=K(M.mul(-.16).add(.46),M.mul(.16).add(.74),f.add(w.sub(.45).mul(.62)).sub(E)).mul(K(-.05,.3,w)).toVar(),m=_l(_.mul(.35).add(.72).add(a.y.mul(.035)),.15,1.25).mul(D),h=e<1?K(.86,.99,b(r.mul(4.1)).w).mul(K(.5,.7,c)).mul(.45).mul(j):nu(0),g=_l(ou(nu(.3),ou(K(.54,.8,c).mul(.62),K(.45,.9,c).mul(.4).add(.16),M),j).add(h),0,1).toVar(),y=ou(q(.058,.045,.027),q(.74,.7,.62),g.mul(this.cream)).mul(s.add(l).mul(.8)).mul(m).mul(ou(q(.24,.215,.175),q(.8,.78,.6),v)).div(Math.PI),C=p.mul(ou(nu(.6),nu(.98),g)).toVar();x.addAssign(y.mul(C).mul(S)),S.mulAssign(C.oneMinus())}let ee=K(this.dusk.mul(-.2).add(.55),this.dusk.mul(-.25).add(1),n).toVar(),N=i.xz.mul(.35).toVar(),P=y.div(iu(_,.03)).toVar(),te=g.xz.mul(P).add(N).toVar(),F=b(q(te.mul(.11),r.mul(.13))).toVar(),ne=b(q(te.yx.mul(.33).add(_u(.3,0)),r.mul(.24).add(.4))).toVar(),re=b(q(te.mul(.95).add(_u(0,.6)),r.mul(.4))),I=K(0,.5,u).toVar(),ie=F.xz.mul(.15).add(ne.zx.mul(.1).mul(I.mul(-.6).add(1))).add(re.xz.mul(.05).mul(I.mul(-.85).add(1))).mul(I.mul(-.55).add(1)).toVar(),ae=su(q(ie.x.negate(),1,ie.y.negate())).toVar(),L=_l(g.dot(ae),0,1).toVar(),oe=L.mul(L).oneMinus().mul(1.77).toVar(),se=ou(ou(K(.55,1.15,oe).oneMinus().mul(K(.03,.2,_)),K(.03,.5,_).mul(.22),tu(P.mul(-.16)).oneMinus()),lu(K(.05,1.05,_),1.5).mul(F.w.sub(.6).mul(.5).add(ne.w.sub(.6).mul(.3)).add(.42)),I.mul(.9)),ce=c.xz.div(1.33).toVar(),R=q(ce.x,mu(iu(ce.dot(ce).oneMinus(),.1)),ce.y),le=g.mul(1.33).sub(ae.mul(L.mul(1.33).sub(mu(iu(oe.oneMinus(),0))))).toVar(),ue=ou(lu(_l(le.dot(c),0,1),24),lu(_l(g.dot(R),0,1),7).mul(.22),I),de=ou(l.mul(ou(_l(le.y,0,1),nu(.7),I).mul(.5).add(.3)).add(s.mul(ue.mul(2.2).add(.1))),q(.5,.47,.36),K(.5,.8,F.w.mul(.55).add(ne.w.mul(.45))).mul(I.mul(-.7).add(1)).mul(.75)).mul(se).mul(tu(q(.35,.39,.62).mul(au(P,40)).negate())).mul(I.mul(-.42).add(1)).toVar();de.addAssign(q(.064,.052,.03).mul(lu(_l(_.mul(.5).add(.55),.1,1),2.2)).mul(tu(y.mul(-.42))).mul(2.6));let fe=ce.div(mu(iu(ce.dot(ce).oneMinus(),.1))).toVar();for(let[e,t]of[[.7,.51],[1.6,.46],[2.9,.37],[4.6,.27]]){let n=y.sub(_.mul(e)).toVar(),i=b(q(g.xz.mul(e).add(fe.mul(n)).add(N).mul(.19),r.mul(.17).add(.2))).w;de.addAssign(q(.33,.27,.165).mul(K(.58,1.02,i)).mul(t).mul(K(0,.7,n)).mul(tu(iu(n,0).add(e).mul(-.42))))}let pe=K(.3,1.6,u).mul(.5).add(.35);for(let[e,t,n]of[[.6,23,.5],[1.3,17,.4]]){let a=d(g.mul(e).sub(i.mul(n)),pe).sub(q(0,r.mul(.7),0)).toVar(),o=b(a.mul(t)).w,s=b(a.mul(t*.13).add(.3)).w;de.addAssign(q(.46,.39,.27).mul(K(.86,.93,o).sub(K(.93,.99,o).mul(.8))).mul(K(.82,.95,s)).mul(.75).mul(K(.6,3,u).mul(-.6).add(1)).mul(_l(_.add(.25),.05,1)).mul(tu(y.mul(-.4))).mul(1.6))}return x.addAssign(de.mul(ou(q(1),q(.3,.2,.12),this.dusk)).mul(S).mul(ee)),x.mulAssign(_l(a?.opened??nu(1.1),0,3).mul(ee).negate().exp2()),ed(x,iu(S.oneMinus(),ee))})().toVar();return o.colorNode=ed(f.rgb,1),o.opacityNode=f.a,o}render(e,t,n,r){let i=_e(e);this.cream.value=i?i.cream??.25:1,this.dusk.value=+!!i;let{probe:a,spot:o}=this,s=e.camera.position,c=0;if(e.chase.phase===`caught`||e.chase.lost){let{distance:r}=e.runner;e.path.project(a.set(s.x,0,s.z),r,o),e.path.frameAt(r,this.at),c=nd(t.taken,n-o.distance,e.runner.position.y<this.at.position.y-1.5,i?.lens,i?.pool?.18:.3),this.began>=0&&(c=Math.max(c,this.value))}c<.5?this.began=-1:this.began<0&&(this.began=r),this.since.value=this.began<0?0:r-this.began,this.value=c,this.amount.value=c,this.clock.value=r%4096,c<=0?(t.velocityAt(s.x,s.z,this.run),this.run.multiplyScalar(.8),this.way.value.copy(this.run).normalize(),this.drift.value.set(0,0,0)):this.drift.value.addScaledVector(this.run,N.clamp(r-this.last,0,.1)),this.last=r}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},{cameraProjectionMatrix:id,cameraViewMatrix:ad,dFdx:od,dFdy:sd,exp:cd,mix:ld,positionWorld:ud,screenSize:dd,select:fd,uniform:pd,vec4:md}=H,hd=.5,gd=.045,_d=-41,ef=class{was=pd(new L);render(e){this.was.value.multiplyMatrices(e.camera.projectionMatrix,e.camera.matrixWorldInverse)}slip(...e){let t=md(ud,1),n=id.mul(ad).mul(t).toVar(),r=this.was.mul(t).toVar(),i=n.xy.div(n.w).sub(r.xy.div(r.w.max(.01))).toVar(),a=i.mul(dd).mul(.5*hd).mul(fd(r.w.greaterThan(.01).and(i.length().lessThan(1)),1,0)).toVar(),o=a.length().max(1e-4).toVar();return a.mulAssign(o.min(dd.y.mul(gd)).div(o)),{by:e.map(e=>od(e).mul(a.x).add(sd(e).mul(a.y)).toVar()),far:a.length().div(dd.y).toVar()}}},tf=e=>cd(e.dot(e).mul(_d)),nf=(e,t,n)=>ld(md(0,0,0,n),e,tf(t)),{attribute:rf,cameraPosition:af,clamp:of,exp:sf,float:J,floor:cf,Fn:lf,max:uf,mix:df,normalize:ff,positionWorld:pf,select:mf,smoothstep:hf,uniform:gf,vec2:_f,vec3:ep,vec4:tp}=H,np=120,rp=26,ip=3,ap=.5,op=3,sp=9.81,cp=class{road;mesh;front=gf(0);first=gf(0);speed=gf(0);clock=gf(0);shutter=new ef;steps=gf(new m(1e6,1e6,0));constructor(e,t,n){this.road=n;let r=new s,i=[],a=[];for(let e=0;e<ip;e++)for(let t of[0,1]){let n=i.length/3;for(let r=0;r<np;r++)for(let o=0;o<rp;o++)if(i.push(r*ap,.12+2.88*(o/25)**1.35,e*2+t),r+1<np&&o+1<rp){let e=n+r*rp+o;a.push(e,e+1,e+rp,e+1,e+rp+1,e+rp)}}r.setAttribute(`position`,new x(new Float32Array(i),3)),r.setIndex(a),this.mesh=new R(r,this.material(e,t)),this.mesh.name=`floodFalls`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}material(e,t){let n=e.atmosphere.light,r=new j({transparent:!0,depthWrite:!1,side:2,fog:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100});r.name=`floodFalls`;let i=rf(`position`,`vec3`),a=i.y,o=cf(i.z.div(2)),s=i.z.mod(2).greaterThan(.5),c=this.clock.sub(a),l=this.first.sub(i.x),u=this.front.sub(this.speed.mul(a)).sub(l),d=(e=>H.sin(e.mul(.6).add(o.mul(2.1))).mul(.5).add(H.sin(e.mul(1.3).add(o.mul(5.1))).mul(.25)))(l.add(c.mul(2.3))),f=H.sin(l.mul(.83).add(c.mul(1.9)).add(o.mul(2.6))).mul(.5).add(H.sin(l.mul(1.9).sub(c.mul(2.7)).add(o.mul(4.1))).mul(.5)).toVar(),p=o.mul(.75).add(1.1).add(d.mul(.4)).add(f.mul(.45)),m=o.mul(.3).add(d.mul(.3)),h=this.road.row(l.add(this.speed.mul(.55).mul(a))),g=this.road.row(l),_=mf(s,J(1),J(-1)),v=mf(s,g.rightSide,g.left).toVar(),y=of(v.sub(1),0,1).toVar(),b=hf(this.steps.x.sub(.3),this.steps.x,l).mul(hf(this.steps.y.add(.3),this.steps.y,l)).mul(mf(this.steps.z.mul(_).greaterThan(.5),J(1),J(0))).toVar(),x=p.mul(a).add(df(J(4.2),J(er+.1),y)).add(a.mul(a).mul(1.35).mul(b)).toVar(),S=e=>of(x.sub(B.edge+e*B.period).div(B.run),0,1).mul(-B.rise),C=S(0).add(S(1)).add(S(2)).add(f.mul(.12)).add(o.mul(.13)).add(.16),w=m.mul(a).sub(a.mul(a).mul(sp/2)).add(df(df(J(.95),J(B.wall+.05),b),J(.2),y)).toVar(),T=df(w,uf(w,C),b);r.positionNode=h.place.add(h.right.mul(_.mul(x))).add(ep(0,T,0)).toVar();let E=[-.5,ap].map(e=>{let t=this.road.row(l.add(e)),n=this.road.row(l.add(e).add(this.speed.mul(.55).mul(a)));return{same:of(mf(s,t.rightSide,t.left).sub(1),0,1).sub(y).abs().lessThan(.05),at:n.place.add(n.right.mul(_.mul(x)))}}),D=E[1].at.sub(E[0].at).dot(h.ahead).div(2*ap),O=mf(E[0].same.and(E[1].same),hf(.15,.5,D).mul(hf(6,4.5,D)),J(0)),k=of(v,0,1).mul(O).mul(hf(df(J(.2),J(4.5),y),df(J(2.6),J(11),y),u)).toVarying(`ffOpen`),A=ep(l,c,o.mul(.31).add(i.z.mul(.17))).toVarying(`ffWho`),M=a.toVarying(`ffAge`),ee=f.toVarying(`ffMass`),N=b.toVarying(`ffSteep`),P=h.right.mul(_).toVarying(`ffOut`),te=or(t),F=lf(()=>{let e=M.mul(sp).add(1.5).toVar(),t=J(0).toVar(),r=ep(P).mul(1.1).add(ep(0,.3,0)).toVar(),i=J(0).toVar(),a=J(0).toVar(),{by:o,far:s}=this.shutter.slip(A.x,A.y),c=_f(...o).toVar();for(let[n,o,s]of[[.8,.9,.1],[1.5,2.6,.37],[2.7,7.5,.71],[4.6,21,.23],[7.5,60,.53]]){let l=e.div(o*5).toVar(),u=sf(H.log(l.div(.6)).pow(2).mul(-.42)).toVar(),d=c.mul(_f(n,o)),f=nf(te(ep(A.x.mul(n).add(A.z.mul(3.1)),A.y.mul(o),A.z.add(s))),d,.7).toVar();a.addAssign(tf(d).oneMinus().mul(u)),t.addAssign(f.w.mul(u)),i.addAssign(u),r.addAssign(ep(P.z.negate(),0,P.x).mul(f.x.mul(.5)).add(ep(0,-1,0).mul(f.y.mul(.4))).mul(u))}t.divAssign(i),a.assign(a.div(i).mul(.22));let l=df(J(.58),J(.83),hf(.05,1.5,M).mul(N.mul(.55).oneMinus())).sub(ee.mul(df(J(.12),J(.17),hf(0,.6,M)))),u=hf(l.sub(.05).sub(a),l.add(df(J(.14),J(.4),M.div(op))).add(a),t).mul(k).mul(hf(.01,.035,s).mul(.75).oneMinus()).mul(sf(uf(M.sub(.7),0).mul(df(J(-.8),J(-.25),N)))).mul(hf(op,2.1,M)).toVar();u.lessThan(.004).discard();let d=ff(r),f=n?.sunVisibility?n.sunVisibility(pf):J(1),p=n?.sunDirection??ep(.86,.375,-.347),m=n?.sunColor??ep(7.8,5.7,4.1),h=of(hf(0,.8,M).mul(.75).add(t.sub(.7).mul(3)).add(.04).sub(ee.mul(.18)),0,1),g=df(J(.24),J(1),hf(.54,.87,t)),_=df(ep(.085,.072,.045),ep(.8,.785,.745),h),v=of(d.dot(p).add(.45).div(1.45),0,1),y=ff(pf.sub(af)),b=H.pow(of(y.dot(p).mul(.5).add(.5),0,1),5).mul(u.oneMinus().mul(.8).add(.2)).mul(1.3),x=n?.irradiance?n.irradiance(pf,d):ep(.72,.88,1.12);return tp(_.mul(m.mul(f).mul(v.mul(g).add(b)).add(x.mul(g))).div(Math.PI).mul(u),u)})().toVar();return r.colorNode=tp(F.rgb,1),r.opacityNode=F.a,r}render(e,t,n,r){let i=tr(e.path).find(e=>n>e.start&&n<e.start+B.length+60);i?this.steps.value.set(i.start+B.arcs[0]+3,i.start+B.arcs[3]+3,-i.turn):this.steps.value.set(1e6,1e6,0),this.front.value=n,this.first.value=Math.floor(n/ap)*ap,this.speed.value=t.speed,this.clock.value=r%4096,this.shutter.render(e)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},{attribute:lp,cameraPosition:up,clamp:dp,exp:fp,float:pp,Fn:mp,max:hp,mix:gp,normalize:_p,positionWorld:em,pow:tm,reflect:nm,smoothstep:rm,uniform:im,vec3:Y,vec4:am}=H,om=2.58,sm=-2.5,cm=70,lm=class{road;mesh;front=im(0);clock=im(0);speed=im(8);lift=im(.022);constructor(e,t,n){this.road=n;let r=new s,i=[],a=[];for(let e=0;e<=cm;e++)for(let t=0;t<3;t++)if(i.push(sm+11.5*e/cm,t-1,0),e<cm&&t<2){let n=e*3+t;a.push(n,n+1,n+3,n+1,n+4,n+3)}r.setAttribute(`position`,new x(new Float32Array(i),3)),r.setIndex(a),this.mesh=new R(r,this.material(e,t)),this.mesh.name=`floodFilm`,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1}material(e,t){let{front:n,clock:r,speed:i}=this,a=e.atmosphere.light,o=new j({transparent:!0,depthWrite:!1,side:2,fog:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:4});o.name=`floodFilm`;let s=lp(`position`,`vec3`),c=n.add(s.x),l=this.road.row(c);o.positionNode=l.place.add(l.right.mul(s.y.mul(om))).add(Y(0,this.lift,0));let u=Y(c,s.y.mul(om),s.x).toVarying(`fiWho`),d=l.ahead.toVarying(`fiAhead`),f=l.right.toVarying(`fiRight`),p=l.stone.mul(rm(0,.2,s.y.mul(om).sub(l.sides.z))).mul(rm(0,.2,l.sides.w.sub(s.y.mul(om)))).toVarying(`fiStone`),m=or(t),h=mp(()=>{let e=u.x.sub(n.mul(1.15)).toVar(),t=u.x.sub(n).toVar(),o=m(Y(t.mul(.06),u.y.mul(.17),r.mul(.23))).toVar(),s=m(Y(t.mul(.3),u.y.mul(.62),r.mul(.5).add(.3))).toVar(),c=s.xy.add(o.xy).mul(.03).toVar(),l=m(Y(e.mul(.55).add(c.x),u.y.mul(1.1).add(c.y),r.mul(.5))).toVar(),h=m(Y(e.mul(.62).add(u.y.mul(.5)).sub(c.y),u.y.sub(e.mul(.3)).add(c.x),r.mul(.4).add(.62))).toVar(),g=m(Y(e.mul(2.9).add(l.x.mul(.02)),u.y.mul(4.3).add(l.y.mul(.02)),r.mul(1.3).add(.5))).toVar(),_=o.w.sub(.35).mul(12).add(s.w.sub(.5).mul(3.4)).add(l.w.sub(.6).mul(.7)).add(1.2).sub(u.z).toVar(),v=rm(0,.9,_.add(g.w.sub(.7).mul(.5))).mul(rm(.35,.65,p)).toVar(),y=em.sub(up).length(),b=m(Y(e.mul(7.3).add(g.x.mul(.02)),u.y.mul(9.1).add(g.y.mul(.02)),r.mul(1.7).add(.2))).w.toVar(),x=gp(g.w,g.w.mul(.5).add(b.mul(.5)),rm(12,5,y)).toVar(),S=hp(l.w.sub(.7).abs().mul(6).oneMinus(),h.w.sub(.7).abs().mul(6).oneMinus()).max(0),C=rm(.62,.9,s.w.mul(.5).add(l.w.mul(.5))),w=rm(-.5,.35,_).mul(rm(1.7,.3,_)).mul(rm(.62,.84,h.w)),T=dp(S.mul(.42).add(C.mul(.6)).add(w.mul(.45)).add(rm(5,.3,u.z).mul(.28)),0,1).mul(rm(-.55,.5,_)).toVar(),E=gp(pp(1),pp(.5),T),D=rm(E,E.add(.1),x).mul(gp(pp(.55),pp(.95),T)).mul(rm(.35,.65,p)).toVar();hp(v,D).lessThan(.003).discard();let O=l.xy.mul(.03).add(g.xy.mul(.022)).add(s.xy.mul(.04)).mul(i.mul(.05).add(.6)),k=_p(Y(0,1,0).sub(d.mul(O.x)).sub(f.mul(O.y))),A=_p(em.sub(up)).toVar(),j=tm(dp(k.dot(A.negate()),0,1).oneMinus(),5).mul(.98).add(.02),M=a?.sunDirection??Y(.86,.375,-.347).normalize(),ee=a?.sunColor??Y(7.8,5.7,4.1),N=a?.sunVisibility?a.sunVisibility(em.add(Y(0,.05,0))):pp(1),P=a?.irradiance?a.irradiance(em,Y(0,1,0)):Y(.72,.88,1.12),te=nm(A,k),F=a?.radiance?a.radiance(em,_p(Y(te.x,hp(te.y,.02),te.z)),pp(.12)):Y(.23,.28,.36),ne=gp(F,Y(F.dot(Y(.2126,.7152,.0722))).mul(Y(1.02,1,.95)),.8),re=_p(M.sub(A)),I=tm(dp(k.dot(re),0,1),340).mul(9).mul(tm(M.dot(re).oneMinus(),5).mul(.98).add(.02)),ie=gp(P,Y(P.dot(Y(.2126,.7152,.0722))).mul(Y(1.04,1,.94)),.7),ae=ee.mul(N).mul(dp(k.dot(M),0,1)).add(ie).div(Math.PI).toVar(),L=Y(.066,.056,.034),oe=gp(pp(.42),pp(.86),fp(_.max(0).mul(-.5)).oneMinus());return am(gp(L.mul(ae).mul(oe).add(ne.mul(j)).add(ee.mul(N).mul(I)).mul(v),Y(.63,.585,.51).mul(gp(pp(.55),pp(1),rm(.6,.9,x))).mul(ae),D),gp(oe.mul(v),pp(1),D))})().toVar();return o.colorNode=am(h.rgb,1),o.opacityNode=h.a,o}render(e,t,n,r){let i=tr(e.path).find(e=>n>e.start&&n<e.start+B.length),a=i&&pn(n+3-i.start,0)>0;this.lift.value=a?B.ford+.01:.022,this.mesh.renderOrder=a?3:1,this.front.value=n,this.clock.value=r%4096,this.speed.value=Math.max(2,t.speed)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}},X=40;function um(e,t,n,r){let i=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,0x7fffffff)^Math.imul(r,0x4bf19f61);return i=Math.imul(i^i>>>13,0x4bf19f61),(i^=i>>>16)>>>0}function dm(e,t,n,r){let i=new Float32Array(t*t*t*4);for(let e=0;e<t*t*t;e++){let r=e%t,a=Math.floor(e/t)%t,o=Math.floor(e/t/t);for(let t=0;t<4;t++)i[e*4+t]=um(r,a,o,n+t)%65536/65536}let a=0;for(let n=0;n<X;n++)for(let o=0;o<X;o++)for(let s=0;s<X;s++){let c=(s+.5)/X*t,l=(o+.5)/X*t,u=(n+.5)/X*t,d=Math.floor(c),f=Math.floor(l),p=Math.floor(u),m=0;for(let e=p-1;e<=p+1;e++)for(let n=f-1;n<=f+1;n++)for(let r=d-1;r<=d+1;r++){let a=((r+t)%t+t*((n+t)%t+t*((e+t)%t)))*4,o=r+i[a]-c,s=n+i[a+1]-l,d=e+i[a+2]-u,f=.62+.5*i[a+3],p=1-(o*o+s*s+d*d)/(f*f);p>0&&(m=Math.max(m,Math.sqrt(p)*f))}e[a++]+=m*r}}var{floor:fm,fract:pm,int:mm,ivec2:hm,mix:gm,textureLoad:_m,uniform:eh,vec3:th}=H,nh=512,rh=.5,ih=class{data=new Float32Array(nh*3*4);table=new p(this.data,nh,3,P,ai);gone=[];spot={distance:0,lateral:0};held=new Int32Array(nh).fill(0x7fffffff);solids=new nr(100,170);offset=eh(new m);at={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};p=new m;constructor(){this.table.minFilter=this.table.magFilter=k,this.table.name=`flood road`}row=e=>{let t=e.div(rh),n=fm(t).toVar(),r=pm(t),i=(e,t)=>_m(this.table,hm(mm(e.mod(nh).add(nh).mod(nh)),t)),a=gm(i(n,0),i(n.add(1),0),r).toVar(),o=gm(i(n,1),i(n.add(1),1),r).toVar(),s=gm(i(n,2),i(n.add(1),2),r),c=H.normalize(th(o.x,0,o.y)).toVar();return{place:a.xyz.add(this.offset),right:c,ahead:th(c.z,0,c.x.negate()),left:a.w,rightSide:o.z,channel:H.smoothstep(.72,.85,o.w),stone:H.smoothstep(.3,.46,o.w),sides:s}};free(e,t,n,r){let{p:i}=this;return i.copy(n.position).sub(r).addScaledVector(n.right,e),i.y=n.position.y-r.y+t,+!this.solids.holds(i)}leaves(e,t,n,r){return this.free(e*5.2,-.4,t,n)?Math.min(this.free(e*4.5,1.6,t,n),this.free(e*5.2,.4,t,n)):r?2*this.free(e*6.5,.4,t,n):2*Math.min(this.free(e*(er-.3),.4,t,n),this.free(e*(er+.6),.4,t,n))}crumbled(e,t,n){if(n<2)return null;e.path.project(t,e.runner.distance,this.spot);let r=this.spot.distance;for(let t of e.chunks)for(let e of t.hazards){if(e.kind!==`collapse`||r<e.start-.3||r>e.end+.3)continue;let t=(e.end-e.start)/5,n=Math.max(0,Math.min(4,Math.floor((r-e.start)/t))),i=e.lateralMin<=-1,a=e.start+n*t,o=a+t;this.gone.push({from:a,to:o,left:i,x:(i?e.lateralMax:e.lateralMin)*tt});for(let e=Math.floor(a/rh);e<=Math.ceil(o/rh);e++)this.held[(e%nh+nh)%nh]=0x7fffffff;return this.solids.crumbled(e.id),e.id}return null}update(e,t){let{held:n,data:r,at:i}=this,a=e.originOffset;this.offset.value.copy(a);let o=tr(e.path);this.solids.update(e.chunks,t,e.atmosphere.sunDirection,a,(t,n)=>en(e,t,n),o)&&n.fill(0x7fffffff);let s=!1,c=Math.floor((t-80)/rh),l=Math.ceil((t+150)/rh);for(let t=c;t<=l;t++){let c=(t%nh+nh)%nh;if(n[c]===t)continue;n[c]=t,s=!0,e.path.frameAt(t*rh,i);let l=c*4,u=l+nh*4,d=u+nh*4;r[d]=r[d+1]=1,r[d+2]=-9,r[d+3]=9;for(let e of this.gone)t*rh<e.from||t*rh>e.to||(r[e.left?d:d+1]=0,r[e.left?d+2:d+3]=e.x);r[l]=i.position.x-a.x,r[l+1]=i.position.y-a.y,r[l+2]=i.position.z-a.z;let f=o.some(e=>t*rh>e.start+B.gates[0]&&t*rh<e.start+B.gates[1]);r[l+3]=this.leaves(-1,i,a,f),r[u]=i.right.x,r[u+1]=i.right.z,r[u+2]=this.leaves(1,i,a,f);let p=e=>!f&&!this.free(e,-.9,i,a)&&(this.free(e,-.6,i,a)||this.free(e,-.3,i,a)&&!this.free(e,-.47,i,a)),m=p(-3.15),h=p(3.15);r[u+3]=this.free(0,-.2,i,a)?0:m||h?1:.5,m!==h&&(r[m?d+1:d]=0)}s&&(this.table.needsUpdate=!0)}forget(){this.held.fill(0x7fffffff),this.gone.length=0,this.solids.forget()}dispose(){this.table.dispose()}},{attribute:ah,cameraPosition:oh,clamp:sh,exp:ch,float:Z,Fn:lh,If:uh,max:dh,mix:fh,modelWorldMatrix:ph,normalize:mh,positionLocal:hh,positionWorld:gh,pow:_h,reflect:eg,sin:tg,smoothstep:Q,uniform:ng,uniformArray:rg,vec3:$,vec4:ig}=H,ag=9.81,og=14,sg=.4,cg=.3,lg=.13,ug=2,dg=4,fg=6,pg=e=>.8+.27*e,mg=e=>.7+.28*e;function hg(e){let t=[],n=[],r=[],i=[],a=(e,a)=>{let o=t.length/3;for(let s=0;s<5;s++)for(let c=0;c<5;c++){let l=(s/4-.5)*a,u=c/4;if(t.push(e.x+e.outX*.13-e.outZ*l,e.y+.05-u*e.drop,e.z+e.outZ*.13+e.outX*l),n.push(l+e.seed*3.7,u*e.drop,e.seed,a/2-Math.abs(l)),r.push(e.outX,e.outZ,e.id,fg+u),s<4&&c<4){let e=o+s*5+c;i.push(e,e+1,e+5,e+1,e+6,e+5)}}};for(let o of e){let e=o.wide+2*cg,s=Math.max(4,Math.ceil(e/sg)+1),c=Math.sqrt(2*o.drop/ag);o.wet&&a(o,o.wet);for(let a=0;a<o.shells;a++){let l=t.length/3,u=o.speed*(1+a*.35);for(let d=0;d<s;d++){let f=d/(s-1),p=(f-.5)*e;for(let m=0;m<og;m++){let h=m<2?-.35/u*(1-m/2):c*((m-2)/11)**1.25,g=u*h;if(t.push(o.x+o.outX*g-o.outZ*p,o.y-(h>0?ag/2*h*h:0)-.01,o.z+o.outZ*g+o.outX*p),n.push(p+o.seed*3.7,h,o.seed+a*.31,Math.min(f,1-f)*e-cg),r.push(o.outX,o.outZ,o.id,h/c),d+1<s&&m+1<og){let e=l+d*og+m;i.push(e,e+1,e+og,e+1,e+og+1,e+og)}}}}if(o.bare)continue;let l=o.speed*(1+(o.shells-1)*.17)*c,u=pg(o.drop),d=mg(o.drop),f=o.y-o.drop,p=(e,a)=>{let s=t.length/3,c=Math.max(4,Math.ceil((o.wide+2*a)/.6)+1);for(let l=0;l<c;l++){let u=(l/(c-1)-.5)*(o.wide+2*a);e.forEach(([a,d,p,m],h)=>{if(t.push(o.x+o.outX*a-o.outZ*u,f+d,o.z+o.outZ*a+o.outX*u),n.push(u+o.seed*3.7,p,o.seed,o.wide/2-Math.abs(u)),r.push(o.outX,o.outZ,o.id,m),l+1<c&&h+1<e.length){let t=s+l*e.length+h;i.push(t,t+1,t+e.length,t+1,t+e.length+1,t+e.length)}})}};p([-1,-.5,0,.5,1].map(e=>[l+e*d,.035,e*d,dg+Math.abs(e)]),d);for(let e of[-.3,.35])p([0,.33,.66,1].map(t=>[l+e+e*t,t*u,t*u,ug+t]),.5)}let o=new s;return o.setAttribute(`position`,new x(new Float32Array(t),3)),o.setAttribute(`who`,new x(new Float32Array(n),4)),o.setAttribute(`leave`,new x(new Float32Array(r),4)),o.setIndex(i),o}var gg=class{material;clock=ng(0);flow=Array(8).fill(1);flows;late;constructor(e,t){this.flows=rg(this.flow,`float`),this.late=e.atmosphere.light?.lateLayer,this.material=this.make(e,t)}mesh(e,t){let n=new R(e,this.material);return n.name=t,n.renderOrder=3,this.late!==void 0&&n.layers.set(this.late),n}render(e){this.clock.value=e%4096}make(e,t){let n=e.atmosphere.light,r=new j({transparent:!0,depthWrite:!1,side:2,fog:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100});r.name=`floodCascades`;let i=ah(`who`,`vec4`),a=ah(`leave`,`vec4`),o=i.y,s=this.clock.sub(o).toVar(),c=tg(i.x.mul(1.7).add(s.mul(1.3)).add(i.z.mul(5))).mul(.5).add(tg(i.x.mul(.8).sub(s.mul(2.1)).add(i.z.mul(3))).mul(.5)).toVar(),l=Q(0,.35,o).mul(H.step(a.w,1.5));r.positionNode=hh.add($(a.x,0,a.y).mul(c.mul(lg).mul(l)));let u=ig(i.x,s,i.z,i.w).toVarying(`fcWho`),d=o.toVarying(`fcAge`),f=a.w.toVarying(`fcFoot`),p=this.flows.element(H.int(a.z.add(.5))).mul(fh(Z(1),Q(1,.25,a.w),H.step(a.z.sub(6).abs(),.5).mul(H.step(a.w,1.5)))).toVarying(`fcFlow`),m=H.step(a.z.sub(6).abs(),.5).toVarying(`fcMine`),h=mh(ph.mul(ig(a.x,0,a.y,0)).xyz).toVarying(`fcOut`),g=or(t,.1),_=$(h.z.negate(),0,h.x),v=n?.sunDirection??$(.86,.375,-.347),y=n?.sunColor??$(7.8,5.7,4.1),b=$(.72,.73,.71),x=lh(()=>{let e=H.fwidth(u.x).toVar(),t=Q(.004,.01,e).oneMinus().toVar(),r=Q(.01,.04,e).oneMinus().toVar(),i=u.x,a=u.y,o=u.z.mul(1.7),s=d.max(0).toVar(),c=g($(i.mul(.55).add(u.z.mul(3.1)),a.mul(.3),o.add(.13))).toVar(),l=g($(i.mul(1.9).add(c.x.mul(.1)).add(u.z),a.mul(.7),o.add(.41))).toVar(),f=g($(i.mul(5.6).add(l.x.mul(.06)),a.mul(1.7),o.add(.77).add(s.mul(.25)))).toVar(),x=g($(i.mul(2.3).add(l.x.mul(.1)),a.mul(4.6),o.add(.29).add(s.mul(.5)))).toVar(),S=c.w.sub(.6).toVar(),C=l.w.sub(.6).mul(fh(Z(.35),Z(1),r)).toVar(),w=f.w.sub(.6).mul(t).toVar(),T=x.w.sub(.6).mul(r).toVar(),E=d.toVar(),D=Z(0).toVar();uh(m.greaterThan(.5),()=>{let e=g($(i.mul(1.3).add(u.z),a.mul(.35),o.add(.9))).w.sub(.6).mul(.75).add(g($(i.mul(4.1),a.mul(.8),u.z.add(.2))).w.sub(.6).mul(.3)).add(.3);E.addAssign(e.mul(Q(0,.05,d))),D.assign(g($(i.mul(4.4).add(l.x.mul(.05)),a.mul(5.5),o.add(.53).add(s.mul(.6)))).w.sub(.6).mul(r))});let O=Q(.1,.62,E).toVar(),k=S.mul(.9).add(C.mul(fh(Z(.55),Z(1.25),O))).add(w.mul(fh(Z(.12),Z(.5),O))).add(T.mul(Q(.25,.75,E))).add(D.mul(O).mul(.8)).toVar(),A=tg(a.mul(2.3).add(u.z.mul(5)).add(i.mul(1.1)).add(S.mul(3))).mul(.5).add(.5),j=u.w.sub(.05).sub(O.mul(S.add(C).abs().mul(.5).add(.06).add(A.mul(.28)))),M=Q(-.02,fh(Z(.05),Z(.3),O),j).toVar(),ee=fh(Z(-.62),Z(-.075),O).add(p.oneMinus().mul(.4)).add(M.oneMinus().mul(fh(Z(.5),Z(.34),O))).toVar(),N=fh(Z(.05),Z(.17),O).add(t.oneMinus().mul(.08)).add(r.oneMinus().mul(.14)),P=Q(ee.sub(N),ee.add(N),k).toVar(),te=Q(.02,.16,k.sub(ee)).oneMinus().mul(Q(.08,.3,E)),F=sh(Q(.14,.62,E).mul(.88).add(te.mul(.45)).add(w.mul(1.5).add(T.mul(1.2)).mul(O)).sub(.05),0,1).toVar(),ne=Q(.2,.7,E).mul(Q(-.3,.15,S.add(w.mul(.5)).add(T.mul(.6)))).mul(.68).mul(Q(-.2,.35,u.w.add(S.mul(.5)))).mul(p).toVar(),re=P.mul(fh(Z(.45),Z(.95),F)).toVar(),I=re.add(ne.mul(re.oneMinus())).mul(Q(-.27,-.02,d.add(m.mul(.11)))).mul(Q(-.28,-.02,u.w.add(l.w.sub(.6).mul(.35)))).toVar();I.lessThan(.004).discard();let ie=l.x.mul(fh(Z(.16),Z(.8),O)).mul(r).add(c.x.mul(fh(Z(.25),r.oneMinus().mul(.3),O))).add(f.x.mul(fh(Z(.05),Z(.5),O)).mul(t)),ae=mh(gh.sub(oh)).toVar(),L=H.sign(h.dot(ae)).negate(),oe=mh(h.mul(L).add(_.mul(ie)).add($(0,.22,0).add($(0,-.12,0).mul(c.y)))).toVar(),se=(n?.sunVisibility?n.sunVisibility(gh):Z(1)).mul(.75).add(.25),ce=n?.irradiance?n.irradiance(gh,oe):$(.72,.88,1.12),R=fh(Z(.4),Z(1),Q(-.22,.18,C.add(w.mul(.8)))).toVar(),le=sh(oe.dot(v).add(.4).div(1.4),0,1),ue=_h(sh(ae.dot(v).mul(.5).add(.5),0,1),5).mul(1.2),de=Q(-.12,.42,D.mul(.7).add(w.mul(1.1)).add(k.sub(ee).mul(.2)));R.assign(fh(R,fh(Z(.3),Z(1),Q(-.25,.2,C.mul(.6).add(D.mul(.7)))),m));let fe=fh(b,fh($(...tc).mul(1.7),$(...ec),de),m).mul(y.mul(se).mul(le.mul(R).add(ue)).add(ce.mul(R))).div(Math.PI),pe=_h(oe.dot(ae).abs().oneMinus(),3).mul(.9).add(.06),me=eg(ae,oe),he=n?.radiance?n.radiance(gh,mh($(me.x,me.y.max(.02),me.z)),Z(.15)):$(.23,.28,.36),ge=mh(v.sub(ae)),_e=ch(sh(oe.dot(ge),0,1).oneMinus().mul(-160)).mul(.5).mul(r).mul(se);return ig(fh(fh($(.012,.014,.011).mul(ce),$(...nc).mul(y.mul(se).mul(le).add(ce)).div(Math.PI),m).add(he.mul(fh($(1),$(.92,.8,.63),m)).mul(pe).mul(1.6)).add(y.mul(_e)),fe,sh(dh(F,ne.mul(re.oneMinus()).div(dh(I,.001))).toVar(),0,1)),I)}),S=lh(()=>{let e=u.y,t=Z(0).toVar(),r=$(0,1,0).toVar(),i=mh(gh.sub(oh)).toVar(),a=u.x,o=d,s=e.add(o);uh(f.lessThan(3),()=>{let e=f.sub(ug),n=g($(a.mul(.45),o.mul(.5).sub(s.mul(.3)),s.mul(.11).add(u.z))).w.sub(.6),c=g($(a.mul(1.3),o.mul(1.3).sub(s.mul(.8)),s.mul(.25).add(u.z))).w.sub(.6),l=ch(e.mul(-3.2)).mul(Q(1,.6,e)).mul(Q(-.45,.25,u.w.add(n)));t.assign(sh(n.mul(1.9).add(c.mul(1.2)).add(.72),0,1).mul(l).mul(.78).mul(Q(.1,.5,h.dot(i).abs()))),r.assign(mh(h.mul(H.sign(h.dot(i)).negate()).add($(0,.8,0))))}).Else(()=>{let e=f.sub(dg),n=o.abs(),i=dh(u.w.negate(),0),c=dh(e,i.div(dh(n.div(dh(e,.05)),.4))).toVar(),l=n.add(i).mul(.8).sub(s.mul(.55)),d=g($(a.mul(.8),l,u.z.add(s.mul(.13)))).toVar(),p=g($(a.mul(.7).add(l.mul(.6)).add(d.x.mul(.05)),l.mul(1.2).sub(a.mul(.3)),s.mul(.19).add(.62))),m=g($(a.mul(4.1),l.mul(3.3),s.mul(.4).add(.5))),h=sr(d.w,p.w,m.w),_=Q(.55,0,c);t.assign(Q(.3,.85,h.add(_.mul(1.3)).sub(c.mul(.75)).add(d.w.sub(.6).mul(1.4))).mul(Q(1,.7,c)).mul(.85)),r.assign(mh($(d.x.mul(.25),1,d.y.mul(.25))))}),t.mulAssign(p),t.lessThan(.004).discard();let c=n?.sunVisibility?n.sunVisibility(gh):Z(1),l=n?.irradiance?n.irradiance(gh,r):$(.72,.88,1.12),m=_h(sh(i.dot(v).mul(.5).add(.5),0,1),5).mul(f.lessThan(3).select(Z(1.6),Z(.2)));return ig(b.mul(y.mul(c).mul(sh(r.dot(v).add(.3).div(1.3),0,1).add(m)).add(l)).div(Math.PI),t)}),C=lh(()=>{let e=u.x,t=d,r=u.y,i=f.sub(fg),a=g($(e.mul(.8),t.mul(.2),u.z)).w.sub(.6),o=g($(e.mul(2.9),t.mul(.45),u.z.add(.4))).w.sub(.6),s=g($(e.mul(5.2),r.mul(.55),u.z.add(.7))).toVar(),c=Q(0,.3,u.w.sub(.42).sub(i.mul(.1)).add(a.mul(1.5)).add(o.mul(.7))).mul(Q(0,.3,u.w)).mul(Q(.95,.4,i.add(a.mul(.9)).add(o.mul(.5)))).mul(Q(-.02,.1,t.add(o.mul(.2)))).toVar();c.lessThan(.01).discard();let l=mh(h.add(_.mul(s.x.mul(.5))).add($(0,.25,0))),p=mh(gh.sub(oh)),m=n?.sunVisibility?n.sunVisibility(gh):Z(1),b=n?.irradiance?n.irradiance(gh,l):$(.72,.88,1.12),x=Q(.62,.86,s.w).mul(Q(.05,.4,u.w)),S=ch(sh(l.dot(mh(v.sub(p))),0,1).oneMinus().mul(-60)).mul(m);return ig(b.mul(.03).add(y.mul(S).mul(.12)).mul(x),c.mul(.64))}),w=lh(()=>{let e=ig(0).toVar();return uh(f.lessThan(1.5),()=>{e.assign(x())}).ElseIf(f.greaterThan(5.5),()=>{e.assign(C())}).Else(()=>{e.assign(S())}),ig((n?.mist?n.mist(e.xyz,gh):e.xyz).mul(e.w),e.w)})().toVar();return r.colorNode=ig(w.rgb,1),r.opacityNode=w.a,r}dispose(){this.material.dispose()}},_g=3.15,e_=.72,t_=5.5,n_=.18,r_=-.8+.35,i_={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};function a_(e){let t=[],n=e.originOffset;for(let r of e.chunks)if(r.district!==`steppedCourt`&&r.district!==`pillarHall`){for(let i of r.hazards)if(i.kind===`gap`){for(let r of[-1,1])if(!(r<0?i.lateralMin>-1:i.lateralMax<1))for(let a of[1,-1])e.path.frameAt(a>0?i.start:i.end,i_),t.push({x:i_.position.x-n.x+i_.right.x*r*_g+i_.tangent.x*a*n_,y:i_.position.y-n.y+r_,z:i_.position.z-n.z+i_.right.z*r*_g+i_.tangent.z*a*n_,outX:i_.tangent.x*a,outZ:i_.tangent.z*a,wide:e_,drop:t_,speed:.55,shells:1,id:6,seed:i.id%61+(r>0?200:261)+(a>0?122:0),bare:!0,wet:2.4})}}return t}var{cameraPosition:o_,cos:s_,exp:c_,float:l_,positionWorld:u_,sin:d_,smoothstep:f_,uniform:p_,vec2:m_,vec3:h_}=H,g_={moment:p_(0),shake:p_(0)},__=[[.94,.34,15.1,5.3],[-.42,.91,19.7,6.1],[.71,-.7,28.3,7.7],[.17,.98,37.9,9.1],[-.86,-.51,49.3,11.3]],{attribute:e1,cameraPosition:t1,cameraViewMatrix:n1,clamp:r1,exp:i1,float:a1,Fn:o1,fract:s1,max:c1,mix:l1,modelWorldMatrix:u1,normalize:d1,positionPrevious:f1,positionWorld:p1,sin:m1,select:h1,smoothstep:g1,sqrt:_1,uniform:e0,vec2:t0,vec3:n0,vec4:r0}=H,i0=18e3,a0=[[`position`,3],[`who`,4],[`run`,3],[`way`,2]];function o0(e){let t=new s;for(let[n,r]of a0)t.setAttribute(n,new x(new Float32Array(e*r),r));return t.setIndex(new x(new Uint32Array(e*6),1)),t.setDrawRange(0,0),t}function s0(e,t){let n=e.index,r=n.array,[i,a,o,s]=a0.map(([t])=>e.getAttribute(t)),c=0,l=0;for(let e of t){let t=c;if(c+e.rows*e.columns>i.count)throw Error(`still water: more than ${i.count} points`);let n=e.at(0,0),u=e.at(0,1),d=e.at(1,0),f=(u[2]-n[2])*(d[0]-n[0])-(u[0]-n[0])*(d[2]-n[2])>0;for(let n=0;n<e.rows;n++)for(let u=0;u<e.columns;u++){if(i.setXYZ(c,...e.at(n,u)),a.setXYZW(c,...e.who(n,u)),o.setXYZ(c,...e.run?.(n,u)??[0,0,0]),s.setXY(c,...e.way?.(n,u)??[0,-1]),n+1<e.rows&&u+1<e.columns){let i=t+n*e.columns+u,a=i+1,o=i+e.columns,s=o+1;for(let e of f?[i,a,o,a,s,o]:[i,o,a,a,o,s])r[l++]=e}c++}}for(let e of[i,a,o,s])e.clearUpdateRanges(),e.addUpdateRange(0,c*e.itemSize),e.needsUpdate=!0;n.clearUpdateRanges(),n.addUpdateRange(0,l),n.needsUpdate=!0,e.setDrawRange(0,l)}var c0=4.6,l0={x:0,y:0,z:0,outX:1,outZ:0,wide:1,drop:1,speed:1,shells:1,id:0,seed:0},u0={...l0,y:-900,wet:1},d0=new na(0,1),f0=[0,2.2,4,4.2,5,6,7.4,8.4,9.4,11,13,15,17],p0=.8,m0=4.1,h0=1.05,g0=class{ctx;noise;road;hall=null;courts=[];spills=null;cascades;ends;ended=``;all=new w;front=e0(0);clock=e0(0);offset=e0(new m);box=e0(new re(-2.5,10.6,8.3,9.4));built=`?`;shallow=!1;at={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};constructor(e,t,n){this.ctx=e,this.noise=t,this.road=n,this.all.name=`floodStanding`,this.cascades=new gg(e,t),this.cascades.flow[6]=1,this.ends=this.cascades.mesh(hg([u0]),`floodEnds`),this.ends.frustumCulled=!1,this.all.add(this.ends)}level(e,t,n){let r=new R(t,n);return r.name=e,r.receiveShadow=!0,r.renderOrder=2,r}openHall(){return this.hall||(this.hall=this.level(`floodPools`,o0(i0),this.material(null,!0)),this.hall.frustumCulled=!1,this.hall.visible=!1,this.all.add(this.hall)),[this.sample(this.hall.material)]}openCourt(e){if(!this.courts.length){let t=function(){let e=[],t=B,n=rn+t.pool,r=t.pool,i=-an-t.pool,a=(e,t)=>[-n+2*n*e/52,i+(r-i)*t/22];e.push({rows:53,columns:23,at:(e,n)=>{let[r,i]=a(e,n);return[r,t.poolWater,i]},who:()=>[-1e3,0,t.poolDeep,.45],run:(e,n)=>{let[r,i]=a(e,n),o=Math.hypot(r,i+an/2)+.1,s=((e,n)=>on.reduce((r,i)=>{let[a,o]=sn(i.side,i.at,t.pool+3.5),s=i.side===`entry`||i.side===`exit`,c=Math.abs(s?e-a:n-o)/(i.wide/2),l=Math.abs(s?n-o:e-a);return Math.max(r,dn(1.5,.6,c)*dn(9,3,l)*.55)},0))(r,i);return[-r/o*(.05+s),-(i+an/2)/o*(.05+s),s]}});for(let n of ln){let r=n===`entry`||n===`exit`,i=on.filter(e=>e.side===n).sort((e,t)=>e.at-t.at),a=e=>{let n=i.map(e=>[e.at-e.wide/2,e.at+e.wide/2]);return e&&r&&n.push([-t.cut,t.cut]),n.sort((e,t)=>e[0]-t[0]),[...n,null].map((e,t)=>[t?n[t-1][1]:null,e?e[0]:null])};for(let r=1;r<=3;r++){let i=t.foot+t.run+(r-1)*t.period,o=-t.edge-r*t.period;for(let[o,s]of a(!0))e.push(fn(n,r*t.rise+t.water,t.basin,.12,i+t.kerb,i+t.period-t.run,o,s,4));if(r<3)for(let[i,s]of a(!1))e.push(fn(n,-r*t.rise+t.water,t.basin,.12,o+t.kerb,o+t.period-t.run,i,s,4))}let o=n!==`west`,s=r?t.platform:-an+t.platform,c=r?rn-t.platform:-t.platform,l=[[-t.channel,-t.half],[t.half,t.foot]];if(o){for(let[r,i]of a(!1))if((i??c)>s&&(r??s)<c)for(let[a,o]of l)e.push(fn(n,t.road,.14,0,a,o,Math.max(s,r??s),Math.min(c,i??c),4))}if(!o||r)for(let[i,o]of a(r))(!r||o!==null&&o<=-t.platform)&&e.push(fn(n,t.road,.14,0,-t.channel,t.foot,i,o,4));if(r)for(let r of[-1,1])e.push(fn(n,t.road,.09,0,t.platform,n===`entry`?t.corner-t.gates[0]:-un(t.gates[1]).z-an,r<0?-t.cut+.05:t.half,r<0?-t.half:t.cut-.05,4));for(let r of i){let i=(t,i,a,o,s)=>e.push(fn(n,t,i,.1,a,o,r.at-r.wide/2,r.at+r.wide/2,.5,(e,t)=>{let n=o-1-t,i=Math.abs(e-r.at)/(r.wide/2);return[0,s*dn(-1.2,.4,n)-.25*dn(0,-.6,n),Math.max(dn(1.3,.1,Math.abs(n)),dn(5.5,.6,n)*.6)*dn(1.02,.86,i)]}));for(let e=1;e<=3;e++){let n=t.foot+t.run+(e-1)*t.period;i(e*t.rise+t.water,t.basin,n,n+t.period,.55),i(-e*t.rise+(e<3?t.water:.12),e<3?t.basin:.12,Math.max(t.pool,-t.edge-e*t.period),-t.edge-(e-1)*t.period,e<3?.55:1.2)}r.road===null?i(t.ford,.16,-t.edge,t.foot+t.run,.8):(i(t.ford,.16,t.half,t.foot+t.run,.8),i(t.ford,.16,-t.edge,-t.half,1.2))}}let o=(n,r)=>{let i=Math.max(2,Math.ceil((r-n)/.75)+1),a=e=>n+(r-n)*e/(i-1),o=e=>t.half*(-1+2*e/8),s=e=>on.reduce((t,n)=>n.road===null?t:Math.max(t,dn(n.wide/2+1,n.wide/2-.6,Math.abs(e-n.road))),0);e.push({rows:i,columns:9,at:(e,n)=>{let r=un(a(e),o(n));return[r.x,t.road+(t.ford-t.road)*s(a(e)),r.z]},who:(e,n)=>[a(e),o(n),t.road+(t.ford-t.road)*s(a(e)),0],run:e=>{let t=un(a(e)),n=s(a(e)),r=ln.reduce((e,n)=>{let r=e=>e===`entry`?t.z:e===`exit`?-t.z-an:e===`east`?t.x-rn:-t.x-rn;return r(n)>r(e)?n:e});return[-cn[r][0]*1.5*n+t.hx*.06,-cn[r][1]*1.5*n+t.hz*.06,n*.42]}})},[s,c]=t.gates;for(let e=0;e<=4;e++)o(e?t.arcs[e-1]+nn+3.02:s,e<4?t.arcs[e]-3.02:c);for(let[n,r]of[[0,0],[rn,0],[rn,-an],[0,-an]])e.push({rows:9,columns:9,at:(e,i)=>[n+t.platform*(-1+e/4),t.road,r+t.platform*(-1+i/4)],who:()=>[-1e3,0,t.road,0]});return e}(),n=o0(t.reduce((e,t)=>e+t.rows*t.columns,0)),r=this.material(e,!1),i=hg(function(){let e=[],t=B;return on.forEach((n,r)=>{let[i,a]=cn[n.side],o=(t,o,s,c,l)=>{let[u,d]=sn(n.side,n.at,t);e.push({x:u,y:o+c,z:d,outX:-i,outZ:-a,wide:n.wide-.3,drop:o+c-s,speed:1/.78,shells:1,id:r,seed:r*8+l})};for(let e=1;e<=4;e++)o(t.foot+t.run+(e-1)*t.period,e*t.rise,e===1?t.ford:(e-1)*t.rise+t.water,t.water,e);for(let e=0;e<3;e++)o(-t.edge-e*t.period,-e*t.rise,-(e+1)*t.rise+(e<2?t.water:.12),e?t.water:t.ford,5+e);o(t.pool,-3*t.rise,t.poolWater,.12,0)}),e}());s0(n,t);for(let e=0;e<2;e++){let e=new w;e.name=`floodCourt`,e.userData.own=new na(0,1),e.add(this.level(`floodCourtLevels`,n,r),this.cascades.mesh(i,`floodCourtFalls`)),e.visible=!1,this.courts.push({at:e,key:``,start:0,turn:1}),this.all.add(e)}this.spills=this.cascades.mesh(hg([l0]),`floodSpills`),this.spills.visible=!1,this.spills.frustumCulled=!1,this.all.add(this.spills),this.built=this.spilt=`?`}return[this.sample(this.courts[0].at.children[0].material),this.cascades.mesh(hg([l0]),`sample`)]}sample(e){let t=o0(4);return s0(t,[{rows:2,columns:2,at:(e,t)=>[e,0,t],who:()=>[-1e3,0,.1,0]}]),this.level(`sample`,t,e)}material(e,t){let{front:n,clock:r,ctx:i,noise:a}=this,o=i.atmosphere.light,s=new I({blending:5,blendSrc:201,blendDst:205,blendEquation:100});s.name=t?`floodPools`:`floodCourtLevels`,s.userData.mirror=!0;let c=e1(`who`,`vec4`),l=e1(`run`,`vec3`),u=or(a),d=c.y.abs(),f=n.add(1.8).sub(c.x).add(m1(c.y.mul(.9).add(r.mul(2.3))).mul(.7)).add(m1(c.y.mul(2.3).sub(r.mul(3.1))).mul(.35)).toVar(),p=g1(this.box.x,this.box.x.add(1.5),f).mul(g1(this.box.y.add(1.5),this.box.y,f)).mul(g1(this.box.w,this.box.z,d)).toVar(),m=o1(([e,t])=>{let i=f.add(c.x.sub(e)),a=e.sub(n.mul(1.1)),o=g1(0,1.8,i),s=g1(14,40,i),l=u(n0(a.mul(.12),t.mul(.15),r.mul(.2))).w.sub(.7),d=u(n0(a.mul(.42),t.mul(.45),r.mul(.42).add(.4))).w.sub(.7);return o.mul(l1(a1(1.55),a1(1.1),s).add(l.mul(1.5)).add(d.mul(.8)).add(g1(4,.8,i).mul(.35)))}),h=c.w.mul(g1(-6,-4,n.sub(c.x))).toVar(),g=m(c.x,c.y).mul(h).toVar(),_=h1(d.lessThan(m0),g.min(h0),g).toVar(),v=t0(m(c.x.add(.4),c.y).mul(h).sub(g),m(c.x,c.y.add(.4)).mul(h).sub(g)).div(.4).toVarying(`fpLean`),y=e1(`position`,`vec3`).add(this.offset).add(n0(0,_.sub(p.mul(h).mul(.9)),0)).toVar();t&&(s.positionNode=o1((e,t)=>(t.needsPreviousData()&&f1.assign(y),y))());let b=r0(c.x,c.y,f,h).toVarying(`fpAt`),x=c.z.toVarying(`fpDepth`),S=c.w.toVarying(`fpBlack`),C=n0(u1.mul(r0(l.x,0,l.y,0)).xz,l.z).toVarying(`fpRun`),w=p1.xz.sub(this.offset.xz),T=e1(`way`,`vec2`).toVarying(`fpWay`),E=a1(0).toVar(),D=a1(.05).toVar(),O=a1(1).toVar(),k=t0(0).toVar();return s.colorNode=o1(()=>{if(!t){let e=e0(new na(0,1)).onObjectUpdate(({object:e})=>e.parent?.userData.own??d0),t=b.x.add(e.x).toVar(),r=b.y.mul(e.y).toVar(),i=this.road.row(t),a=i.stone.mul(g1(-.05,.05,r.sub(i.sides.z))).mul(g1(-.05,.05,i.sides.w.sub(r)));b.x.greaterThan(-500).and(t.sub(n).abs().lessThan(75)).and(a.lessThan(.5)).discard()}let i=t1.sub(p1).toVar(),a=i.length().toVar(),s=i.y.div(a).abs().max(.02).toVar(),c=g1(26,5,a).toVar(),l=u(n0(w.mul(.21),r.mul(.07))).toVar(),d=u(n0(w.mul(.9).add(3.1),r.mul(.16))).toVar();k.assign(l.xy.mul(.0028).add(d.xy.mul(c).mul(.0035))),k.addAssign(function(e){let t=u_.xz,n=u_.sub(o_).length().toVar(),r=m_(0);for(let[e,i,a,o]of __){let s=m_(e,i),c=Math.PI*2,l=d_(t.dot(s).mul(a*c)).mul(s_(g_.moment.mul(o*c).add(a)));r=r.add(s.mul(l).mul(f_(130/a,500/a,n).oneMinus()))}return r.mul(g_.shake).mul(.035).mul(f_(.001,.009,l_(e)))}(x));let f=C.xy.length().toVar(),p=C.z.toVar(),m=e=>{let t=s1(r.div(1.6).add(e*.5)).toVar(),n=w.sub(C.xy.mul(t.mul(1.6))).add(e*7.3).toVar(),i=u(n0(n.mul(.62),r.mul(.11))).toVar(),a=u(n0(n.yx.mul(.93).add(.37),r.mul(.13).add(.4))).toVar(),o=u(n0(n.mul(3.1),r.mul(.7))).toVar(),s=t.sub(.5).abs().mul(2).oneMinus();return r0(i.xy.mul(.5).add(o.xy.mul(.5)),g1(.42,.72,sr(i.w,a.w,o.w).sub(p.oneMinus().mul(.62))),o.w).mul(s)},h=m(0).add(m(1)).toVar();if(k.addAssign(h.xy.mul(f.mul(.03).add(p.mul(.07)).min(.14))),E.assign(h.z.mul(g1(.02,.3,p))),e){let t=e.at().toVar();k.addAssign(t.xy),E.assign(c1(E,t.z.mul(.85)))}let g=(t?g1(-.2,.7,b.z).mul(b.w):a1(0)).toVar(),_=g1(.5,.85,h.w).toVar();if(t){let e=b.x.sub(n.mul(1.1)).toVar(),t=u(n0(e.mul(.17),b.y.mul(.2),r.mul(.2))).toVar(),i=u(n0(e.mul(.5),b.y.mul(.55),r.mul(.34))).toVar(),a=u(n0(e.mul(.44).add(.3),b.y.mul(.71),r.mul(.4).add(.6))).toVar(),o=u(n0(e.mul(2.3),b.y.mul(2.5),r.mul(.9))).toVar(),s=g1(5,.4,b.z).add(g1(7.4,4.8,b.y.abs()).mul(.8)).toVar(),c=g1(.42,.8,sr(i.w,a.w,o.w).mul(.55).add(s.mul(.62)).add(t.w.sub(.72).mul(1.1)).add(o.w.sub(.7).mul(.5))).mul(g).toVar();k.assign(l1(k,(e=>t0(T.x.mul(e.x).sub(T.y.mul(e.y)),T.y.mul(e.x).add(T.x.mul(e.y))))(t0(v).add(i.xy.mul(.1)).add(o.xy.mul(.09))),g)),E.assign(c1(E.mul(g.oneMinus()),c)),_.assign(l1(_,g1(.5,.85,o.w),g))}let y=i1(x.mul(l1(a1(3.2),a1(9),S)).negate().div(_1(s.mul(s).oneMinus().div(1.77).oneMinus()))).mul(g.oneMinus()).mul(E.oneMinus()).toVar(),A=s.oneMinus().pow(5).mul(.98).add(.02);O.assign(y.mul(A.oneMinus()).oneMinus()),D.assign(l1(l1(a1(.045),a1(.09),g1(12,60,a)),a1(.16),g).add(f.mul(.015))),D.assign(l1(D,a1(.72),E));let j=l1(l1(n0(.05,.056,.041),n0(.0055,.006,.005),S),n0(.075,.064,.039),g).mul(y.oneMinus()),M=o?.sunVisibility?o.sunVisibility(p1):a1(1);return l1(j,l1(n0(.72,.65,.55),n0(.63,.6,.54),M).mul(l1(a1(.55),a1(1),_)),E)})(),s.opacityNode=r1(O,0,1),s.roughnessNode=D,s.metalnessNode=a1(0),s.iorNode=a1(1.33),s.normalNode=n1.mul(r0(d1(n0(k.x.negate(),1,k.y.negate())),0)).xyz,s}update(e){let t=e.chunks,{at:n,hall:r,spills:i,cascades:a}=this,o=e.originOffset,s=new Map;for(let e of t){let t=pt(e);t&&s.set(t.from,t)}let c=t[0]?.startDistance??0,l=t.at(-1),u=l?l.startDistance+l.length:0,d=[...s.values()].flatMap(t=>ht(e.path.legs??[],t,c,u,e.atmosphere.sunDirection).map(e=>({leg:e,stay:t}))),f=d.map(({leg:e})=>`${e.from.toFixed(1)}-${e.to.toFixed(1)}`).join();r&&f!==this.built&&(this.built=f,s0(r.geometry,d.flatMap(({leg:t,stay:r})=>function(e,t,n){let r=e.came?e.from+z.half:e.from+z.gate,i=Math.min(e.turn?e.to+z.half:e.to-z.gate,e.from+400);if(i-r<1)return[];let a=Math.max(e.from+5,t.from),o=n(a),s=Math.max(2,Math.ceil((i-r)/p0)+1),c=(i-r)/(s-1),l=(t,n)=>{if(!e.turn||Math.sign(n)!==e.turn)return t;let r=Math.min(1,Math.max(0,(t-e.to+8)/4));return t+Math.max(0,e.to+Math.abs(n)-1.9-t)*r*r*(3-2*r)};return[-1,1].map(e=>({rows:s,columns:f0.length,at:(t,n)=>((e,t)=>[o.x+o.rx*t+o.rz*(e-a),z.water,o.z+o.rz*t-o.rx*(e-a)])(r+t*c,e*f0[e>0?n:f0.length-1-n]),who:(t,n)=>{let i=e*f0[e>0?n:f0.length-1-n];return[l(r+t*c,i),i,3,1]},way:()=>[o.rz,-o.rx]}))}(t,r,t=>(e.path.frameAt(t,n),{x:n.position.x-o.x,z:n.position.z-o.z,rx:n.right.x,rz:n.right.z})))),r.visible=d.length>0);let p=a_(e),h=p.map(e=>`${e.seed}/${e.x.toFixed(1)}/${e.z.toFixed(1)}`).join();if(h!==this.ended&&(this.ended=h,this.ends.geometry.dispose(),this.ends.geometry=hg(p.length?p:[u0])),!i)return;let g=(e.path.stretches??[]).filter(e=>e.district===`steppedCourt`&&e.start<u+40&&e.end>c-40);this.courts.forEach((t,r)=>{let i=g.find(e=>Math.floor(e.start/B.length)%2===r),s=i?`${i.start}/${i.seed}/${i.turn}`:``;s!==t.key&&(t.key=s,t.at.visible=!!i,i&&(e.path.frameAt(i.start+20,n),t.start=i.start,t.turn=i.turn,t.at.scale.set(i.turn,1,1),t.at.userData.own.set(i.start,i.turn),t.at.userData.place=new m(n.position.x-o.x,n.position.y-o.y,n.position.z-o.z-(B.corner-20)),function(e){let t=Math.imul(e|0,374761393)+668265263;t=Math.imul(t^t>>>13,0x41c64e6d),t=Math.imul(t^t>>>16,0x5bd1e995);let n=[1,3,5][Math.floor(((t^t>>>15)>>>0)/4294967296*3)];return on.map((e,t)=>t===n?.35:1)}(i.seed).forEach((e,t)=>{a.flow[t]=e})))});let _=[],v=[];this.pours.length=0;for(let r of t)for(let t of r.hazards){let r=this.courts.find(e=>e.key&&t.start>e.start&&t.start<e.start+B.length);if(t.kind!==`waterfall`&&!(r&&t.kind===`gap`))continue;v.push(`${t.id}`);let i=(t.lateralMax-t.lateralMin)*B.half,a=(t.lateralMax+t.lateralMin)/2*B.half,s=(r,a,s,c,l)=>{e.path.frameAt(r,n),_.push({x:n.position.x-o.x+n.right.x*a,y:n.position.y-o.y+s,z:n.position.z-o.z+n.right.z*a,outX:n.tangent.x*c,outZ:n.tangent.z*c,wide:i,drop:2.8,speed:.8,shells:1,id:7,seed:t.id%61+60,bare:t.kind===`gap`,...l})};t.kind===`gap`?(s(t.start,a,B.road,1,{}),s(t.end,a,B.road,-1,{seed:t.id%61+130})):(s((t.start+t.end)/2+.55,a,c0,-1,{drop:c0-(r?B.road:0),speed:.5,shells:3}),this.pours.push({x:_.at(-1).x-n.tangent.x*.55,z:_.at(-1).z-n.tangent.z*.55,halfX:Math.abs(n.right.x)>.5?i/2:.65,halfZ:Math.abs(n.right.x)>.5?.65:i/2,push:.1,foam:1}))}let y=v.join();y!==this.spilt&&(this.spilt=y,i.visible=_.length>0,_.length&&(i.geometry.dispose(),i.geometry=hg(_)))}pours=[];spilt=``;render(e,t,n){this.update(e);let r=e.originOffset,i=e.runner.distance;this.offset.value.copy(r),this.front.value=t,this.clock.value=n%4096,this.cascades.render(n),this.ends.position.copy(r),this.spills?.position.copy(r),this.shallow=!1;for(let e of this.courts)e.key&&(e.at.position.copy(e.at.userData.place).add(r),i>e.start&&i<e.start+B.length&&(this.shallow=!0))}depthAt(e,t,n){let r=e.runner.distance,i=this.courts.find(e=>e.key&&r>e.start&&r<e.start+B.length);return i?(e.path.project(this.point.set(t+e.originOffset.x,0,n+e.originOffset.z),r,this.found),pn(this.found.distance-i.start,this.found.lateral)):0}point=new m;found={distance:0,lateral:0};forget(){this.built=this.spilt=this.ended=`?`;for(let e of this.courts)e.key=`?`}dispose(){this.all.removeFromParent(),this.all.traverse(e=>{e instanceof R&&(e.geometry.dispose(),e.material.dispose())})}},_0=`
struct Spot { at: vec2f, half: vec2f, push: f32, foam: f32, kind: f32, share: f32 }
struct R {
  corner: vec2f, h: f32, time: f32,
  shift: vec2i, n: i32, count: i32,
  wave: f32, damp: f32, fade: f32, step: f32,
  spare: vec4f,
  spots: array<Spot, 24>,
}
@group(0) @binding(0) var<uniform> r: R;
@group(0) @binding(1) var old: texture_2d<f32>;
@group(0) @binding(2) var made: texture_storage_2d<rgba16float, write>;
fn at(c: vec2i) -> vec4f {
  let q = c + r.shift;
  if (any(q < vec2i(0)) || any(q >= vec2i(r.n))) { return vec4f(0.0); }
  return textureLoad(old, q, 0);
}
fn hash(p: vec3f) -> f32 { return fract(sin(dot(p, vec3f(12.9898, 78.233, 37.719))) * 43758.5453); }
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let c = vec2i(id.xy);
  if (c.x >= r.n || c.y >= r.n) { return; }
  // x height above the level, y how fast it rises (per step), z foam
  var m = at(c);
  let e = at(c + vec2i(1, 0)); let w = at(c - vec2i(1, 0)); let s = at(c + vec2i(0, 1)); let n = at(c - vec2i(0, 1));
  let lap = e.x + w.x + s.x + n.x - 4.0 * m.x;
  m.y = (m.y + r.wave * lap) * r.damp;
  m.x = m.x + m.y + lap * 0.03;
  m.z = mix(m.z, (e.z + w.z + s.z + n.z) * 0.25, 0.12) * r.fade;
  let p = r.corner + (vec2f(c) + 0.5) * r.h;
  for (var k = 0; k < r.count; k++) {
    let q = r.spots[k];
    let d = (p - q.at) / q.half;
    if (q.kind < 0.5) {
      // A foot: the water makes room and stands up round it.
      let l = length(d);
      let in1 = smoothstep(1.0, 0.55, l); let rim = smoothstep(0.7, 1.05, l) * smoothstep(1.7, 1.15, l);
      m.x = mix(m.x, q.push, in1 * q.share) - q.push * 0.55 * rim * q.share;
      m.y *= 1.0 - in1 * q.share;
      m.z = max(m.z, q.foam * (in1 * 0.5 + rim) * step(0.35, hash(vec3f(vec2f(c) * 0.37, r.step))));
    } else {
      // Falling water: lumps that strike here and there, all the time.
      let inside = smoothstep(1.0, 0.75, abs(d.x)) * smoothstep(1.0, 0.6, abs(d.y));
      if (inside > 0.0) {
        let g = floor(p / 0.17);
        let hit = step(0.93, hash(vec3f(g, r.step)));
        m.x += q.push * (hash(vec3f(g, r.step + 0.5)) - 0.4) * hit * inside;
        m.z = max(m.z, q.foam * inside * (0.5 + 0.5 * hash(vec3f(vec2f(c), r.step))));
      }
    }
  }
  let rim = vec2f(min(c, vec2i(r.n - 1) - c)) / 10.0;
  m = vec4f(clamp(m.x, -0.075, 0.12), clamp(m.y, -0.05, 0.05), min(m.z, 1.0), 0.0) * clamp(min(rim.x, rim.y), 0.0, 1.0);
  textureStore(made, c, m);
}`,{float:ev,positionWorld:tv,smoothstep:nv,texture:rv,uniform:iv,vec2:av,vec3:ov}=H,sv=256,cv=.03,lv=sv*cv,uv=1/60,dv=1,fv=class{depthAt;texture=new ie(sv,sv);corner=iv(new na(1e6,1e6));data=new ArrayBuffer(832);f=new Float32Array(this.data);i=new Int32Array(this.data);kit;uniforms;pass=null;next;now;low={x:NaN,z:NaN};spots=[];planted=new Map;way=new m;owed=0;step=0;awake=!1;constructor(e,t,n){this.depthAt=n;let r=this.kit=new ir(e),{texture:i}=this;i.name=`flood ripples`,i.format=P,i.type=f,i.minFilter=i.magFilter=D,i.generateMipmaps=!1,this.now=r.texture(i),this.next=r.device.createTexture({label:`flood ripples next`,size:[sv,sv],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC}),this.uniforms=r.device.createBuffer({label:`flood ripples`,size:832,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t.events.on(`footContact`,({foot:e,position:n,force:r})=>{let i=n.x-t.originOffset.x,a=n.z-t.originOffset.z,o=this.depthAt(i,a);o<.02||(this.planted.set(e,{x:i,z:a,since:0,depth:o}),this.spot(i,a,.13,-Math.min(o*.8,.05)*Math.min(1.3,.6+.2*r),.55,1))}),t.events.on(`footLift`,({foot:e,position:n})=>{if(!this.planted.delete(e))return;let r=n.x-t.originOffset.x,i=n.z-t.originOffset.z;this.spot(r,i,.12,-.03,.3,.8)})}async build(){this.pass=await this.kit.pass(`ripples`,_0,{buffer:this.uniforms,bytes:832},[this.now.createView(),this.next.createView()])}spot(e,t,n,r,i,a){this.spots.length<16&&this.spots.push([e,t,n,n*1.25,r,i,0,a])}update(e,t,n,r){if(!this.pass)return;if(!t&&!this.awake){this.spots.length=0;return}let{f:i,i:a,kit:o,low:s}=this,c=e.originOffset,{position:l,velocity:u}=e.runner;for(this.owed=Math.min(this.owed+r,3*uv);this.owed>=.016665666666666665;){this.owed-=uv,this.way.copy(u).setY(0),this.way.lengthSq()>1?this.way.normalize():this.way.set(0,0,0);let e=Math.round((l.x-c.x-this.way.x*dv)/cv-sv/2),t=Math.round((l.z-c.z-this.way.z*dv)/cv-sv/2),r=!this.awake||!(Math.abs(e-s.x)<sv&&Math.abs(t-s.z)<sv);i.set([e*cv,t*cv,cv,this.step*uv]),a.set([r?sv:e-s.x,r?sv:t-s.z,sv],4),s.x=e,s.z=t,this.awake=!0,i.set([(.94*uv/cv)**2,.982,.965,this.step++%1024],8);let d=0,f=e=>{d<24&&i.set(e,16+8*d++)};for(let e of this.spots)f(e);this.spots.length=0;for(let e of this.planted.values())e.since+=uv,e.since<.3&&f([e.x,e.z,.07,.1,-Math.min(e.depth,.06),0,0,.5]);for(let e of n)f([e.x,e.z,e.halfX,e.halfZ,e.push,e.foam,1,1]);a[7]=d,o.device.queue.writeBuffer(this.uniforms,0,this.data);let p=o.device.createCommandEncoder({label:`flood ripples`}),m=p.beginComputePass({label:`ripples`});this.pass.run(m,0,sv/8,sv/8),m.end(),p.copyTextureToTexture({texture:this.next},{texture:this.now},[sv,sv]),o.device.queue.submit([p.finish()])}t||(this.awake=!1),this.corner.value.set(s.x*cv+c.x,s.z*cv+c.z)}forget(){this.awake=!1,this.spots.length=0,this.planted.clear(),this.corner.value.set(1e6,1e6)}at=()=>{let e=tv.xz.sub(this.corner).div(lv).toVar(),t=1/sv,n=(t,n)=>rv(this.texture,e.add(av(t,n))).level(0),r=nv(0,.02,e.x.min(e.y).min(e.x.oneMinus()).min(e.y.oneMinus()));return ov(av(n(t,0).x.sub(n(-.00390625,0).x),n(0,t).x.sub(n(0,-.00390625).x)).div(2*cv),n(0,0).z).mul(r).mul(ev(1))};dispose(){this.texture.dispose(),this.next.destroy(),this.uniforms.destroy(),this.kit.dispose()}},pv=200,mv=121,hv=e=>{if(!e)return-.2;let t=e/199,n=t-.4;return n<0?1.6*(t/.4)**2:1.6+8*n+645*n**4},gv=class{noise;mesh;rows=new Float32Array(1600);rowTexture=new p(this.rows,pv,2,P,ai);surges=Array.from({length:10},()=>new re);front=O(0);clock=O(0);squeeze=O(0);run=O(0);clear=O(0);at={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0};constructor(e,t){this.noise=e;let{rowTexture:n}=this;n.minFilter=n.magFilter=k;let r=new s,i=new Float32Array(72600),a=[];for(let e=0;e<pv;e++)for(let t=0;t<mv;t++){let n=(e*mv+t)*3;if(i[n]=t/120*2-1,i[n+1]=hv(e),i[n+2]=e,e+1<pv&&t+1<mv){let n=e*mv+t,r=n+1,i=n+mv,o=i+1;a.push(n,r,i,r,o,i)}}r.setAttribute(`position`,new x(i,3)),r.setIndex(a),this.mesh=new R(r,this.material(e,t)),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.name=`floodSheet`}material(e,t){let n=or(e,.1),{front:r,clock:s,rowTexture:c}=this,l=de(this.surges,`vec4`),f=g(([e,t,i])=>{let o=v(A(7.6),A(4.1),i),c=e.mul(o).toVar(),f=t.max(0).toVar(),p=r.sub(t),m=f.div(f.add(1.9)).pow(.65).mul(7.9).sub(u(13,34,f).mul(1.2)).toVar(),h=u(.4,3,f).toVar();m.addAssign(((e,t,n)=>T(e.mul(1.13).add(n.mul(1.7)).add(T(t.mul(.61).sub(n.mul(.9))).mul(1.3))).mul(.5).add(T(e.mul(2.21).sub(n.mul(2.3)).add(t.mul(.83))).mul(.3)).add(T(t.mul(1.37).add(e.mul(.47)).add(n.mul(1.1))).mul(.35)))(c,p,s).mul(.55).mul(h)),C(10,({i:e})=>{let n=l.element(e),r=c.sub(n.x).div(n.y),i=t.sub(n.z).div(1.7);m.addAssign(n.w.mul(se(r.mul(r).negate().sub(i.mul(i)))).mul(h))}),m.mulAssign(i.mul(.38).add(1));let g=d(c,m.sub(s.mul(1.5)),p.sub(s.mul(2.4))),_=g.mul(.15).toVar(),y=n(_).w.add(n(_.add(.07)).w).add(n(_.sub(.06)).w).div(3).sub(.6).mul(3).add(n(g.mul(.3).add(.31)).w.sub(.6).mul(.5)).toVar(),x=n(g.mul(.42).add(.17)).w.sub(.6).toVar();m.addAssign(y.add(x).mul(.5).mul(h));let w=y.add(x.mul(.24)).toVar(),E=T(c.mul(1.9).add(m.mul(.9)).add(s.mul(2.1))).mul(b(c.mul(.8).sub(m.mul(.7)).sub(s.mul(1.3)))).add(1).mul(.2),D=t.add(E.sub(w.add(.35).mul(.3).mul(u(.5,3,m))).sub(w.add(.6).mul(.5).mul(u(0,1.6,m).oneMinus())).mul(u(16,6,t))),O=c.abs().sub(3.4).toVar(),k=A(1).sub(i),j=te(O.add(y.mul(.5).add(x).mul(1.6).mul(u(3,.8,O))),0,9).mul(k).toVar(),M=j.mul(j).mul(.95).add(u(3.5,4.1,O.mul(k)).mul(60));return S(c,te(m,0,12).sub(M).add(a(t.lessThan(0),A(-.6),A(0))),D,y.add(x.mul(.8)))}),p=g(([e,t])=>{let n=E(c,o(ee(t),0)),r=E(c,o(ee(t),1)),i=d(r.x,0,r.z),a=d(r.z.negate(),0,r.x),s=te(e.x,n.w.negate(),r.w);return n.xyz.add(i.mul(s)).add(d(0,e.y,0)).add(a.mul(e.z))}),m=new ue({roughness:.55,metalness:0});m.name=`floodSheet`,m.side=2;let h=le(`position`,`vec3`),_=f(h.x,h.y,this.squeeze).toVar(),y=f(h.x.add(.12/7),h.y,this.squeeze).toVar(),x=f(h.x,h.y.add(.12),this.squeeze).toVar(),w=p(d(_.x,_.y,_.z.sub(h.y)),h.z).toVar();m.positionNode=g((e,t)=>{if(t.needsPreviousData()){let e=E(c,o(ee(h.z),1));pe.assign(w.sub(d(e.z,0,e.x.negate()).mul(this.run)))}return w})();let D=ne(i(x.sub(_).xyz,y.sub(_).xyz)),O=g(()=>{let e=E(c,o(ee(h.z),1));return ne(d(e.x,0,e.z).mul(D.x).add(d(0,D.y,0)).add(d(e.z.negate(),0,e.x).mul(D.z)))})().toVarying(`floodNormal`),k=d(_.x,_.y.add(s.mul(1.6)),_.z.negate().sub(r.mul(.2))).toVarying(`floodSpot`),j=_.y.toVarying(`floodHeight`),N=_.w.toVarying(`floodFold`),P=e=>e.w.sub(.6),F=n(k.mul(.19)).toVar(),re=F.xyz.mul(.1).toVar(),I=P(F).mul(.9).toVar(),ie=n(k.mul(d(.5,.36,.42)).add(re).add(d(0,0,.3))).toVar(),ae=n(d(k.x.mul(1.25).add(I),k.y.add(s.mul(4)).mul(.32).add(.1),k.z.mul(.55).add(I))).toVar(),L=n(d(k.x.mul(3.7).add(I.mul(2)),k.y.add(s.mul(3)).mul(.75).add(.2),k.z.mul(1.6))).toVar(),oe=ta.sub(ce).length().toVar(),R=u(1.8,.1,j.add(P(F).mul(1.6)).add(P(ae).mul(1.2))).toVar(),fe=u(4.2,6.6,j.add(P(F).mul(2.5)).add(P(ae).mul(3))).toVar(),me=P(F).mul(1.2).add(P(ie).mul(.6)).toVar(),he=u(.25,.85,P(ie).sub(.02).abs().mul(-9).add(1).add(P(L).mul(1.1))).mul(u(.07,.37,me.add(R.mul(.12)))).mul(.42),ge=u(0,.36,P(ae).mul(1.05).add(P(L).mul(.95)).add(P(F).add(P(ie).mul(.4)).mul(1.2)).add(fe.mul(.25)).add(R.mul(.4)).sub(.14)).mul(fe.max(R).mul(.18).add(.72)),_e=te(ge.max(he),0,1).toVar(),et=n(d(k.x.mul(.13),k.y.mul(.1),s.mul(.09))).w.sub(.3).toVar(),tt=te(u(2.6,.1,j).mul(.12).add(u(2.8,7.5,j).mul(.25)).add(u(2.6,4.4,k.x.abs()).mul(u(.3,2.5,j)).mul(.3)).mul(u(.02,.6,et).mul(1.05).add(.1)),0,.72).mul(u(4,11,oe)).toVar(),nt=F.xyz.mul(.05).add(ie.xyz.mul(.045)).add(ae.xyz.mul(.03)).add(L.xyz.mul(_e.mul(.05).add(.006)));m.normalNode=M(ne(O.sub(nt)));let rt=v(d(.044,.03,.016),d(.121,.084,.047),te(me.add(.25).add(u(1.5,5.2,j).mul(.25)),0,1)).toVar(),it=v(A(.35),A(1.1),u(-.7,.4,N)).toVar(),at=v(rt,d(.63,.585,.51),_e).mul(v(A(1),te(P(L).mul(1.3).add(P(ae).mul(.7)).add(.85),.35,1.2),_e)),ot=P(ae).add(P(L).mul(.7)).toVar(),st=v(A(7.6),A(4.1),this.squeeze).sub(k.x.abs());m.maskNode=ne(O).dot(ne(ce.sub(ta))).abs().greaterThan(te(ot.mul(.9).add(.16),0,.5)).and(st.greaterThan(ot.mul(1.45).add(.45))).and(this.clear.lessThan(.01).or(oe.greaterThan(this.clear.add(ot.mul(.9))))),m.receivedShadowPositionNode=ta.add(d(P(ie),P(ae),P(F)).mul(2.4)),m.receivedShadowNode=(e=>e.mul(.6).add(.4)),m.colorNode=at.mul(it).mul(tt.oneMinus()),m.roughnessNode=v(v(A(.5),A(.85),_e),A(.9),tt);let ct=t?.sunVisibility?t.sunVisibility(ta):A(1),lt=t?.irradiance?t.irradiance(ta,d(0,1,0)):d(.72,.88,1.12);return m.aoNode=v(A(.35),A(1),_e.max(tt)),m.emissiveNode=lt.mul(d(.27,.245,.21)).add((t?.sunColor??d(7.8,5.7,4.1)).mul(ct).mul(.05)).mul(tt).add(lt.mul(rt).mul(it).mul(_e.oneMinus()).mul(tt.oneMinus()).mul(v(A(1.2),A(.3),ct))),m}render(e,t,n,r,i){let{rows:a,at:o}=this;for(let t=0;t<pv;t++){let r=n-hv(t);e.path.frameAt(r,o);let i=t*4,s=i+800;a[i]=o.position.x,a[i+1]=o.position.y,a[i+2]=o.position.z;let c=20,l=20;for(let t of e.chunks){let e=t.junction;!e||r<e.arcStart-.5||r>e.arcEnd+.5||(e.side===`right`?l=e.radius-.3:c=e.radius-.3)}a[i+3]=c,a[s]=o.right.x,a[s+2]=o.right.z,a[s+3]=l}this.rowTexture.needsUpdate=!0,t.surges.forEach((e,t)=>this.surges[t].set(e.x,e.width,e.back,ot(e))),this.front.value=n,this.clock.value=r,this.squeeze.value=t.squeeze,this.run.value=t.speed*i}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.noise.dispose(),this.rowTexture.dispose()}},_v=`
fn floodTurns(time: f32, life: f32) -> vec2f {
  let w = 1.0 - abs(2.0 * vec2f(fract(time / life), fract(time / life + 0.5)) - 1.0);
  return w / (w.x + w.y);
}
/**
 * Where a piece of water lies in the pattern. Two numbers: metres across the stream, and one length for the way it runs, forwards on the flat, down on a
 * face. What lies on the water is drawn out along that way and slides along it, \`pour\` metres so far: water that comes down over a wall is faster than
 * the wall. The strands braid: they run together and apart. d: the way of the front, x and z. went: how far the water has come since the pattern was
 * laid down. Sideways only a part of it counts: the fluid knows it cell by cell, and strands that follow all of it get a kink at every cell, like the grain of wood.
 */
fn floodLie(p: vec3f, went: vec3f, d: vec2f, pour: f32, roll: f32) -> vec2f {
  let o = p - went; let s = o.x * d.x + o.z * d.y - o.y - mix(floodLift(p.y), 4.0 * p.y, roll); let q = p - went * 0.25; let x = q.z * d.x - q.x * d.y;
  return vec2f(x + 0.13 * sin(s * 0.9 + x * 2.1) + (0.07 * sin(s * 2.3 - x * 4.3 + 1.7) + 0.03 * sin(s * 5.9 + x * 9.1)) * (1.0 - 0.4 * roll), s - pour);
}
/**
 * Close by water is seen as strands that slide down the face, further off as rolling lobes of foam, and from far away as one streaked mass again. How much of the
 * middle one. high: half the height of the picture in metres at that place, 1.5 to 2.1 is 5.5 to 8 m with the lens of the look-back. The change is quick, for halfway
 * the relief is gone and what is left is combed lines, like bark.
 */
fn floodRoll(high: f32) -> f32 { return smoothstep(1.5, 2.1, high) * (1.0 - smoothstep(8.0, 12.2, high)); }
/**
 * x: floodRoll, y: right behind her, less than 6 m from the lens (t metres, so a long lens does not count). There strands all over the wall read as fur or wood (ORCH,
 * 25 December, 20:12): what says water so near is dark smooth water that mirrors, and few large patches of foam with a hard edge where it breaks.
 */
fn floodSeen(t: f32, tanY: f32) -> vec2f { let near = smoothstep(36.0, 24.0, t); return vec2f(max(floodRoll(t * tanY), near), near); }
/** So much more or less air counts there: foam lies along the foot, on what stands out and thins, and only in patches on the face. */
fn floodNear(y: f32, body: f32) -> f32 { return mix(-0.34, 0.12, max(smoothstep(0.9, 0.2, y), smoothstep(0.85, 0.45, body))); }
/**
 * Low down the water falls: what lies on it is drawn out downwards. The higher up, the more it is thrown forwards, and the pattern turns with it. Without this the
 * crest is drawn out along the way it faces, up and forwards, and stands in spikes like ice. floodRise: how much steeper, floodLift: the same added up.
 */
fn floodRise(y: f32) -> f32 { return 2.5 * smoothstep(4.0, 7.0, y); }
fn floodLift(y: f32) -> f32 { let q = clamp((y - 4.0) / 3.0, 0.0, 1.0); return 2.5 * (3.0 * q * q * q * (1.0 - 0.5 * q) + max(0.0, y - 7.0)); }
/** The same for a face that looks sideways: there the way across is up. */
fn floodLean(p: vec3f, went: vec3f, d: vec2f, pour: f32, roll: f32) -> vec2f {
  let o = p - went; let s = (o.x * d.x + o.z * d.y) * 0.8 - o.y * 0.6 - mix(floodLift(p.y), 4.0 * p.y, roll); let q = p - went * 0.25; let x = (q.x * d.x + q.z * d.y) * 0.6 + q.y * 0.8;
  return vec2f(x + 0.13 * sin(s * 0.9 + x * 2.1) + (0.07 * sin(s * 2.3 - x * 4.3 + 1.7) + 0.03 * sin(s * 5.9 + x * 9.1)) * (1.0 - 0.4 * roll), s - pour);
}
/** From there into the billows. short: 1 is seven times as long as wide, 7 is as long as wide. Going across goes on through all of the pattern, or the same few strands would come again like the teeth of a comb. */
fn floodAt(l: vec2f, short: f32) -> vec3f { return vec3f(l.x, 0.382 * l.x + 0.13 * short * l.y, 0.273 * l.x - 0.075 * short * l.y); }
/** A slope in the billows back to a slope in the world. */
fn floodSlope(g: vec3f, d: vec2f, short: f32) -> vec3f {
  let across = g.x + 0.382 * g.y + 0.273 * g.z; let along = (0.13 * g.y - 0.075 * g.z) * short;
  return vec3f(along * d.x - across * d.y, -along, along * d.y + across * d.x);
}
/** The foam at one place, 0 or 1 with a quick step between: how much air is in the water, torn along its rim by the billows that ride on it. */
fn floodFoam(air: f32, n: f32, at: f32, edge: f32) -> f32 { return smoothstep(at - edge, at + edge, air + n * 0.45); }
/**
 * A river in flood is brown: seen from the middle distance the body of the wave is whole water, and foam lies only where it breaks, along the foot, where it thins
 * out to a crest or a sheet, and in torn strands between. So much more air counts there, and so much less on the body. y: above the road, body: how full of water.
 */
fn floodBreaks(roll: f32, y: f32, body: f32) -> f32 { return roll * mix(-0.40, 0.05, max(max(smoothstep(1.7, 0.5, y), smoothstep(0.95, 0.55, body)), 0.50 * smoothstep(2.6, 4.8, y))) + roll * 0.22 * smoothstep(4.2, 6.2, y); }
/** Water below the road is falling, and falling water beats air into itself: this much more of it. */
fn floodFall(y: f32) -> f32 { return 0.6 * smoothstep(-0.25, -1.3, y); }
/**
 * rough: strength of the three sizes of billows, and how full counts as water. Gives: xyz slope, w above 0 inside the water.
 * detail 0: the large forms only, 0.5: and the small ones, 1: everything.
 * Water has sharp ridges with round hollows between them. Turned over, the same billows are round tops with sharp creases: stone, moss, cauliflower.
 * Only foam is rough. Whole water keeps nothing finer than the fluid itself, that is what makes it mirror and what says "water".
 */
fn floodShape(p: vec3f, detail: f32, rough: vec4f, more: vec4f, extent: vec3f, base: vec3f, w: vec2f, lie: vec4f, pour: f32, seen: vec2f, volA: texture_3d<f32>, volB: texture_3d<f32>, noise: texture_3d<f32>, near: sampler, tiled: sampler) -> vec4f {
  let roll = seen.x; let close = seen.y; let k1 = 1.0; let k2 = 1.6; let k3 = 2.6;
  let q = p / extent;
  var a = textureSampleLevel(volA, near, q, 0.0);
  // Towards the sides of the box the water sinks under the lake that follows it, and what falls through a hole in the road tears before
  // its floor, or a flat cut would show.
  a.w -= 1.1 * smoothstep(1.5, 0.1, min(p.y, min(min(p.x, extent.x - p.x), min(p.z, extent.z - p.z))));
  if (a.w < 0.03) { return vec4f(0.0, 0.0, 0.0, -0.5); }
  let lone = smoothstep(0.06, 0.4, a.w) * mix(1.0, 0.45, smoothstep(0.75, 1.15, a.w));
  // Even the highest billow does not reach here.
  if (a.w + 0.55 * rough.x * lone < rough.w) { return vec4f(0.0, 0.0, 0.0, a.w + 0.55 * rough.x * lone - rough.w - 0.03); }
  var b = textureSampleLevel(volB, near, q, 0.0);
  b.w += floodFall(p.y + base.y);
  let one = floodLie(p + base, a.xyz, lie.xy, pour, roll); let two = floodLie(p + base, b.xyz, lie.zw, pour, roll);
  let keep = 1.0 / sqrt(dot(w, w)); let d = select(lie.zw, lie.xy, w.x > w.y);
  var n = textureSampleLevel(noise, tiled, floodAt(one, k1) * 0.47, 0.0) * w.x + textureSampleLevel(noise, tiled, floodAt(two, k1) * 0.47 + 0.37, 0.0) * w.y;
  // Rolling foam seen from further off is lobes with dark creases between, not ridges.
  // And the whole water between it keeps only its large forms, or it is wool.
  let turn = 1.0 - 2.0 * roll; let still = more.x * (1.0 - 0.85 * roll) * (1.0 - 0.6 * close);
  n = vec4f(-n.xyz, 0.7 - n.w) * keep * turn;
  // To the left and right the box ends in the middle of the water that runs beside the road. There it sinks and tears over some metres, or its wall is seen as the flat side of a slab.
  let aside = 0.5 * extent.x - abs((p.x - 0.5 * extent.x) * d.y - (p.z - 0.5 * extent.z) * d.x);
  let ends = smoothstep(4.5, 0.8, aside);
  let foam = floodFoam(b.w + floodBreaks(roll, p.y + base.y, a.w) + 0.5 * ends, n.w, more.z, more.w * 2.0); let up = vec3f(1.0, 1.0 + mix(floodRise(p.y + base.y), 4.0, roll), 1.0);
  var s = vec4f(floodSlope(n.xyz * 0.47, d, k1) * up, n.w) * rough.x * lone * mix(still, 1.0 - 0.6 * close, foam);
  s.w += a.w - rough.w - ends * (0.45 * smoothstep(-0.5, 2.5, p.y + base.y) + max(0.0, 0.9 * n.w + 0.1));
  // Where the water thins out it has no closed edge: it is torn along its run into sheets, threads and beads.
  let torn = smoothstep(0.95, 0.5, a.w) * smoothstep(0.25, 0.65, max(b.w, roll * (0.40 * smoothstep(2.4, 4.4, p.y + base.y) + 0.10 * smoothstep(4.2, 6.0, p.y + base.y))));
  // High up thrown water has nothing round it any more: it falls apart into drops, or scraps would hang in the air like rags on a line.
  s.w -= (0.11 + 0.22 * smoothstep(mix(4.2, 3.7, roll), mix(6.8, 6.0, roll), p.y + base.y)) * torn;
  if (detail > 0.25 && s.w > -0.2) {
    var m = textureSampleLevel(noise, tiled, floodAt(one, k2).zxy * 1.9, 0.0) * w.x + textureSampleLevel(noise, tiled, floodAt(two, k2).zxy * 1.9 + 0.61, 0.0) * w.y;
    m = vec4f(-m.yzx, 0.7 - m.w) * keep * turn;
    // Where foam is thin, holes open in it and what is left between them is a net of threads, as every tearing sheet of water does it.
    let web = smoothstep(0.62, 0.3, a.w) * more.y;
    s += vec4f(floodSlope(m.xyz * 1.9, d, k2) * up, m.w) * rough.y * lone * mix(still * 0.35, 1.0 - 0.7 * close, foam) * (mix(1.0, 1.9, web) + 1.3 * torn);
    s.w -= web * 0.05 * foam;
    if (detail > 0.75 && foam > 0.02) {
      // Soft inside, torn at its rim.
      let rim = 0.3 + 2.8 * foam * (1.0 - foam);
      var g = textureSampleLevel(noise, tiled, floodAt(one, k3).yzx * 6.1, 0.0) * w.x + textureSampleLevel(noise, tiled, floodAt(two, k3).yzx * 6.1 + 0.23, 0.0) * w.y;
      g = vec4f(-g.zxy, 0.7 - g.w) * keep * turn;
      s += vec4f(floodSlope(g.xyz * 6.1, d, k3) * up, g.w) * rough.z * (1.0 - 0.6 * roll) * (1.0 - 0.7 * close) * lone * foam * (rim * mix(1.0, 1.8, web) + 4.0 * torn);
    }
  }
  return s;
}
`,ey=`
struct View {
  eye: vec3f, time: f32,
  right: vec3f, tanX: f32,
  up: vec3f, tanY: f32,
  ahead: vec3f, shiftX: f32,
  extent: vec3f, shiftY: f32,
  base: vec3f, cellSize: f32,
  sun: vec3f, width: f32,
  sunLight: vec3f, height: f32,
  skyLight: vec3f, slices: f32,
  fogWidth: f32, fogHeight: f32, a: f32, b: f32,
  rough: vec4f,
  life: f32, pour: f32, fog: f32, shade: f32,
  more: vec4f,
  lie: vec4f,
}
@group(0) @binding(0) var<uniform> v: View;
fn rayAt(at: vec2f) -> vec3f {
  let q = at * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return normalize(v.right * (q.x + v.shiftX) * v.tanX + v.up * (q.y + v.shiftY) * v.tanY + v.ahead);
}
fn across(ray: vec3f) -> vec2f {
  let t0 = -v.eye / ray; let t1 = (v.extent - v.eye) / ray;
  return vec2f(max(0.05, max(min(t0.x, t1.x), max(min(t0.y, t1.y), min(t0.z, t1.z)))), min(max(t0.x, t1.x), min(max(t0.y, t1.y), max(t0.z, t1.z))));
}
`,ty=ey+`
@group(0) @binding(1) var volA: texture_3d<f32>;
@group(0) @binding(2) var volB: texture_3d<f32>;
@group(0) @binding(3) var volN: texture_3d<f32>;
@group(0) @binding(4) var volF: texture_3d<f32>;
@group(0) @binding(5) var noise: texture_3d<f32>;
@group(0) @binding(6) var near: sampler;
@group(0) @binding(7) var tiled: sampler;
@group(0) @binding(8) var found2: texture_storage_2d<rgba16float, write>;
${_v}
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(v.width, v.height);
  if (f32(id.x) >= size.x || f32(id.y) >= size.y) { return; }
  let ray = rayAt((vec2f(id.xy) + 0.5) / size);
  let w = floodTurns(v.time, v.life);
  let ends = across(ray); let enter = ends.x; let exit = ends.y;
  if (enter >= exit) { textureStore(found2, id.xy, vec4f(-1.0, 1.0, 1.0, 1.0)); return; }
  let dither = fract(52.9829189 * fract(dot(vec2f(id.xy), vec2f(0.06711056, 0.00583715))));
  // Coarser water has no small shapes that a longer step could miss.
  let bold = max(1.0, v.cellSize / 0.2);
  var t = enter; var before = enter; var found = false; var last = -0.5; var hit = 0.5;
  for (var i = 0; i < 96; i++) {
    if (t > exit) { break; }
    let p = v.eye + ray * t;
    let away = textureSampleLevel(volF, near, p / v.extent, 0.0).x * v.cellSize * 2.0;
    if (away > v.cellSize * 3.2) { before = t; t += away - v.cellSize * 2.4; continue; }
    let s = floodShape(p, 0.5, v.rough, v.more, v.extent, v.base, w, v.lie, v.pour, floodSeen(t, v.tanY), volA, volB, noise, near, tiled).w;
    if (s > 0.0) { found = true; hit = s; break; }
    before = t; last = s;
    t += clamp(-s * 0.5, 0.045, 0.25) * (0.85 + 0.3 * dither) * bold;
  }
  if (!found) { textureStore(found2, id.xy, vec4f(-1.0, 1.0, 1.0, 1.0)); return; }
  // Where the line between the last dry and the first wet value crosses zero: two looks find what four halvings found.
  var lo = before; var hi = t; var dry = last; var wet = hit;
  for (var i = 0; i < 2; i++) {
    let mid = mix(lo, hi, clamp(dry / (dry - wet), 0.1, 0.9));
    let m = floodShape(v.eye + ray * mid, 0.5, v.rough, v.more, v.extent, v.base, w, v.lie, v.pour, floodSeen(t, v.tanY), volA, volB, noise, near, tiled).w;
    if (m > 0.0) { hi = mid; wet = m; } else { lo = mid; dry = m; }
  }
  let p = v.eye + ray * hi;
  let s = floodShape(p, 0.5, v.rough, v.more, v.extent, v.base, w, v.lie, v.pour, floodSeen(t, v.tanY), volA, volB, noise, near, tiled);
  let out = textureSampleLevel(volN, near, p / v.extent, 0.0);
  let n = normalize(out.xyz / (2.2 * v.cellSize) - s.xyz);
  var stop = 0.0; var open = 0.0;
  for (var i = 1; i < 4; i++) {
    let d = 0.045 * pow(2.2, f32(i)) * (0.8 + 0.4 * dither);
    stop += max(0.0, floodShape(p + n * 0.02 + v.sun * d, 0.0, v.rough, v.more, v.extent, v.base, w, v.lie, v.pour, floodSeen(t, v.tanY), volA, volB, noise, near, tiled).w) * d * 5.0;
  }
  for (var i = 1; i < 3; i++) {
    let d = 0.13 * f32(i * i);
    open += clamp(floodShape(p + n * d, 0.0, v.rough, v.more, v.extent, v.base, w, v.lie, v.pour, floodSeen(t, v.tanY), volA, volB, noise, near, tiled).w + 0.12, 0.0, 0.6) / f32(i);
  }
  // How little water is behind this point: a lip or a sheet lets the sun in from every side.
  let behind = textureSampleLevel(volA, near, (p + ray * 0.2) / v.extent, 0.0).w * 0.8 + textureSampleLevel(volA, near, (p + ray * 0.45) / v.extent, 0.0).w + textureSampleLevel(volA, near, (p + ray * 0.85) / v.extent, 0.0).w * 0.6;
  textureStore(found2, id.xy, vec4f(hi, exp(-stop * v.shade), exp(-open * 2.2), exp(-behind * 2.1)));
}`,ny=ey+`
@group(0) @binding(1) var volA: texture_3d<f32>;
@group(0) @binding(2) var volB: texture_3d<f32>;
@group(0) @binding(3) var volN: texture_3d<f32>;
@group(0) @binding(4) var volL: texture_3d<f32>;
@group(0) @binding(5) var noise: texture_3d<f32>;
@group(0) @binding(6) var near: sampler;
@group(0) @binding(7) var tiled: sampler;
@group(0) @binding(8) var made: texture_storage_3d<rgba16float, write>;
@compute @workgroup_size(8, 8) fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = vec2f(v.fogWidth, v.fogHeight); let slices = i32(v.slices);
  if (f32(id.x) >= size.x || f32(id.y) >= size.y) { return; }
  let ray = rayAt((vec2f(id.xy) + 0.5) / size);
  let ends = across(ray);
  var sum = vec3f(0.0); var clear = 1.0; var thick = 0.0;
  let long = max(0.0, ends.y - ends.x) / v.slices;
  let w1 = 1.0 - abs(2.0 * fract(v.time / v.life) - 1.0);
  let c = dot(ray, v.sun);
  // Most of the light leans forward, the rest has bounced from drop to drop and goes everywhere.
  // What reaches it in the shade has come off brown water and stone as much as from the sky.
  let dome = mix(v.skyLight, vec3f(dot(v.skyLight, vec3f(0.2126, 0.7152, 0.0722))) * vec3f(1.08, 1.0, 0.88), 0.75);
  let phase = 0.55 * 0.0398 / pow(1.5 - 1.4142 * c, 1.5) + 0.085;
  let turn1 = mat3x3f(0.893, 0.443, -0.078, -0.296, 0.708, 0.642, 0.339, -0.550, 0.763); let turn2 = mat3x3f(0.576, 0.348, -0.740, -0.576, 0.815, -0.065, 0.580, 0.464, 0.670);
  for (var k = 0; k < slices; k++) {
    if (long > 0.0 && clear > 0.01) {
      let p = v.eye + ray * (ends.x + (f32(k) + 0.5) * long); let q = p / v.extent;
      // Only what the air carries is mist (haze in wgsl.ts). What a cell holds of torn water must not make any here: it ends at the wall of the cell, and the cloud ended in square steps (R-A14-24).
      // Low down between the parapets it would hang before the water like a sheet of frosted glass, cut off straight by the walls: there it is only a breath.
      var m = textureSampleLevel(volN, near, q, 0.0).w * v.fog * mix(0.12, 1.0, smoothstep(1.0, 3.4, p.y + v.base.y));
      if (m > 0.004) {
        // Torn into veils and puffs by the same flow.
        // The billows are made on a square grid: each size is read turned another way, so that nothing in the cloud stands upright or lies level.
        let one = p + v.base - textureSampleLevel(volA, near, q, 0.0).xyz; let two = p + v.base - textureSampleLevel(volB, near, q, 0.0).xyz;
        let n = mix(textureSampleLevel(noise, tiled, turn1 * two * 0.33 + 0.37, 0.0).w, textureSampleLevel(noise, tiled, turn1 * one * 0.33, 0.0).w, w1);
        let e = mix(textureSampleLevel(noise, tiled, turn2 * two * 0.94 + 0.13, 0.0).w, textureSampleLevel(noise, tiled, turn2 * one * 0.94, 0.0).w, w1);
        m *= clamp((n - 0.52) * 6.0 + (e - 0.6) * 3.0, 0.0, 2.8) * mix(1.0, 0.4, smoothstep(4.5, 7.5, p.y + v.base.y));
        // Soft towards every side of the box: it has no walls.
        m *= smoothstep(0.0, 3.2, min(min(p.x, v.extent.x - p.x), min(p.z, v.extent.z - p.z)));
        // However hard the water beats against stone, half of it is always seen through its own mist.
        m = m * max(0.0, 1.0 - thick * thick * 2.8);
        // Its light comes from four places round about: the shadows of walls and branches would stand in it as bars with corners, but in mist they have no edge.
        let side = vec3f(-ray.z, 0.0, ray.x) * 0.75 / v.extent; let up = vec3f(0.0, 0.75, 0.0) / v.extent; let turn = select(-0.5, 0.5, (k & 1) == 0);
        let lit = 0.25 * (textureSampleLevel(volL, near, q + side + up * turn, 0.0) + textureSampleLevel(volL, near, q - side - up * turn, 0.0)
          + textureSampleLevel(volL, near, q + up - side * turn, 0.0) + textureSampleLevel(volL, near, q - up + side * turn, 0.0));
        // In the shade of a tower no sun stands in it: there it is grey on grey and only takes the water its edges.
        m *= mix(0.45, 1.0, lit.w);
        // With the sun behind the eye all of it is lit alike, a pale sheet before everything: there it is half as thick, and the water shows through.
        m *= mix(1.0, 0.45, smoothstep(0.1, 0.7, -c));
        // What stands between the lens and water a few steps away is only a breath, or the end of a run is seen through milk.
        m *= mix(0.3, 1.0, smoothstep(4.0, 9.0, length(p - v.eye)));
        thick += m * long;
        let light = v.sunLight * lit.w * (lit.x * phase + lit.z * 0.03) + dome * lit.y / 3.14159;
        let left = exp(-m * long);
        sum += clear * (1.0 - left) * light * vec3f(0.97, 0.94, 0.88);
        clear *= left;
      }
    }
    textureStore(made, vec3u(id.xy, u32(k)), vec4f(sum, clear));
  }
}`,ry=`
fn floodSurface(
  eye: vec3f, ray: vec3f, pixel: vec2f, rough: vec4f, more: vec4f, life: f32, extent: vec3f, base: vec3f, sun: vec3f, time: f32, cellSize: f32,
  found2: texture_2d<f32>, volA: texture_3d<f32>, volB: texture_3d<f32>, volN: texture_3d<f32>, volL: texture_3d<f32>, noise: texture_3d<f32>, near: sampler, tiled: sampler, runs: vec4f, lie: vec4f, pour: f32, tanY: f32
) -> mat4x4f {
  let nothing = mat4x4f(vec4f(0.0, 1.0, 0.0, -1.0), vec4f(0.0), vec4f(0.0), vec4f(0.0, 1.0, 0.0, 0.0));
  let w = floodTurns(time, life);
  // The four half-size answers round this pixel.
  let g = pixel * 0.5 - 0.5;
  let i0 = vec2i(floor(g)); let f = g - vec2f(i0);
  let top = vec2i(textureDimensions(found2)) - 1;
  var some: array<vec4f, 4>;
  var least = 1e9; var most = -1.0; var hits = 0;
  for (var k = 0; k < 4; k++) {
    some[k] = textureLoad(found2, clamp(i0 + vec2i(k & 1, k >> 1u), vec2i(0), top), 0);
    if (some[k].x > 0.0) { least = min(least, some[k].x); most = max(most, some[k].x); hits++; }
  }
  if (hits == 0) { return nothing; }
  var t: f32; var s: vec4f;
  if (hits == 4 && most - least < 0.5) {
    t = mix(mix(some[0].x, some[1].x, f.x), mix(some[2].x, some[3].x, f.x), f.y);
    s = floodShape(eye + ray * t, 1.0, rough, more, extent, base, w, lie, pour, floodSeen(t, tanY), volA, volB, noise, near, tiled);
  } else {
    // An edge: walk from the nearest answer until this ray meets water itself.
    t = least - 0.12;
    var ok = false; var before = t;
    for (var i = 0; i < 22; i++) {
      s = floodShape(eye + ray * t, 0.5, rough, more, extent, base, w, lie, pour, floodSeen(t, tanY), volA, volB, noise, near, tiled);
      if (s.w > 0.0) { ok = true; break; }
      before = t;
      t += clamp(-s.w * 0.5, 0.035, 0.2) * max(1.0, cellSize / 0.2);
      if (t > least + 0.35 && t < most - 0.12) { t = most - 0.12; }
      // Water further behind would have been found by one of the four: rays that go past an edge end here.
      if (t > most + 0.35) { break; }
    }
    if (!ok) {
      // Water all round and none found: the furthest answer, or a dark hole would open along every inner edge.
      if (hits < 4) { return nothing; }
      t = most; before = most - 0.05;
      s = floodShape(eye + ray * t, 1.0, rough, more, extent, base, w, lie, pour, floodSeen(t, tanY), volA, volB, noise, near, tiled);
    }
    for (var i = 0; i < 2; i++) {
      let mid = (before + t) * 0.5;
      let m = floodShape(eye + ray * mid, 1.0, rough, more, extent, base, w, lie, pour, floodSeen(t, tanY), volA, volB, noise, near, tiled);
      if (m.w > 0.0) { t = mid; s = m; } else { before = mid; }
    }
  }
  let out0 = textureSampleLevel(volN, near, (eye + ray * t) / extent, 0.0);
  let slope = s.xyz - out0.xyz / (2.2 * cellSize);
  if (hits == 4) { t += clamp(-s.w / max(0.5, dot(slope, ray)), -0.06, 0.06); }
  let p = eye + ray * t;
  let n = normalize(-slope);
  // Shade and creases from the half-size answers that lie on the same piece of water.
  var around = vec3f(0.0); var sum = 0.0;
  for (var k = 0; k < 4; k++) {
    let c = vec2f(f32(k & 1), f32(k >> 1u));
    let m = mix(vec2f(1.0) - f, f, c);
    let e = (m.x * m.y + 0.02) * exp(-abs(some[k].x - t) * 7.0) * step(0.0, some[k].x);
    around += some[k].yzw * e; sum += e;
  }
  around = select(vec3f(0.6, 0.6, 0.3), around / max(sum, 1e-6), sum > 1e-5);

  let q = p / extent;
  var air = textureSampleLevel(volB, near, q, 0.0);
  air.w += floodFall(p.y + base.y);
  let keep = 1.0 / sqrt(dot(w, w)); let d = select(lie.zw, lie.xy, w.x > w.y);
  let glass = floodGlass(p, extent, cellSize, volN, near);
  let at = p + base; let flow = textureSampleLevel(volA, near, q, 0.0); let went = flow.xyz;
  // How far off it looks: a long lens brings it near, and with it the detail that is wanted.
  let far0 = t * tanY / 0.36; let seen = floodSeen(t, tanY); let roll = seen.x; let close = seen.y; let wide = smoothstep(5.0, 11.0, t); let k1 = 1.0; let k2 = 1.6; let k3 = 2.6;
  // A face that looks sideways has strands of its own. Between the two ways the pixels change over one by one.
  let dice = fract(52.9829189 * fract(dot(floor(pixel), vec2f(0.06711056, 0.00583715))));
  var one = floodLie(at, went, lie.xy, pour, roll); var two = floodLie(at, air.xyz, lie.zw, pour, roll);
  if (abs(glass.z * d.x - glass.x * d.y) > 0.62 + 0.2 * dice) { one = floodLean(at, went, lie.xy, pour, roll); two = floodLean(at, air.xyz, lie.zw, pour, roll); }
  let wave = (vec4f(0.0, 0.0, 0.0, 0.7) - textureSampleLevel(noise, tiled, floodAt(one, k1) * 0.47, 0.0) * w.x - textureSampleLevel(noise, tiled, floodAt(two, k1) * 0.47 + 0.37, 0.0) * w.y) * keep;
  let mid4 = (vec4f(0.0, 0.0, 0.0, 0.7) - textureSampleLevel(noise, tiled, floodAt(one, k2).zxy * 1.9, 0.0) * w.x - textureSampleLevel(noise, tiled, floodAt(two, k2).zxy * 1.9 + 0.61, 0.0) * w.y) * keep;
  let fine4 = (vec4f(0.0, 0.0, 0.0, 0.7) - textureSampleLevel(noise, tiled, floodAt(one, k3).yzx * 6.1, 0.0) * w.x - textureSampleLevel(noise, tiled, floodAt(two, k3).yzx * 6.1 + 0.23, 0.0) * w.y) * keep;
  let turn = 1.0 - 2.0 * roll; let big = wave.w * turn; let mid = mid4.w * turn; let fine = fine4.w * turn;
  // Through a long lens a few metres of the wall fill the picture. If every ripple throws the sun then, it is marble or melted metal: large dark forms, and gloss only on the crowns of the swell.
  let tele = smoothstep(8.0, 5.0, far0) * smoothstep(7.5, 9.5, t);
  let dull = tele * (1.0 - smoothstep(0.03, 0.16, big + 0.35 * mid));
  // The long glints must not follow every bend of the rolling foam, or they are snakes: they lie on the run as it would be without most of that.
  var swell = vec3f(0.0);
  if (roll > 0.0) { swell = -(textureSampleLevel(noise, tiled, floodAt(floodLie(at, went, lie.xy, pour, roll * 0.25), 1.0) * 0.47, 0.0).xyz * w.x + textureSampleLevel(noise, tiled, floodAt(floodLie(at, air.xyz, lie.zw, pour, roll * 0.25), 1.0) * 0.47 + 0.37, 0.0).xyz * w.y) * keep; }
  let clear = smoothstep(42.0, 14.0, far0); // further off a pixel is wider than a bubble
  // The whole water is not flat either: strands of 0.1 to 0.5 m with sharp ridges, only as a tilt of the mirror.
  // Close by they carry ripples of a hand's width: from them come the small moving glints that make a skin wet. Right behind her every hand's width is bent another way, sky and dark side by side: that is what shines (last line).
  let tilt = floodSlope(wave.xyz, d, k1) * more.x * 0.3 + (floodSlope(mid4.yzx, d, k2) + floodSlope(fine4.zxy, d, k3) * 0.4 * smoothstep(14.0, 4.0, far0)) * runs.y * (1.0 - 0.85 * roll) * (1.0 - 0.7 * close)
    // From the middle distance ripples are finer than a pixel: there the gloss comes from the swell itself, drawn out along the run.
    + (floodSlope(swell, d, 1.0) * 0.2 + floodSlope(mid4.yzx, d, 1.6) * 0.14 * (1.0 - 0.6 * tele) + floodSlope(fine4.zxy, d, 2.2) * 0.045 * close * clear) * roll
    + (floodSlope(mid4.yzx, d, 1.8) * 0.10 + floodSlope(fine4.zxy, d, 2.6) * 0.03) * close * (1.0 - 0.8 * wide);
  // What is smaller than a pixel must not be drawn: it would crawl.
  let sharp = smoothstep(13.0, 6.0, far0);
  var grain = 0.0; var dust = 0.0; let near1 = smoothstep(7.0, 3.0, far0);
  if (near1 > 0.0) { dust = (0.7 - textureSampleLevel(noise, tiled, floodAt(one, 6.0).yzx * 41.0, 0.0).w * w.x - textureSampleLevel(noise, tiled, floodAt(two, 6.0).yzx * 41.0 + 0.71, 0.0).w * w.y) * keep * near1; }
  if (sharp > 0.0) { grain = (0.7 - textureSampleLevel(noise, tiled, floodAt(one, 5.0).zxy * 17.3, 0.0).w * w.x - textureSampleLevel(noise, tiled, floodAt(two, 5.0).zxy * 17.3 + 0.47, 0.0).w * w.y) * keep; }
  // What hangs over nothing is already falling apart.
  let under = 0.3 * smoothstep(-0.05, -0.55, glass.y) * smoothstep(2.6, 0.9, p.y + base.y);
  // Foam lies on the ridges first, further off in larger torn patches with whole water between. Where there is little of it it is threads along the run, where there is much they close to strands and then to white water.
  let rich = air.w + floodBreaks(roll, at.y, flow.w) + under + big * (mix(0.42, 1.15, roll)) + (mid * 0.5 + fine * 0.46 * clear) * mix(1.0, 0.55, roll) + (grain * 0.42 * sharp + dust * 0.3) * (1.0 - 0.6 * close);
  // A crest is where water breaks: what stands up there with little behind it is torn and white, never a clear brown sheet.
  let breaks = roll * max(smoothstep(0.08, 0.5, around.z), smoothstep(0.1, 0.7, glass.y)) * smoothstep(3.6, 5.4, at.y);
  let whiter = 0.1 * smoothstep(20.0, 36.0, far0) + 0.55 * breaks;
  let soft = more.w * (1.0 + 0.70 * roll);
  // Close by one sees how foam is made: closed only where it is thick, and towards its rim a net of threads round open cells, large ones and small ones, with the dark water in them.
  // From further off only the large cells are seen.
  let net = max(max((1.0 - smoothstep(0.015, 0.075, abs(mid4.w + 0.02))) * (1.0 - 0.6 * wide), 0.6 * (1.0 - smoothstep(0.02, 0.10, abs(fine4.w))) * (1.0 - wide)), wide * (1.0 - smoothstep(0.012, 0.05, abs(wave.w + 0.01 + 0.25 * mid4.w))));
  // Whole lines round whole cells are lace, or the veins of marble: here half of every line is missing, so that no cell is closed.
  let open = smoothstep(-0.7, 0.5, mid4.x + 0.35 * fine4.y);
  // However much air there is, near foam stays thin enough for that net to be seen: thick and closed it is plaster.
  // Through the long lens it lies in torn patches on the crowns instead, not in lines round cells: those are the veins of marble.
  let over = rich + whiter - more.z; let kept = select(over, 0.33 * (1.0 - exp(-over / 0.33)), over > 0.0);
  let laid = more.z + mix(over, kept + mix(mix(-0.34, -0.31 + 0.12 * smoothstep(0.9, 0.2, at.y), wide), 0.07, net * (1.0 - 0.7 * tele) * mix(1.0, open, 0.9 * wide * smoothstep(0.4, 1.4, at.y))) + 0.36 * tele * smoothstep(0.08, 0.3, big + mid * 0.6 + fine * 0.5 + grain * 0.2), close * (1.0 - (1.0 - 0.8 * tele) * smoothstep(1.0, 1.4, air.w)));
  let froth = smoothstep(more.z - soft, more.z + soft, laid);
  // Single threads on whole water, where nothing else tells how fast it runs. No wide film of half foam round them: from close by that is plaster.
  let streak = smoothstep(0.1, 0.17, mid * 0.6 + fine * 0.5 * clear + big * 0.3 + (air.w - 0.35) * 0.4) * runs.x * (1.0 - 0.9 * roll) * (1.0 - close);
  // Between white foam and dark water lie bubbles below the surface: a wet tan that has no edge anywhere.
  let milk = smoothstep(more.z - 0.42, more.z + 0.1, rich + mid * 0.3) * 0.35 * (1.0 - 0.6 * close);
  let lit = textureSampleLevel(volL, near, (p + n * cellSize * 0.8) / extent, 0.0);
  let far = textureSampleLevel(volL, near, (p + ray * 0.32) / extent, 0.0);
  // Foam is bubbles, not plaster: light and dark grain down to a centimetre, and holes in it as long as it is thin.
  let bubbles = clamp(1.05 + grain * 2.2 * sharp + dust * 1.6 + fine * 1.3 * clear * (1.0 - 0.5 * roll) + mid * 0.6, 0.3, 1.45);
  // It has thickness: closed only deep inside a patch, towards its rim more and more holes open and the brown water shows through.
  let thick = smoothstep(more.z - more.w, more.z + 0.42, laid);
  let holes = smoothstep(-0.13, 0.03, fine * mix(0.5, 1.0, clear) * (1.0 - 0.3 * close) + (grain * 0.9 * sharp + dust * 0.6) * (1.0 - 0.75 * close) + mid * (0.35 + 0.35 * close) + 0.03 * close + mix(-0.1 + 0.15 * roll, 0.17 + 0.24 * roll, thick * (1.0 - 0.5 * tele)));
  // Between its lumps it lies in its own shade: grey, not one flat white.
  let hollow = mix(0.32 + 0.3 * tele, 1.12, smoothstep(-0.2, 0.16, 0.08 + big * 0.5 + mid * 0.65 + fine * 0.35 * clear));
  // Small ripples are felt by the sun alone: a wet face sparkles, while what it mirrors stays whole.
  let bent = tilt * (1.0 - froth);
  let mirror = normalize(glass + bent - glass * dot(bent, glass));
  let ripple = normalize(mirror + floodSlope(mid4.yzx * 0.12 + fine4.zxy * 0.12 * clear * (1.0 - 0.55 * roll), d, 2.0));
  let miss = ripple - normalize(sun - ray);
  return mat4x4f(vec4f(n, t), vec4f(max(froth * holes, streak), mix(around.x, 0.4 + 0.6 * around.x, froth * tele), mix(around.y, 0.35 + 0.65 * around.y, froth * tele) * mix(1.0, bubbles * hollow, froth), min(around.z, 0.999) + floor(dull * 8.0 + 0.5)), lit, vec4f(mirror * (1.0 + milk + 2.0 * floor(roll * 32.0 + 0.5)), floor(clamp(far.x * far.w, 0.0, 1.0) * 32.0) + min(0.999, length(miss) * 0.5)));
}
${_v}
/** The way out of whole water. Between the cells a plain mean has kinks, and a mirror shows every one of them: this is the cubic one. */
fn floodGlass(p: vec3f, extent: vec3f, cellSize: f32, volN: texture_3d<f32>, near: sampler) -> vec3f {
  let g = p / cellSize - 0.5; let c = floor(g); let f = g - c; let r = 1.0 - f;
  let w0 = r * r * r / 6.0; let w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0; let w3 = f * f * f / 6.0;
  let low = w0 + w1; let high = 1.0 - low;
  let a = (c - 0.5 + w1 / low) * cellSize / extent; let b = (c + 1.5 + w3 / high) * cellSize / extent;
  let x0 = mix(textureSampleLevel(volN, near, vec3f(a.x, a.y, a.z), 0.0).xyz, textureSampleLevel(volN, near, vec3f(b.x, a.y, a.z), 0.0).xyz, high.x);
  let x1 = mix(textureSampleLevel(volN, near, vec3f(a.x, b.y, a.z), 0.0).xyz, textureSampleLevel(volN, near, vec3f(b.x, b.y, a.z), 0.0).xyz, high.x);
  let x2 = mix(textureSampleLevel(volN, near, vec3f(a.x, a.y, b.z), 0.0).xyz, textureSampleLevel(volN, near, vec3f(b.x, a.y, b.z), 0.0).xyz, high.x);
  let x3 = mix(textureSampleLevel(volN, near, vec3f(a.x, b.y, b.z), 0.0).xyz, textureSampleLevel(volN, near, vec3f(b.x, b.y, b.z), 0.0).xyz, high.x);
  return normalize(mix(mix(x0, x1, high.y), mix(x2, x3, high.y), high.z) + vec3f(0.0, 1e-3, 0.0));
}
`,iy={x:208,y:120,z:44},ay={x:192,y:104,z:40},oy=class{renderer;fluid;texture=new ie(8,8);fog;slices;grid;size=new na(8,8);box=new m;sun=new m(0,1,0);sunLight=new m(1,1,1);skyLight=new m(1,1,1);moment=0;lie=new re(0,-1,0,-1);pour=0;laid=[-1,-1];now=new L;before=new L;seen=-1;known=!1;frame=0;drawn=-1;data=new Float32Array(56);uniforms;pass=null;fogPass=null;building=!1;full=new na;v=new m;m=new L;constructor(e,t){this.renderer=e,this.fluid=t;let{texture:n}=this,r=this.grid=t.size.h>.2?ay:iy;this.fog=new oe(r.x,r.y,r.z),this.slices=r.z,n.name=`flood scout`,n.minFilter=n.magFilter=k,this.fog.name=`flood fog`,this.fog.minFilter=this.fog.magFilter=D;for(let e of[n,this.fog])e.format=P,e.type=f,e.generateMipmaps=!1;this.uniforms=t.kit.device.createBuffer({label:`flood view`,size:224,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}async fit(){this.renderer.getDrawingBufferSize(this.full);let e=Math.ceil(this.full.x/2),t=Math.ceil(this.full.y/2);if(this.pass&&this.size.x===e&&this.size.y===t||this.building)return;this.building=!0,this.pass=null,this.size.set(e,t),this.texture.setSize(e,t,1);let{kit:n,drawA:r,drawB:i,drawN:a,far:o,lit:s,noise:c}=this.fluid,l=n.device.createSampler({magFilter:`linear`,minFilter:`linear`}),u=n.device.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`,addressModeW:`repeat`}),d=e=>n.texture(e).createView(),f={buffer:this.uniforms,bytes:224},p=await ir.all([n.pass(`scout`,ty,f,[d(r),d(i),d(a),d(o),d(c),l,u,d(this.texture)]),this.fogPass?Promise.resolve(this.fogPass):n.pass(`fog`,ny,f,[d(r),d(i),d(a),d(s),d(c),l,u,d(this.fog)])]);[this.pass,this.fogPass]=p,this.building=!1}turn(e,t){for(let n=0;n<2;n++){let r=Math.floor(this.moment/U.life+n*.5);r!==this.laid[n]&&(this.laid[n]=r,n?(this.lie.z=e,this.lie.w=t):(this.lie.x=e,this.lie.y=t))}this.pour=this.moment*U.pour}forget(){this.known=!1}run(e){if(!this.pass||!this.fogPass)return;let{data:t,v:n,fluid:r,size:i,box:a,sun:o,sunLight:s,skyLight:c,grid:l}=this,{size:u,origin:d}=r,f=e.matrixWorld.elements,p=e.projectionMatrix.elements;n.setFromMatrixPosition(e.matrixWorld).sub(a),this.drawn!==this.frame&&(this.drawn=this.frame,Math.abs(this.moment-this.seen)>.2&&(this.known=!1),this.seen=this.moment,this.before.copy(this.now),this.now.copy(e.projectionMatrix),this.now.elements[8]=this.now.elements[9]=0,this.m.makeTranslation(a.x-d.x,a.y-d.y,a.z-d.z).premultiply(e.matrixWorldInverse),this.now.multiply(this.m),this.known||this.before.copy(this.now),this.known=!0),t.set([n.x,n.y,n.z,this.moment,f[0],f[1],f[2],1/p[0],f[4],f[5],f[6],1/p[5],-f[8],-f[9],-f[10],p[8]]),t.set([u.nx*u.h,u.ny*u.h,u.nz*u.h,p[9],d.x,d.y,d.z,u.h,o.x,o.y,o.z,i.x],16),t.set([s.x,s.y,s.z,i.y,c.x,c.y,c.z,l.z,l.x,l.y,0,0],28);for(let e=0;e<ui.length;e++)t[40+e]=U[ui[e]];t[45]=this.pour,t.set([this.lie.x,this.lie.y,this.lie.z,this.lie.w],52);let{device:m}=r.kit;m.queue.writeBuffer(this.uniforms,0,t);let h=m.createCommandEncoder({label:`flood scout`}),g=r.watch.lone(h,`scout`);this.pass.run(g,0,Math.ceil(i.x/8),Math.ceil(i.y/8)),g.end();let _=r.watch.lone(h,`fog`);this.fogPass.run(_,0,l.x/8,l.y/8),_.end(),r.watch.finishLone(h),m.queue.submit([h.finish()]),r.watch.collectLone()}dispose(){this.uniforms.destroy(),this.texture.dispose(),this.fog.dispose()}},{cameraPosition:sy,cameraProjectionMatrix:cy,cameraViewMatrix:ly,clamp:uy,float:dy,Fn:fy,fract:py,If:my,instanceIndex:hy,length:gy,max:_y,min:e2,mix:t2,mrt:n2,normalize:r2,positionGeometry:i2,positionWorld:a2,pow:o2,reflect:s2,sampler:c2,screenSize:l2,screenUV:u2,select:d2,smoothstep:f2,sqrt:p2,storage:m2,texture:h2,texture3D:g2,uniform:_2,vec2:e4,vec3:t4,vec4:n4,viewportDepthTexture:r4,wgslFn:i4}=H,a4=i4(ry),o4=i4(rc),s4={transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,fog:!1},c4=class{fluid;body;mist;air;box=_2(new m);lag=_2(0);shutter=_2(1/120);frameTime=_2(1/60);base=_2(new m);moment=_2(0);scoutSize=_2(new na(8,8));scout;cameraMotion=_2(new m);cameraBefore=new m;step=new m;rough=_2(new re);more=_2(new re);life=_2(1);paint=_2(new re);runs=_2(new re);lie;pour=_2(0);swamp=_2(0);clear=_2(0);dropCover=_2(1);extent;light;sun;sunLight;skyLight;constructor(e,t){this.fluid=t;let{size:n}=t;this.scout=new oy(t.kit.renderer,t),this.light=e.atmosphere.light;let r=e.scene.getObjectByName(`sun`);r?.isLight?this.scout.sunLight.setFromColor(new h().copy(r.color).multiplyScalar(r.intensity)):this.scout.sunLight.set(7.8,5.7,4.1),this.scout.skyLight.set(.72,.88,1.12),this.scout.sun.copy(e.atmosphere.sunDirection),this.sun=_2(this.scout.sun),this.lie=_2(this.scout.lie),this.sunLight=_2(this.scout.sunLight),this.skyLight=_2(this.scout.skyLight),this.extent=t4(n.nx*n.h,n.ny*n.h,n.nz*n.h);let i=()=>new me(1,1,1).translate(.5,.5,.5).scale(n.nx*n.h,n.ny*n.h,n.nz*n.h);this.body=new R(i(),this.bodyMaterial()),this.mist=new R(i(),this.mistMaterial()),this.air=new R(function(e){let t=new l;return t.setAttribute(`position`,new x(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),t.setIndex([0,1,2,2,1,3]),t.instanceCount=e,t}(n.drops),this.airMaterial()),this.body.name=`floodBody`,this.mist.name=`floodMist`,this.air.name=`floodAir`,this.air.renderOrder=5,this.mist.renderOrder=6;for(let e of[this.body,this.mist,this.air])e.frustumCulled=!1}get parts(){return[this.body,this.mist,this.air]}bodyMaterial(){let{fluid:e,box:t,sun:n,extent:r,light:i,sunLight:a,skyLight:o}=this,{size:s}=e,c=new j({side:1,fog:!1});c.name=`floodBody`;let l=sy.sub(t),u=r2(a2.sub(sy)),d=c2(g2(e.drawA)),f=c2(g2(e.noise));this.moment.onRenderUpdate(e=>(e.camera&&this.scout.run(e.camera),this.scout.moment));let p=a4(l,u,u2.mul(this.scoutSize).mul(2),this.rough,this.more,this.life,r,this.base,n,this.moment,dy(s.h),h2(this.scout.texture),g2(e.drawA),g2(e.drawB),g2(e.drawN),g2(e.lit),g2(e.noise),d,f,this.runs,this.lie,this.pour,cy.element(1).y.reciprocal()).toVar(),m=p.element(0),h=p.element(1),g=p.element(2),_=p.element(3),v=sy.add(u.mul(m.w)).toVar(),y=cy.mul(ly).mul(n4(v,1));c.depthNode=y.z.div(y.w);let b=_2(this.scout.now),x=_2(this.scout.before),S=v.sub(t),C=S.add(this.base),w=r2(_.xyz),T=t4(this.lie.x,-1,this.lie.y),E=T.sub(w.mul(w.dot(T))),D=g2(e.drawV,S.div(r),0).xyz.add(E.mul(this.runs.w.div(_y(E.dot(E),.5)))).toVar(),O=t4(this.lie.y,0,this.lie.x.negate()),k=f2(36,24,m.w),A=D.sub(O.mul(D.dot(O).mul(.75)).mul(k)).sub(t4(0,D.y.mul(.6),0).mul(k)),M=b.mul(n4(C,1)),ee=x.mul(n4(C.sub(A.mul(this.frameTime)),1));return c.mrtNode=n2({velocity:n4(M.xy.div(M.w).sub(ee.xy.div(ee.w)),ee.w.sub(M.w),1)}),c.colorNode=fy(()=>{m.w.lessThan(0).discard();let t=_y(this.swamp.mul(f2(2.2,.5,m.w)),f2(this.clear.add(.6),this.clear,m.w).mul(f2(0,.5,this.clear))).toVar();my(t.greaterThan(.001),()=>{let n=C.mul(t4(1,.45,1)).toVar(),r=g2(e.noise,n.mul(.9),0).w.mul(.6).add(g2(e.noise,n.mul(2.3).add(.3),0).w.mul(.28)).add(g2(e.noise,n.mul(4.1).add(.6),0).w.mul(.12));t.mul(1.2).greaterThan(f2(.38,.86,r)).discard()});let s=m.xyz,c=r2(_.xyz),l=(i?.sunVisibility?i.sunVisibility(v.add(s.mul(.05))):g.w).toVar();l.assign(_y(l,f2(9,3,m.w).mul(this.swamp).mul(.55)));let d=l.mul(g.x).toVar(),f=(i?.irradiance?i.irradiance(v,s):o.mul(s.y.mul(.38).add(.62))).toVar(),p=s2(u,c).toVar(),y=o.div(Math.PI).toVar(),b=o.div(Math.PI).toVar();my(h.x.lessThan(.985),()=>{if(!i?.radiance)return;let e=i.radiance(v,p,dy(.08)).toVar();y.assign(i.sky?t2(e,_y(e,i.sky(r2(t4(p.x,_y(p.y,.06),p.z)))),f2(-.05,.45,p.y).mul(.85)):e),my(py(h.w).greaterThan(.4),()=>{b.assign(i.radiance(v,u,dy(.3)))})});let x=g2(e.drawB,S.div(r),0).w,w=f2(4.5,1.2,m.w).mul(this.swamp).toVar(),T=n4(_y(h.x,w.mul(.8)),h.yzw),E=n4(_y(g.x,w.mul(.3)),_y(g.y,w.mul(.7)),g.z,l);return n4(o4(u,s,_.xyz,T,E,_.w,x,n,a,d,f,y,b,this.paint,n4(f2(36,24,m.w).add(f2(8.7,7.3,m.w)),this.runs.yzw)),1)})(),c}mistMaterial(){let{extent:e,box:t,scout:n}=this,r=new j({...s4,side:1,depthTest:!1});r.name=`floodMist`;let i=new c(1,1,ai);i.name=`flood solid`;let a=r4(u2,null,i),o=[[-.62,-.27],[.27,-.62],[.62,.27],[-.27,.62]].map(([e,t])=>a.sample(u2.add(e4(e,t).div(l2))).r),s=fy(()=>{let r=r2(a2.sub(sy)).toVar(),i=sy.sub(t),a=i.negate().div(r),s=e.sub(i).div(r),c=e2(a,s),l=_y(a,s),u=_y(_y(c.x,_y(c.y,c.z)),.05).toVar(),d=e2(l.x,e2(l.y,l.z)),f=ly.mul(n4(r,0)).z.negate().toVar(),p=n4(0).toVar();for(let e of o){let t=cy.element(3).z.div(e.add(cy.element(2).z)),r=uy(e2(d,d2(t.greaterThan(0),t.div(f),1e5)).sub(u).div(_y(d.sub(u),.001)),0,1).mul(n.slices).toVar(),i=g2(n.fog,t4(u2,_y(r.sub(.5),.5).div(n.slices)),0),a=uy(r,0,1).mul(.25);p.addAssign(n4(i.rgb.mul(a),i.a.oneMinus().mul(a)))}return p.mul(this.swamp.mul(-.5).add(1))})().toVar();return r.colorNode=n4(s.rgb,1),r.opacityNode=s.a,r}airMaterial(){let{fluid:e,box:t,lag:n,sun:r,shutter:i,cameraMotion:a,extent:o}=this,s=m2(e.dpos,`vec4`).toReadOnly(),c=m2(e.dvel,`vec4`).toReadOnly(),l=hy.add(1),u=s.element(hy),d=c.element(hy),f=s.element(l),p=c.element(l),m=new j({...s4});m.name=`floodAir`;let h=i2.xy,g=u.xyz.add(d.xyz.mul(n)).toVar(),_=f.xyz.add(p.xyz.mul(n)).toVar(),v=gy(_.sub(g)),y=hy.bitAnd(7).lessThan(7).and(f.w.greaterThan(0)).and(v.lessThan(.035)).and(d.w.greaterThan(.0013)),b=d.xyz.sub(a).mul(i).mul(.5),x=ly.mul(n4(d2(y,g,g.sub(b)).add(t),1)),S=ly.mul(n4(d2(y,_,g.add(b)).add(t),1)),C=_y(x.z.negate(),.05).mul(2).div(l2.y.mul(cy.element(1).y)),w=d.w.mul(d2(y.not().and(hy.bitAnd(15).equal(3)),dy(2.4),dy(1))).mul(d2(y,uy(p2(dy(.06).div(_y(v,.02))),.6,1.5),dy(1))),T=_y(w,C.mul(.62)),E=S.xy.sub(x.xy),D=gy(E),O=d2(D.greaterThan(1e-5),E.div(_y(D,1e-5)),e4(1,0)),k=t2(x.xyz,S.xyz,h.x.mul(.5).add(.5)),A=O.mul(h.x.mul(T)).add(e4(O.y.negate(),O.x).mul(h.y.mul(T))),M=n4(k.xy.add(A),k.z,1);m.vertexNode=d2(u.w.greaterThan(0),cy.mul(M),n4(0,0,0,1));let ee=d2(y,dy(1),w.mul(1.6).div(w.mul(1.6).add(D))),N=e2(1,w.div(T)).mul(ee).mul(f2(0,.12,u.w)).mul(H.hash(hy).mul(.9).add(.45)).mul(f2(6,3.5,w.div(C))).toVarying(`faCover`),P=e4(h.x.mul(D.mul(.5).add(T)).div(T),h.y).toVarying(`faCorner`),te=D.mul(.5).div(T).toVarying(`faReach`),F=g.toVarying(`faAt`),ne=g2(e.lit,F.div(o),0).toVarying(`faLit`),re=o2(uy(r2(g.add(t).sub(sy)).dot(r).mul(.5).add(.5),0,1),6).toVarying(`faForward`),I=F.div(o).sub(.5).abs(),ie=_y(I.x,_y(I.y,I.z)).greaterThan(.5),ae=gy(e4(_y(P.x.abs().sub(te),0),P.y)),L=f2(1,.45,ae).mul(uy(N.mul(this.dropCover),0,1)).mul(t2(f2(0,.6,ae).mul(.55).add(.45),f2(1,0,P.x.abs().div(te.add(1))).mul(.75),f2(.5,2,te)));return m.colorNode=fy(()=>{let e=ne.x.mul(ne.w).toVar(),n=d2(ie,dy(.8),ne.y);return H.If(ie,()=>e.assign(this.light?.sunVisibility?this.light.sunVisibility(F.add(t)):1)),n4(this.sunLight.mul(e).mul(re.mul(1.5).add(.62)).add(this.skyLight.mul(n).mul(.85)).div(Math.PI).mul(t4(.62,.585,.51)).mul(L),1)})(),m.opacityNode=L,m}render(e,t,n,r,i,a=0){let{scout:o,fluid:s}=this;s.present(t),this.box.value.copy(s.origin).add(e.originOffset),this.body.position.copy(this.box.value),this.mist.position.copy(this.box.value),this.base.value.copy(s.origin),o.moment=t,o.frame++,o.box.copy(this.box.value),o.fit(),this.scoutSize.value.copy(o.size),this.lag.value=s.lagAt(t),this.frameTime.value=n,this.rough.value.set(U.lump,U.small,U.grain,U.level),this.more.value.set(U.calm,U.web,U.froth,U.edge),this.life.value=U.life,this.paint.value.set(U.white,U.silt,U.glow,U.gloss),this.runs.value.set(U.streak,U.runs,U.crest,U.pour);let c=e.flood.frontMatrix.elements;o.turn(-c[8],-c[10]),this.pour.value=o.pour,this.clear.value=a,this.swamp.value=r<0?0:N.smoothstep(r,.1,.4),this.dropCover.value=U.drops*(1+.8*N.smoothstep(-i,-26,-14)+.5*N.smoothstep(-i,-6,-3)),this.shutter.value=Math.max(n,1e-4)*.5,this.step.copy(e.camera.position).sub(this.cameraBefore),this.step.length()<1.5&&n>0&&this.cameraMotion.value.copy(this.step).divideScalar(n),this.cameraBefore.copy(e.camera.position)}forget(){this.scout.forget()}async build(){await this.scout.fit()}dispose(){this.scout.dispose();for(let e of this.parts)e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}},{attribute:l4,clamp:u4,float:d4,Fn:f4,max:p4,mix:m4,normalize:h4,positionPrevious:g4,select:_4,smoothstep:e3,transformNormalToView:t3,uniform:n3,vec2:r3,vec3:i3}=H,a3=150,o3=45,s3=10.4,c3=e=>{let t=e/149;return s3+26*t+30*t**3},l3=class{road;mesh;front=n3(0);clock=n3(0);dt=n3(0);speed=n3(8);constructor(e,t){this.road=t;let n=new s,r=[],i=[];for(let e=0;e<a3;e++)for(let t=0;t<o3;t++)if(r.push(c3(e),t/44*2-1,0),e+1<a3&&t+1<o3){let n=e*o3+t;i.push(n,n+o3,n+1,n+1,n+o3,n+o3+1)}n.setAttribute(`position`,new x(new Float32Array(r),3)),n.setIndex(i),this.mesh=new R(n,this.material(e)),this.mesh.name=`floodTail`,this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0}material(e){let{front:t,clock:n,speed:r}=this,i=new I({side:2});i.name=`floodTail`;let a=l4(`position`,`vec3`),o=or(e),s=a.x.toVar(),c=a.y,l=t.sub(s),u=this.road.row(l),d=u4(_4(c.greaterThan(0),u.rightSide,u.left).sub(1),0,1).toVar(),f=e3(s3,15.4,s).toVar(),p=c.mul(m4(d4(3.4),m4(d4(4.6),d4(er+.25),d),f)).toVar(),m=f4(([e,r])=>{let i=e.sub(t.mul(1.1)),a=o(i3(i.mul(.09),r.mul(.14),n.mul(.16))).w,s=o(i3(i.mul(.33),r.mul(.37),n.mul(.35).add(.4))).w,c=o(i3(i.mul(1.1),r.mul(1.2),n.mul(.7).add(.7))).w,l=e3(13,34,t.sub(e)).toVar(),u=m4(d4(3.2),d4(2.2),l).add(a.sub(.7).mul(m4(d4(1.5),d4(1.1),l))).add(s.sub(.7).mul(m4(d4(1),d4(.5),l))).add(c.sub(.7).mul(.14)),p=r.abs().add(a.sub(.7).mul(1.1)).toVar(),m=e3(m4(d4(2.2),d4(3.4),l),6.2,p),h=e3(5,8.4,p),g=m4(d4(1.15),d4(.3),h).add(s.sub(.7).mul(.45)).add(c.sub(.7).mul(.18));return m4(u.mul(m4(d4(.7),d4(1),f)),p4(g,d4(.1)).sub(e3(7.9,8.8,r.abs()).mul(.35)),m4(m,u4(r.abs().div(4.6),0,1).pow(5),d.oneMinus()))}),h=m(l,p).toVar(),g=m(l.add(.12),p),_=m(l,p.add(.12)),v=u.place.add(u.right.mul(p)).add(i3(0,h,0)).toVar();i.positionNode=f4((e,t)=>(t.needsPreviousData()&&g4.assign(v.sub(u.ahead.mul(r.mul(1.1).mul(this.dt)))),v))();let y=r3(g.sub(h).div(.12),_.sub(h).div(.12)).toVarying(`ftLean`),b=i3(l,p,h).toVarying(`ftWho`),x=u.ahead.toVarying(`ftAhead`),S=u.right.toVarying(`ftRight`),C=(e,r)=>o(i3(b.x.sub(t.mul(1.1)).mul(e*.55),b.y.mul(e).add(b.z.mul(e*.7)),n.mul(r))),w=f4(()=>{let e=C(.17,.2).w,r=C(.52,.3).w,i=C(.71,.4).w,a=C(2.6,.9).w,s=e3(.35,1.3,y.y.abs()).toVar(),c=(e,r)=>o(i3(b.x.sub(t.mul(1.1)).mul(e),b.z.mul(e*.26).add(n.mul(1.5*r)),b.y.mul(e*.17).add(r))).w,l=c(.9,.7).mul(.4).add(c(2.4,1).mul(.35)).add(c(6.1,1.6).mul(.25)).toVar(),u=e.sub(.72).mul(1.3).add(r.sub(.7).mul(.6)).add(a.sub(.7).mul(.3)).add(s.mul(l.sub(.7).mul(2.4).add(.03))).add(e3(4.2,6,b.y.abs()).mul(.06)).toVar();return r3(u4(e3(.12,.42,u).max(e3(.4,.85,sr(r.sub(.1),i.sub(.1),a.sub(.1))).mul(e3(-.22,.06,u)).mul(.6)),0,1),m4(d4(.34),d4(.84),e3(.52,.86,m4(a,l,s.mul(.7)).mul(.65).add(r.mul(.35)))))})().toVar(),T=w.x;return i.colorNode=m4(i3(.075,.064,.039),i3(.63,.585,.51).mul(w.y),T),i.roughnessNode=m4(d4(.16),d4(.78),T),i.metalnessNode=d4(0),i.iorNode=d4(1.33),i.normalNode=f4(()=>{let e=y.add(C(1.35,.5).xy.mul(.09)).add(C(4.3,1.1).xy.mul(.05));return t3(h4(i3(0,1,0).sub(x.mul(e.x)).sub(S.mul(e.y))))})(),i}render(e,t,n,r){this.front.value=t,this.clock.value=n%4096,this.dt.value=r,this.speed.value=Math.max(2,e.speed)}dispose(){this.mesh.removeFromParent(),this.mesh.geometry.dispose(),this.mesh.material.dispose()}};function u3(){let e={gap:14,speed:0,frontHeight:6,intensity:0,frontMatrix:new L},t={position:new m,tangent:new m,right:new m,up:new m,deckWidth:5.2,chunk:0},n=new m,r=[0,0],i=null,a=null,o=null,s=null,c=null,l=null,u=null,d=null,p=null,h=null,g=null,v=null,y=null,b=new ih,x=new re,S=0,C=!1;return{name:`flood`,flood:e,query:{get front(){return i?.front??0},get channelLead(){return i?.channelLead??r},heightAt:(e,t)=>i?.heightAt(e,t)??-1/0,velocityAt:(e,t,n)=>i?.velocityAt(e,t,n)??n.set(0,0,0)},async init(r){let m=i=new ut(r);ir.works(r.renderer)?(o=new fo(r.renderer,ro[r.quality]),await o.build(),s=new c4(r,o),await s.build(),u=new ci(r,o),h=new l3(o.noise,b),r.scene.add(...s.parts,u.group,h.mesh)):(a=new gv(function(){let e=new Float32Array(X**3);dm(e,4,11,.62),dm(e,9,77,.36);let t=new Uint16Array(X**3*4),n=(t,n,r)=>e[(t+X)%X+X*((n+X)%X+X*((r+X)%X))],r=0;for(let e=0;e<X;e++)for(let i=0;i<X;i++)for(let a=0;a<X;a++)t[r++]=_.toHalfFloat((n(a+1,i,e)-n(a-1,i,e))*X*.5),t[r++]=_.toHalfFloat((n(a,i+1,e)-n(a,i-1,e))*X*.5),t[r++]=_.toHalfFloat((n(a,i,e+1)-n(a,i,e-1))*X*.5),t[r++]=_.toHalfFloat(n(a,i,e));let i=new F(t,X,X,X);return i.name=`flood billows`,i.format=P,i.type=f,i.minFilter=i.magFilter=D,i.wrapS=i.wrapT=i.wrapR=fe,i.needsUpdate=!0,i}(),r.atmosphere.light),r.scene.add(a.mesh));let x=o?.noise??a.noise;c=new cp(r,x,b),l=new _s(r,x,b),d=new rd(r,x),p=new hl(r,x,!!o),g=new lm(r,x,b),v=new g0(r,x,b),r.scene.add(c.mesh,l.mesh,d.mesh,g.mesh,v.all),r.scene.add(p.mesh),r.scene.userData.closingEdge=p.edge;let S=r.atmosphere.light?.lateLayer;if(S!==void 0)for(let e of[s?.mist,s?.air,c.mesh,d.mesh])e?.layers.set(S);let w=()=>{globalThis.__flood={fluid:o,sheet:a,skin:s,falls:c,channels:l,film:g,pools:v,ripples:y,tail:h,wreck:u,drown:d,closing:p,tune:U,sizes:ro,model:m}};w(),this.setQuality=e=>{let t=ro[e];if(!o||!s||o.size===t)return;let n={fluid:o,skin:s,wreck:u};if(o=new fo(r.renderer,t,n.fluid.noise),o.kit.quick=!0,s=new c4(r,o),u=new ci(r,o),S!==void 0)for(let e of[s.mist,s.air])e.layers.set(S);r.scene.add(...s.parts,u.group),n.skin.dispose(),n.wreck?.dispose(),n.fluid.dispose(!0);let i=s;o.build().then(()=>i.build()).catch(e=>queueMicrotask(()=>{throw e})),w()};let T=()=>{e.gap=m.gap,e.speed=m.speed,e.intensity=m.intensity,e.frontHeight=6+4*m.squeeze,r.path.frameAt(m.front,t),e.frontMatrix.makeBasis(t.right,t.up,n.copy(t.tangent).negate()).setPosition(t.position)};this.simulate=(e,t)=>{m.step(t.dt),C=r.chase.phase===`ready`,T()},r.events.on(`runReset`,()=>{m.reset(),o?.reset(C),s?.forget(),C=!1,b.forget(),v?.forget(),y?.forget(),T()}),r.events.on(`collapse`,e=>{let t=b.crumbled(r,e.position,e.size);t!==null&&o?.solids.crumbled(t)}),r.events.on(`originShifted`,T),m.reset(),T()},render(e,{alpha:n,time:r,renderDt:f}){if(!i)return;let m=i.frontBefore+(i.front-i.frontBefore)*n;if(a){let{runner:n,camera:o}=e;e.path.frameAt(n.distance,t);let s=i.taken>=0&&(!!p?.shown||(o.position.x-n.position.x)*t.tangent.x+(o.position.z-n.position.z)*t.tangent.z>0);a.render(e,i,s?Math.min(m,n.distance-.3):m,r,f)}let _=_e(e),C=!_||!!_.pool;a&&(p?.render(e,i,r,C,_?.lens),i.taken<0&&(S=ml(e,m)?0:hi(e,i,x).w),a.clear.value=Math.max(S,C?2.5*(p?.clear(i.taken)??0):i.taken<0?0:4.5)),g_.moment.value=r,g_.shake.value=Math.min(1,Math.max(0,(i.intensity-.1)/.6)),o&&s&&(o.pocket=function(e,t){let{runner:n,chase:r}=e;return e.path.frameAt(n.distance,pi),!(t.taken>=0||r.phase===`running`&&(n.speed<.5||n.position.y-pi.position.y<-1.5))||t.taken>he.lens?null:(e.path.project(fi.copy(e.camera.position),n.distance,di),di.distance<n.distance-.5&&t.front>di.distance-5&&(n.position.y-pi.position.y>-1.5||t.front<di.distance+3.8)?fi:null)}(e,i),hi(e,i,o.free,p?.shown),o.advance(e,i),r+=o.ahead,p?.render(e,i,r,C,_?.lens),s.render(e,r,f,i.taken,i.gap,p?.clear(i.taken)),u?.render(e,r,f),h?.render(i,m,r,f)),b.update(e,m),c?.render(e,i,m,r),l?.render(e,i,m,r,f),d?.render(e,i,m,r),g?.render(e,i,m,r),v?.render(e,m,r),y?.update(e,v?.shallow??!1,v?.pours??[],f)},async district(e,t){if(v){if(e===`pillarHall`)return v.openHall();if(e===`steppedCourt`){if(!y&&ir.works(t.renderer)){let e=new fv(t.renderer,t,(e,n)=>v?.depthAt(t,e,n)??0);await e.build(),y=e,Object.assign(globalThis.__flood,{ripples:y})}return v.openCourt(y)}}},dispose(){a?.mesh.removeFromParent(),a?.dispose(),s?.dispose(),c?.dispose(),l?.dispose(),u?.dispose(),d?.dispose(),p?.dispose(),h?.dispose(),g?.dispose(),v?.dispose(),y?.dispose(),b.dispose(),o?.dispose()}}}export{u3 as create};