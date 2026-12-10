const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fmt=n=>n.toLocaleString('en-US');
/* photos: file names in the main folder */
const IM={kuku:'kuku_choma.PNG',shaw:'shawarma.PNG',snack:'w10.jpeg',tea:'w9.jpeg',sauce:'w8.jpeg',deck:'w7.jpeg',pods:'w6.jpeg',terrace:'w5.jpeg',hall:'w4.jpeg',lounge:'w3.jpeg',night:'w2.jpeg',day:'w1_.jpeg'};
$$('[data-i]').forEach(e=>e.src=IM[e.dataset.i]);$$('[data-bg]').forEach(e=>e.style.backgroundImage=`url(${IM[e.dataset.bg]})`);
const TIERS=[{n:'Bronze',at:0,im:'kuku',p:['1 point per KSh 10','Birthday dessert','Daily prize spin']},{n:'Silver',at:500,im:'snack',p:['Silver-only offers','Free cappuccino perk','Early event alerts']},{n:'Gold',at:1500,im:'terrace',p:['Priority pod booking','Book events 24h early','Double points weekends']}];
const OFF=[{id:'cap',im:'snack',pos:'45% 88%',t:'Free cappuccino',d:'With any main meal.',c:150,k:0,h:50,l:12,tag:'Most claimed'},{id:'sam',im:'snack',pos:'45% 30%',t:'Samosas on us',d:'Two crispy samosas with fries.',c:200,k:0,h:30,l:9,tag:'Snack'},{id:'shw',im:'shaw',pos:'50% 50%',t:'Free large chips',d:'Upgrade any shawarma.',c:180,k:0,h:36,l:15,tag:'Fresh'},{id:'tea',im:'tea',pos:'50% 60%',t:'Tea-time on us',d:'A hot cuppa with any snack.',c:120,k:0,h:20,l:20,tag:'Cosy'},{id:'two',im:'kuku',pos:'50% 40%',t:'2-for-1 Kuku Choma',d:'Tuesdays only. Bring a friend.',c:400,k:1,h:72,l:7,tag:'Silver'},{id:'vip',im:'night',pos:'50% 50%',t:'VIP Grill Night access',d:'Book your pod before everyone else.',c:0,k:2,h:0,l:0,tag:'Gold perk'}];
const PR=[{l:'+20 pts',p:20},{l:'Free soda',v:'Free soda'},{l:'+50 pts',p:50},{l:'Try again'},{l:'+10 pts',p:10},{l:'Free samosa',v:'Free samosa'},{l:'+30 pts',p:30},{l:'+100 pts!',p:100}],SC=['#1d3324','#f6ecd9','#d9a52b','#d4203a'];
let ST={name:'',pts:0,life:0,v:[],spin:'',bday:'',ref:0,refDone:0,bcl:0,left:{},seats:38,rsv:0};const KEY='podsclub2';
try{ST={...ST,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const tier=()=>ST.life>=1500?2:ST.life>=500?1:0,joined=()=>!!ST.name,left=o=>ST.left[o.id]??o.l;
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),3200)}
function qr(seed,n=21){let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;const r=()=>(h=(h*1664525+1013904223)>>>0)/4294967296;
 const fp=(x,y)=>{for(const[cx,cy]of[[0,0],[n-7,0],[0,n-7]]){const a=x-cx,b=y-cy;if(a>=0&&a<7&&b>=0&&b<7)return(a==0||a==6||b==0||b==6||(a>1&&a<5&&b>1&&b<5))?1:0}return null};
 let s=`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" width="100%" height="100%">`;for(let y=0;y<n;y++)for(let x=0;x<n;x++){let o=fp(x,y);if(o===null)o=r()>.5?1:0;if(o)s+=`<rect x="${x}" y="${y}" width="1" height="1" fill="currentColor"/>`}return s+'</svg>'}
/* confetti */
const cf=$('#cf'),cc=cf.getContext('2d');let PA=[],run=false;function rz(){cf.width=innerWidth;cf.height=innerHeight}rz();addEventListener('resize',rz);
function boom(){for(let i=0;i<140;i++)PA.push({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*16,vy:-Math.random()*15-4,c:['#d4203a','#d9a52b','#46613c','#fff','#ff6a55'][i%5],s:Math.random()*8+4,r:Math.random()*6,l:0});if(!run){run=true;requestAnimationFrame(cfl)}}
function cfl(){cc.clearRect(0,0,cf.width,cf.height);PA.forEach(p=>{p.l++;p.vy+=.4;p.x+=p.vx;p.y+=p.vy;p.r+=.2;cc.save();cc.translate(p.x,p.y);cc.rotate(p.r);cc.fillStyle=p.c;cc.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);cc.restore()});PA=PA.filter(p=>p.l<110);if(PA.length)requestAnimationFrame(cfl);else{run=false;cc.clearRect(0,0,cf.width,cf.height)}}
/* paint */
let shown=0;
function nextBday(){if(!ST.bday)return null;const n=new Date(),[y,m,d]=ST.bday.split('-').map(Number);let t=new Date(n.getFullYear(),m-1,d);const td=new Date(n.getFullYear(),n.getMonth(),n.getDate());if(t<td)t=new Date(n.getFullYear()+1,m-1,d);return Math.round((t-td)/864e5)}
function paint(){const t=tier(),T=TIERS[t],nx=TIERS[t+1];
 $('#mc').dataset.t=t;$('#mt').textContent=T.n;$('#mn').textContent=ST.name||'Your name here';$('#mq').innerHTML=qr((ST.name||'pods')+'club');
 const a=$('#mp'),from=shown,to=ST.pts,t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/700);a.textContent=fmt(Math.round(from+(to-from)*k));if(k<1)requestAnimationFrame(f)})(t0);shown=to;
 $('#rg').style.strokeDashoffset=465*(1-Math.min(1,nx?(ST.life-T.at)/(nx.at-T.at):1));$('#rp').textContent=nx?fmt(nx.at-ST.life):'MAX';$('#rn').textContent=nx?'pts to '+nx.n:'Gold member';
 $('#rs').textContent=joined()?`Welcome back, ${ST.name.split(' ')[0]}. You have ${fmt(ST.pts)} points to spend.`:'Join to start collecting points.';
 $('#tg').innerHTML=TIERS.map((x,i)=>`<div class="tc" style="background-image:url(${IM[x.im]})"><span class="bdg">${x.at?fmt(x.at)+' POINTS':'START HERE'}</span>${joined()&&i==t?'<span class="on">YOUR TIER</span>':''}<h3>${x.n}</h3><ul>${x.p.map(p=>`<li>${p}</li>`).join('')}</ul></div>`).join('');
 $('#og').innerHTML=OFF.map(o=>{const lk=o.k>t,n=o.c-ST.pts,L=left(o),sold=o.l&&L<=0;return `<div class="of ${lk?'lk':''}">${lk?`<span class="lkb">🔒 ${TIERS[o.k].n}</span>`:''}<div class="im"><img src="${IM[o.im]}" style="object-position:${o.pos}" alt=""><span>${o.tag}</span></div><div class="bd"><h3>${o.t}</h3><p>${o.d}</p>${o.l?`<div class="sc">${sold?'Sold out for today':'Only '+L+' left today'}<i><b style="width:${Math.max(4,L/o.l*100)}%"></b></i></div>`:''}${o.h?`<span class="tm" data-end="${o.id}"></span>`:''}<div class="cs"><span class="pp">${o.c?fmt(o.c)+' <small>pts</small>':'<small>Free perk</small>'}</span><button class="btn sm" data-o="${o.id}" ${lk||sold?'disabled':''}>${!joined()?'Join to claim':o.c&&n>0?'Need '+n+' more':o.c?'Claim':'Activate'}</button></div></div></div>`}).join('');
 const now=Date.now(),av=ST.v.filter(v=>v.e>now);$('#wl').innerHTML=av.length?`<h3>Your wallet</h3>`+av.map(v=>`<button data-v="${v.c}"><span>🎟 ${v.t}</span><b data-ve="${v.e}"></b></button>`).join(''):`<p>${joined()?'No active vouchers. Claim an offer below.':'Your vouchers will appear here.'}</p>`;
 $('#join').style.display=joined()?'none':'';const used=ST.spin==new Date().toDateString();$('#sb').disabled=used;$('#ss').textContent=used?'You already spun today. Come back tomorrow!':'';
 const sl=(ST.name||'friend').toLowerCase().replace(/[^a-z]/g,'').slice(0,12)||'friend',lnk='thepods.co.ke/join?ref='+sl;$('#rl').value=joined()?lnk:'Join to get your link';$('#wa').href='https://wa.me/?text='+encodeURIComponent('Join me at The Pods in Kisii! Sign up free to Pods Club and we both earn rewards: https://'+lnk);
 $('#rb').style.width=Math.min(3,ST.ref)/3*100+'%';$('#rt').textContent=ST.refDone?'Reward claimed 🎉':Math.min(3,ST.ref)+' of 3 friends joined';
 $('#bi').value=ST.bday;const bd=nextBday();$('#bn').textContent=bd===null?'':bd==0?'🎉 Happy birthday! Your treat is ready.':`🎂 Your treat unlocks in ${bd} day${bd>1?'s':''}`;$('#bc').disabled=!(joined()&&bd===0&&ST.bcl!=new Date().getFullYear());
 $('#sn').textContent=ST.seats;$('#sb2').style.width=ST.seats/60*100+'%'}
/* timers */
const ms=r=>r<=0?'Expired':String(Math.floor(r/6e4)).padStart(2,'0')+':'+String(Math.floor(r%6e4/1e3)).padStart(2,'0'),p2=n=>String(n).padStart(2,'0');
function tick(){const now=new Date(),h=now.getHours(),a=h>=15&&h<17,end=new Date(now);end.setHours(a?17:(h<15?15:39),0,0,0);const d=end-now;
 $('#dbl').innerHTML=a?`🔥 Double points are ON! Ends in <b>${p2(Math.floor(d/36e5))}:${p2(Math.floor(d%36e5/6e4))}:${p2(Math.floor(d%6e4/1e3))}</b>`:`⏰ Double-points happy hour (3–5pm) starts in <b>${p2(Math.floor(d/36e5))}:${p2(Math.floor(d%36e5/6e4))}:${p2(Math.floor(d%6e4/1e3))}</b>`;
 $$('[data-end]').forEach(e=>{const o=OFF.find(x=>x.id==e.dataset.end),r=o.h*36e5-Date.now()%(o.h*36e5);e.textContent='⏳ Ends in '+Math.floor(r/864e5)+'d '+p2(Math.floor(r%864e5/36e5))+'h '+p2(Math.floor(r%36e5/6e4))+'m '+p2(Math.floor(r%6e4/1e3))+'s'});
 $$('[data-ve]').forEach(e=>e.textContent=ms(+e.dataset.ve-Date.now()));const c=$('#cdm');if(c){const r=+c.dataset.e-Date.now();c.textContent=r>0?ms(r):'Expired'};
 const f=new Date(now);f.setDate(f.getDate()+((5-f.getDay()+7)%7));f.setHours(19,0,0,0);if(f<now)f.setDate(f.getDate()+7);const q=f-now;
 $('#cd4').innerHTML=[[Math.floor(q/864e5),'Days'],[Math.floor(q%864e5/36e5),'Hours'],[Math.floor(q%36e5/6e4),'Mins'],[Math.floor(q%6e4/1e3),'Secs']].map(x=>`<div><b>${p2(x[0])}</b><small>${x[1]}</small></div>`).join('')}
setInterval(tick,1000);
/* actions */
function addPts(n,why){if(why=='visit'&&(h=>h>=15&&h<17)(new Date().getHours()))n*=2;const o=tier();ST.pts+=n;ST.life+=n;save();paint();if(tier()>o){boom();toast('🎉 You reached '+TIERS[tier()].n+'!')}return n}
function voucher(t){const v={c:'PODS-'+Math.random().toString(36).slice(2,7).toUpperCase(),t,e:Date.now()+6e5};ST.v.push(v);save();showV(v);paint()}
function showV(v){$('#mb').innerHTML=`<div style="font-size:40px">🎟</div><h3>${v.t}</h3><div class="code">${v.c}</div><div class="qr">${qr(v.c)}</div><div>Valid for</div><div class="cd" id="cdm" data-e="${v.e}">${ms(v.e-Date.now())}</div><p style="color:var(--mut);font-size:14px">Show this screen to your server. One use only.</p><button class="btn" id="cm">Done</button>`;$('#md').classList.add('on');$('#cm').onclick=()=>$('#md').classList.remove('on')}
$('#md').onclick=e=>{if(e.target.id=='md')e.target.classList.remove('on')};
const needJoin=()=>{toast('Join free first');$('#join').scrollIntoView({behavior:'smooth',block:'center'})};
document.addEventListener('click',e=>{const o=e.target.closest('[data-o]'),w=e.target.closest('[data-v]');
 if(w){const v=ST.v.find(x=>x.c==w.dataset.v);if(v)showV(v)}
 if(o){if(!joined())return needJoin();const f=OFF.find(x=>x.id==o.dataset.o);if(f.c){if(ST.pts<f.c)return;ST.pts-=f.c}if(f.l)ST.left[f.id]=left(f)-1;save();boom();voucher(f.t)}});
$('#join').onsubmit=e=>{e.preventDefault();const n=$('#fn').value.trim(),p=$('#fp').value.replace(/\D/g,'');if(p.length<9){toast('Please enter a valid phone number');return}ST={...ST,name:n,pts:0,life:0,v:[],spin:'',ref:0,refDone:0};save();addPts(100);boom();toast('Welcome to Pods Club, '+n.split(' ')[0]+'! 100 bonus points added');$('#rewards').scrollIntoView({behavior:'smooth'})};
$('#sim').onclick=()=>{if(!joined())return needJoin();toast('+'+addPts(200,'visit')+' points added for your visit')};
$('#rsv').onclick=()=>{if(!joined())return needJoin();if(ST.rsv)return toast('Your pod is already reserved');ST.rsv=1;ST.seats++;save();paint();boom();toast(tier()==2?'Pod reserved with Gold early access (demo)':'Pod reserved! We will confirm on WhatsApp (demo)')};
$('#cp').onclick=()=>{if(!joined())return needJoin();try{navigator.clipboard.writeText('https://'+$('#rl').value);toast('Link copied')}catch(e){toast('Select the link and copy it')}};
$('#fr').onclick=()=>{if(!joined())return needJoin();ST.ref++;if(ST.ref>=3&&!ST.refDone){ST.refDone=1;save();boom();voucher('Free dessert (referral reward)')}else{save();toast('A friend joined with your link! 🎉')}paint()};
$('#bi').onchange=e=>{if(!joined())return needJoin();ST.bday=e.target.value;save();paint()};
$('#bc').onclick=()=>{ST.bcl=new Date().getFullYear();save();boom();voucher('Birthday dessert 🎂')};
/* wheel */
const wc=$('#wc'),W=wc.getContext('2d');let rot=0,busy=false;const sg=2*Math.PI/PR.length;
function draw(){W.clearRect(0,0,640,640);W.save();W.translate(320,320);W.rotate(rot);PR.forEach((p,i)=>{W.beginPath();W.moveTo(0,0);W.arc(0,0,310,i*sg,(i+1)*sg);W.fillStyle=SC[i%4];W.fill();W.save();W.rotate(i*sg+sg/2);W.fillStyle=i%4==1?'#1d3324':'#fff';W.font='700 28px DM Sans, sans-serif';W.textAlign='right';W.fillText(p.l,285,10);W.restore()});W.restore();W.beginPath();W.arc(320,320,46,0,7);W.fillStyle='#fff';W.fill();W.fillStyle='#1d3324';W.font='800 22px Syne, sans-serif';W.textAlign='center';W.fillText('SPIN',320,328)}
draw();
$('#sb').onclick=()=>{if(busy)return;if(!joined())return needJoin();busy=true;
 const r=Math.random(),i=r<.03?7:r<.2?3:Math.floor(Math.random()*7),tg=((-Math.PI/2-(i*sg+sg/2))%(2*Math.PI)+2*Math.PI)%(2*Math.PI),start=rot%(2*Math.PI),end=start+(2*Math.PI-start+tg)%(2*Math.PI)+2*Math.PI*6,t0=performance.now();
 (function f(n){const k=Math.min(1,(n-t0)/4800),e=1-Math.pow(1-k,4);rot=start+(end-start)*e;draw();if(k<1)requestAnimationFrame(f);else{busy=false;ST.spin=new Date().toDateString();save();const p=PR[i];if(p.p){addPts(p.p);boom();toast('🎉 You won '+p.p+' points!')}else if(p.v){boom();voucher(p.v)}else toast('So close! Try again tomorrow');paint()}})(t0)};
$('#rsp').onclick=e=>{e.preventDefault();ST.spin='';save();paint();toast('Spin reset for the demo')};
/* calculator, tilt, counters */
function calc(){const v=+$('#rg2').value,p=Math.floor(v/10),a=OFF.filter(o=>o.c&&o.c<=p).pop();$('#cb').textContent='KSh '+fmt(v);$('#cpn').textContent=fmt(p)+' points';$('#cx').textContent=a?`Enough for: ${a.t}`:'Keep going!'}$('#rg2').oninput=calc;calc();
const mc=$('#mc');mc.onpointermove=e=>{const b=mc.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;mc.style.setProperty('--ry',(x-.5)*24+'deg');mc.style.setProperty('--rx',(.5-y)*18+'deg');mc.style.setProperty('--mx',x*100+'%');mc.style.setProperty('--my',y*100+'%')};mc.onpointerleave=()=>{mc.style.setProperty('--ry','0deg');mc.style.setProperty('--rx','0deg')};
$$('[data-n]').forEach(e=>{const to=+e.dataset.n,t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/1400);e.textContent=fmt(Math.round(to*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)})(t0)});
/* social proof: ticker, popups, gallery, reveal */
const NM=['Wanjiku','Brian','Achieng','Kevin','Mercy','Faith','Dennis','Cynthia','Peter','Joy','Samuel','Linet'],AC=['claimed a free cappuccino ☕','reached <b>Gold</b> 🏅','won +50 points on the wheel 🎡','reserved a pod for Grill Night 🔥','joined Pods Club 🎉','claimed 2-for-1 Kuku Choma 🍗','invited a friend 🤝'],pk=a=>a[Math.floor(Math.random()*a.length)];
const tkh=[...Array(8)].map(()=>`<span>🔔 <b>${pk(NM)}</b> ${pk(AC)}</span>`).join('');$('#tk').innerHTML=tkh+tkh;
function pop(){const d=document.createElement('div');d.className='sproof';d.innerHTML=`<b>${pk(NM)}</b> ${pk(AC)}<br><small style="color:var(--mut)">${Math.floor(Math.random()*9)+1} min ago</small>`;document.body.append(d);setTimeout(()=>d.remove(),5200)}
setTimeout(()=>{pop();setInterval(pop,13000)},7000);
const gk=['day','night','pods','deck','terrace','hall','lounge','sauce','tea','snack','kuku','shaw'],gi=gk.map(k=>`<img src="${IM[k]}" alt="" loading="lazy">`).join('');$('#gm').innerHTML=gi+gi;
const io=new IntersectionObserver(e=>e.forEach(i=>i.isIntersecting&&i.target.classList.add('in')),{threshold:.1});$$('.rv').forEach(e=>io.observe(e));
paint();tick();
