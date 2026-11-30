(()=>{
const sec=document.getElementById('feast'),dishes=[...sec.querySelectorAll('.fdish')],txt=[...sec.querySelectorAll('.ft')],ring=sec.querySelector('.fring'),glow=document.getElementById('fglow'),dots=document.getElementById('fdots'),plate=document.getElementById('fplate'),stage=sec.querySelector('.fstage'),n=dishes.length;
const cols=['255,110,90','255,175,120','230,70,80','255,205,150'];
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ez=t=>1-Math.pow(1-t,3);
dishes.forEach(()=>dots.append(document.createElement('i')));
let act=-1,p=0,last=0,vel=0;
function upd(){
 const r=sec.getBoundingClientRect();p=cl(-r.top/(r.height-innerHeight));
 vel=Math.min(1,Math.abs(p-last)*60);last=p;
 const f=p*(n+.15)-.15;
 dishes.forEach((d,i)=>{
  const t=f-i,k=ez(cl((t+.15)/.35)),x=(i<n-1)?cl((t-.85)/.3):0;
  d.style.opacity=k*(1-x);
  d.style.transform=`translateY(${(1-k)*140-x*80}px) rotate(${(1-k)*-25+x*18}deg) scale(${(.55+.45*k)*(1+.35*x)})`;
  const b=(1-k)*14+x*10;d.style.filter=b>.3?`blur(${b}px)`:'none';
  d.firstElementChild.style.transform=`scale(${1+.15*cl(t)})`;
 });
 ring.style.transform=`rotate(${p*360}deg)`;
 const a=cl(Math.floor(f+.15),0,n-1);
 if(a!==act){act=a;txt.forEach((e,i)=>e.classList.toggle('on',i==a));[...dots.children].forEach((e,i)=>e.classList.toggle('on',i==a));glow.style.background=`radial-gradient(circle at 30% 50%,rgba(${cols[a]},.38),transparent 60%)`}
}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
stage.addEventListener('pointermove',e=>{plate.style.setProperty('--mx',e.clientX/innerWidth-.5);plate.style.setProperty('--my',e.clientY/innerHeight-.5)});
/* sizzling embers */
const cv=document.getElementById('fsp'),x=cv.getContext('2d');let W,H,E=[],vis=false;
function rs(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}rs();addEventListener('resize',rs);
for(let i=0;i<90;i++)E.push({x:Math.random(),y:Math.random(),s:Math.random()*2.2+.6,v:Math.random()*.002+.0006,d:Math.random()*6});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(sec);
(function loop(n){if(vis){x.clearRect(0,0,W,H);const k=1+vel*5;
 for(const q of E){q.y-=q.v*k;if(q.y<-.05){q.y=1.05;q.x=Math.random()}
  x.beginPath();x.fillStyle=`rgba(255,${110+q.s*30|0},80,${.2+.5*Math.sin(n/300+q.d)**2})`;x.shadowColor='#ff5a3c';x.shadowBlur=10;x.arc(q.x*W+Math.sin(n/700+q.d)*14,q.y*H,q.s,0,7);x.fill()}}
 requestAnimationFrame(loop)})(0);
document.querySelectorAll('.dc').forEach(c=>{const p=c.querySelector('.dplate');c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;p.style.transform=`perspective(700px) rotateY(${x*18}deg) rotateX(${-y*14}deg)`};c.onpointerleave=()=>p.style.transform=''});
/* gallery lightbox */
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.append(lb);
document.querySelectorAll('.gal div').forEach(t=>t.onclick=()=>{lb.firstChild.src=getComputedStyle(t).backgroundImage.replace(/^url\(["']?|["']?\)$/g,'');lb.classList.add('on')});
lb.onclick=()=>lb.classList.remove('on');addEventListener('keydown',e=>e.key=='Escape'&&lb.classList.remove('on'));
})();