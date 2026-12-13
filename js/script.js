const WA='254700000000'; /* ← put the restaurant's WhatsApp number here */
const IM={pod:'the_pods.jpeg',kuku:'kuku_choma.PNG',shaw:'shawarma.PNG'};
document.querySelectorAll('[data-img]').forEach(e=>{const u=IM[e.dataset.img];e.tagName=='IMG'?e.src=u:(e.style.backgroundImage=`url(${u})`,e.style.backgroundPosition=e.dataset.pos||'center')});
const M={Appetizers:[['Nyama choma platter','Goat or beef, kachumbari, ugali','KSh 1,200'],['Grilled chicken','Half chicken, chips, salad','KSh 950'],['Fish fillet','Tilapia, ugali, greens','KSh 850']],Mains:[['Shawarma & chips','Wrap, fries, slaw, dip','Ask us']],Desserts:[['Ice cream & chocolate drizzle','Ask for today’s flavours','Ask us']],Drinks:[['Cocktails & fresh juices','Ask for today’s list','Ask us']]};
const tb=document.getElementById('tabs'),it=document.getElementById('items');
function show(k){[...tb.children].forEach(b=>b.classList.toggle('on',b.textContent==k));it.innerHTML=M[k].map(r=>`<div class="it"><div><h3>${r[0]}</h3><small>${r[1]}</small></div><b>${r[2]}</b></div>`).join('')}
Object.keys(M).forEach(k=>{const b=document.createElement('button');b.textContent=k;b.onclick=()=>show(k);tb.append(b)});show('Appetizers');
g.innerHTML=[1,2,3,4,5,6,7,8,'9+'].map(n=>`<option${n==2?' selected':''}>${n}</option>`).join('');

const bookingForm = document.getElementById('bf');

bookingForm.onsubmit = async (e) => {
  e.preventDefault();

  const customerName = document.getElementById('n').value.trim();
  const bookingDate = document.getElementById('d').value;
  const bookingTime = document.getElementById('t').value;
  const guestValue = document.getElementById('g').value;
  const occasion = document.getElementById('o').value;

  const guests = guestValue === '9+' ? 9 : Number(guestValue);

  if (!customerName || !bookingDate || !bookingTime || !guests) {
    alert('Please complete all booking details.');
    return;
  }

  const submitButton = bookingForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = 'Saving booking...';

  try {
    const client = window.supabaseClient;

if (!client) {
  throw new Error('Supabase is not connected. Check the Supabase setup in index.html.');
}

const { data, error } = await client
  .from('bookings')
  .insert([{
    customer_name: customerName,
    booking_date: bookingDate,
    booking_time: bookingTime,
    guests: guests,
    occasion: occasion
  }])
  .select('id')
  .single();

    if (error) throw error;

    alert('Your booking request has been saved! Booking reference: ' + data.id);

    const message = `Hi The Pods! Table request:
Name: ${customerName}
Date: ${bookingDate}
Time: ${bookingTime}
Guests: ${guestValue}
Occasion: ${occasion}
Booking reference: ${data.id}`;

    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(message)}`,
      '_blank'
    );

    bookingForm.reset();

  } catch (error) {
    console.error('Booking error:', error);
    alert('We could not save your booking. Please try again. ' + error.message);

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Send on WhatsApp';
  }
};

wa.href=`https://wa.me/${WA}`;
/* reveal + tilt */
const io=new IntersectionObserver(e=>e.forEach(i=>i.isIntersecting&&i.target.classList.add('in')),{threshold:.12});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
document.querySelectorAll('.fc').forEach(c=>{const p=c.querySelector('.pop');c.onpointermove=e=>{const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;p.style.transform=`rotateY(${x*22}deg) rotateX(${-y*18}deg)`};c.onpointerleave=()=>p.style.transform=''});
const nv=document.querySelector('nav');burger.onclick=()=>nv.classList.toggle('open');
nv.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nv.classList.remove('open')));
