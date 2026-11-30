(()=>{
const $=id=>document.getElementById(id),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>1-Math.pow(1-t,3),rnd=(a,b)=>a+Math.random()*(b-a);
/* entrance: the doors swing open */
const tour=$('tour'),GL=document.querySelector('.gate.l'),GR=document.querySelector('.gate.r'),sp=$('spill'),wl=$('welcome'),bar=$('bar'),hint=$('hint');
function doors(){const r=tour.getBoundingClientRect(),p=cl(-r.top/(r.height-innerHeight)),k=ez(cl(p/.75)),o=1-cl((k-.85)/.15);
 GL.style.transform=`rotateY(${k*82}deg)`;GR.style.transform=`rotateY(${-k*82}deg)`;GL.style.opacity=GR.style.opacity=o;
 sp.style.width=(2+k*46)+'vw';sp.style.opacity=cl(p*5)*(1-cl((p-.55)/.3));
 wl.classList.toggle('on',p>.32);hint.style.opacity=p<.03?1:0;bar.style.width=p*100+'%'}
addEventListener('scroll',doors,{passive:true});addEventListener('resize',doors);doors();
/* background: real photos + real steam on top */
const cv=$('gl'),c=cv.getContext('2d');let W,H,D;
function rz(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;c.setTransform(D,0,0,D,0,0)}rz();addEventListener('resize',rz);
const blob=(r,g,b)=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${r},${g},${b},1)`);q.addColorStop(1,`rgba(${r},${g},${b},0)`);x.fillStyle=q;x.fillRect(0,0,64,64);return k};
const SP=[blob(214,200,186),blob(255,140,80)];
const phs=[...document.querySelectorAll('#bgp .ph')];
/* where the steam rises, as fractions of each photo */
const EM=[[{x:.5,y:.5,sx:.4,sy:.2,r:40}],[{x:.37,y:.66,sx:.12,sy:.02,r:30},{x:.38,y:.4,sx:.15,sy:.05,r:14}],[{x:.5,y:.32,sx:.35,sy:.05,r:30}]];
let P=[];const ac={};
const rate=(k,r,dt,fn)=>{ac[k]=(ac[k]||0)+r*dt;while(ac[k]>=1){ac[k]--;fn()}};
const em=(t,x,y,vx,vy,s,L,a,sw)=>{if(P.length<500)P.push({t,x,y,vx,vy,s,L,a,sw,l:0,ph:Math.random()*6})};
const A=()=>['.hero','#menu','#gallery'].map(q=>{const e=document.querySelector(q);if(!e)return 0;const r=e.getBoundingClientRect();return r.top+scrollY+r.height/2});
function sceneU(){const a=A(),y=scrollY+H/2;if(y<=a[0])return 0;if(y>=a[2])return 2;return y<a[1]?(y-a[0])/(a[1]-a[0]):1+(y-a[1])/(a[2]-a[1])}
function step(dt){for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=dt;const k=p.l/p.L;if(k>=1){P.splice(i,1);continue}
 p.x+=(p.vx+Math.sin(p.l*1.3+p.ph)*p.sw)*dt;p.y+=p.vy*dt;
 const a=p.a*(k<.25?k/.25:(1-k)/.75),s=p.t==0?p.s*(1+k*1.8):p.s*(1-k*.6);
 c.globalAlpha=Math.max(0,a);c.drawImage(SP[p.t],p.x-s/2,p.y-s/2,s,s)}
 c.globalAlpha=1;c.globalCompositeOperation='source-over'}
let last=0;
function frame(ts){const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;
 if(!document.hidden){const u=sceneU(),w=[0,1,2].map(i=>cl(1-Math.abs(u-i)));
  c.clearRect(0,0,W,H);
  w.forEach((v,i)=>{phs[i].style.opacity=v;if(v<.03)return;const r=phs[i].querySelector('.fg').getBoundingClientRect();
   EM[i].forEach((e,j)=>rate(`s${i}${j}`,e.r*v,dt,()=>em(0,r.left+r.width*(e.x+rnd(-e.sx,e.sx)),r.top+r.height*(e.y+rnd(-e.sy,e.sy)),rnd(-6,6),-rnd(25,60),rnd(60,130),rnd(4,7),rnd(.07,.14),rnd(10,25))));
   if(i==0)rate('em0',9*v,dt,()=>em(1,r.left+r.width*rnd(.1,.9),r.top+r.height*rnd(.4,.8),rnd(-15,15),-rnd(40,110),rnd(6,12),rnd(2,4),.8,30))});
  step(dt)}
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();