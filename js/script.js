
/* =========================================
   THE PODS RESTAURANT
   Main website JavaScript + Supabase
========================================= */

const WA = '254185933453'; // Replace with your real WhatsApp number

const IM = {
  pod: 'the_pods.jpeg',
  kuku: 'kuku_choma.PNG',
  shaw: 'shawarma.PNG'
};

/* =========================================
   1. WEBSITE IMAGES
========================================= */

document.querySelectorAll('[data-img]').forEach(element => {
  const image = IM[element.dataset.img];

  if (!image) return;

  if (element.tagName === 'IMG') {
    element.src = image;
  } else {
    element.style.backgroundImage = `url(${image})`;
    element.style.backgroundPosition =
      element.dataset.pos || 'center';
  }
});

/* =========================================
   2. SUPABASE MENU
========================================= */

const tabs = document.getElementById('tabs');
const items = document.getElementById('items');

async function loadPodsMenu() {
  if (!tabs || !items) return;

  const client = window.supabaseClient;

  if (!client) {
    items.textContent =
      'Menu connection unavailable. Please check Supabase setup.';
    return;
  }

  items.textContent = 'Loading our menu...';

  try {
    const { data: categories, error: categoryError } =
      await client
        .from('categories')
        .select('id, name')
        .eq('active', true);

    if (categoryError) throw categoryError;

    const { data: products, error: productError } =
      await client
        .from('products')
        .select('id, category_id, name, description, price, image_url')
        .eq('available', true);

    if (productError) throw productError;

    tabs.replaceChildren();
    items.replaceChildren();

    if (!products || products.length === 0) {
      items.textContent =
        'Our menu is being updated. Please check again soon.';
      return;
    }

    const orderedCategories = [...(categories || [])].sort((a, b) => {
      if (a.name === 'All') return -1;
      if (b.name === 'All') return 1;
      return a.name.localeCompare(b.name);
    });

    function showCategory(categoryName) {
      [...tabs.children].forEach(button => {
        button.classList.toggle(
          'on',
          button.dataset.category === categoryName
        );
      });

      const selectedProducts = categoryName === 'All'
        ? products
        : products.filter(product => {
            const category = categories.find(
              item => item.id === product.category_id
            );

            return category?.name === categoryName;
          });

      items.replaceChildren();

      if (selectedProducts.length === 0) {
        items.textContent =
          'No dishes available in this category yet.';
        return;
      }

      selectedProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'it';

        const details = document.createElement('div');

        const heading = document.createElement('h3');
        heading.textContent = product.name;

        const description = document.createElement('small');
        description.textContent = product.description || '';

        details.append(heading, description);

        const price = document.createElement('b');
        price.textContent =
          'KSh ' + Number(product.price).toLocaleString('en-KE');

        card.append(details, price);
        items.appendChild(card);
      });
    }

    orderedCategories.forEach(category => {
      const button = document.createElement('button');

      button.textContent = category.name;
      button.dataset.category = category.name;

      button.addEventListener('click', () => {
        showCategory(category.name);
      });

      tabs.appendChild(button);
    });

    const firstCategory =
      orderedCategories.find(category => category.name === 'All') ||
      orderedCategories[0];

    if (firstCategory) {
      showCategory(firstCategory.name);
    }

  } catch (error) {
    console.error('Supabase menu error:', error);

    items.textContent =
      'We could not load the menu. Please try again later.';
  }
}

loadPodsMenu();

/* =========================================
   3. GUEST SELECTOR
========================================= */

const guestSelector = document.getElementById('g');

if (guestSelector) {
  guestSelector.innerHTML = [1,2,3,4,5,6,7,8,'9+']
    .map(number =>
      `<option${number === 2 ? ' selected' : ''}>${number}</option>`
    )
    .join('');
}

/* =========================================
   4. RESTAURANT BOOKINGS
========================================= */

const bookingForm = document.getElementById('bf');

if (bookingForm) {
  bookingForm.addEventListener('submit', async event => {
    event.preventDefault();

    const customerName =
      document.getElementById('n')?.value.trim() || '';

    const bookingDate =
      document.getElementById('d')?.value || '';

    const bookingTime =
      document.getElementById('t')?.value || '';

    const guestValue =
      document.getElementById('g')?.value || '';

    const occasion =
      document.getElementById('o')?.value || '';

    const phone =
      document.getElementById('phone')?.value.trim() || '';

    const guests =
      guestValue === '9+' ? 9 : Number(guestValue);

    if (!customerName || !bookingDate ||
        !bookingTime || !guests) {
      alert('Please complete all booking details.');
      return;
    }

    const submitButton =
      bookingForm.querySelector('button[type="submit"]');

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Processing booking...';
    }

    const client = window.supabaseClient;
    let bookingReference = '';
    let savedOnline = false;

    try {
      if (!client) {
        throw new Error('Supabase connection is unavailable.');
      }

      const { data, error } = await client
        .from('reservations')
        .insert([{
          customer_name: customerName,
          phone: phone,
          booking_date: bookingDate,
          booking_time: bookingTime,
          guests: guests,
          occasion: occasion
        }])
        .select('id')
        .single();

      if (error) throw error;

      bookingReference = data.id;
      savedOnline = true;

    } catch (error) {
      console.error('Reservation database error:', error);
    }

    const message = `Hello The Pods Restaurant!

I would like to request a table reservation.

Name: ${customerName}
Phone: ${phone || 'Not provided'}
Date: ${bookingDate}
Time: ${bookingTime}
Guests: ${guestValue}
Occasion: ${occasion || 'Not specified'}

${savedOnline
  ? 'Booking reference: ' + bookingReference
  : 'Online booking confirmation is pending.'}`;

    if (savedOnline) {
      alert(
        'Your reservation request has been saved! Reference: ' +
        bookingReference
      );
    } else {
      alert(
        'Your reservation was not saved online. You can still send your request through WhatsApp.'
      );
    }

    window.open(
      `https://wa.me/${WA}?text=${encodeURIComponent(message)}`,
      '_blank'
    );

    if (savedOnline) {
      bookingForm.reset();
    }

    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Send on WhatsApp';
    }
  });
}

/* =========================================
   5. WHATSAPP LINKS
========================================= */

const whatsappLink = document.getElementById('wa');

if (whatsappLink) {
  whatsappLink.href = `https://wa.me/${WA}`;
}

/* =========================================
   6. SCROLL REVEAL ANIMATIONS
========================================= */

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  document.querySelectorAll('.rv').forEach(element => {
    observer.observe(element);
  });
}

/* =========================================
   7. FOOD CARD TILT EFFECT
========================================= */

document.querySelectorAll('.fc').forEach(card => {
  const pop = card.querySelector('.pop');

  if (!pop) return;

  card.addEventListener('pointermove', event => {
    const bounds = card.getBoundingClientRect();

    const x =
      (event.clientX - bounds.left) / bounds.width - 0.5;

    const y =
      (event.clientY - bounds.top) / bounds.height - 0.5;

    pop.style.transform =
      `rotateY(${x * 22}deg) rotateX(${-y * 18}deg)`;
  });

  card.addEventListener('pointerleave', () => {
    pop.style.transform = '';
  });
});

/* =========================================
   8. MOBILE NAVIGATION
========================================= */

const navigation = document.querySelector('nav');
const burger = document.getElementById('burger');

if (navigation && burger) {
  burger.addEventListener('click', () => {
    navigation.classList.toggle('open');
  });

  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
    });
  });
}

/* =========================================
   THE PODS SCRIPT COMPLETE
========================================= */

console.log('The Pods website script loaded.');
