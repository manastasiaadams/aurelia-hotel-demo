const rooms = [
  {
    id: "deluxe-king",
    name: "Deluxe King Room",
    size: "35 sqm",
    guests: "2 Guests",
    bed: "1 King Bed",
    price: 180,
    short: "Elegant and comfortable room with modern amenities for a relaxing stay.",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=82",
    gallery: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82"
    ]
  },
  {
    id: "deluxe-twin",
    name: "Deluxe Twin Room",
    size: "38 sqm",
    guests: "2 Guests",
    bed: "2 Twin Beds",
    price: 195,
    short: "Perfect for friends or family traveling together with balanced privacy and warmth.",
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=82",
    gallery: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=82"
    ]
  },
  {
    id: "ocean-view",
    name: "Ocean View Room",
    size: "42 sqm",
    guests: "2 Guests",
    bed: "1 King Bed",
    price: 260,
    short: "Wake up to breathtaking ocean views from your private balcony.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=82",
    gallery: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1561501878-aabd62634533?auto=format&fit=crop&w=1000&q=82"
    ]
  },
  {
    id: "executive-suite",
    name: "Executive Suite",
    size: "65 sqm",
    guests: "3 Guests",
    bed: "1 King Bed",
    price: 380,
    short: "Spacious suite with separate living area, perfect for business or leisure.",
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=82",
    gallery: [
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82"
    ]
  },
  {
    id: "presidential-suite",
    name: "Presidential Suite",
    size: "120 sqm",
    guests: "4 Guests",
    bed: "1 King Bed",
    price: 680,
    short: "The ultimate in luxury with stunning views, private lounge and premium service.",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=82",
    gallery: [
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82"
    ]
  }
];

const news = [
  {
    id: "ocean-view-suites",
    date: "20 Aug 2026",
    category: "Rooms",
    title: "Discover Our New Ocean View Suites",
    text: "Experience luxury and comfort in newly redesigned ocean view suites.",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=82",
    paragraphs: [
      "Aurelia Hotel has refreshed its Ocean View Suites with a calmer palette, softer lighting and a more generous sense of arrival.",
      "The redesign focuses on warm white textiles, champagne-toned accents and uninterrupted views across the water. Each suite now includes a dedicated lounge corner for morning coffee, quiet reading or relaxed in-room dining.",
      "Bathrooms have been updated with rainfall showers, stone counters and softly lit mirrors, creating a retreat-like transition between the day's activities and the evening ahead.",
      "The suites are now available for demo booking through our Rooms page, giving test users a complete journey from room discovery to simulated confirmation."
    ]
  },
  {
    id: "seasonal-menu",
    date: "15 Aug 2026",
    category: "Dining",
    title: "A New Seasonal Menu at Aurelia Dining",
    text: "Our chefs have curated a new seasonal menu using the finest ingredients.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=82",
    paragraphs: [
      "Aurelia Dining introduces a seasonal menu inspired by coastal markets, late-summer herbs and slow evenings by the sea.",
      "The new selection includes bright vegetable plates, grilled seafood, handmade pastas and delicate desserts designed to feel indulgent without heaviness.",
      "Guests can pair dinner with a short list of wines and zero-proof aperitifs selected to match the menu's clean, mineral and citrus notes.",
      "This fictional update helps the demo site feel like a living hotel brand, with timely editorial content that supports discovery and booking."
    ]
  },
  {
    id: "relaxing-weekend",
    date: "10 Aug 2026",
    category: "Experience",
    title: "5 Ways to Enjoy a Relaxing Weekend",
    text: "Take a break and enjoy a relaxing weekend with ocean views and slow rituals.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=82",
    paragraphs: [
      "A weekend at Aurelia is designed around simple rituals: sleep well, eat slowly, move gently and leave space between plans.",
      "Begin with breakfast on the terrace, then reserve a late morning spa treatment before a quiet walk along the shore.",
      "In the afternoon, settle into the pool deck with a book or return to your room for a private balcony pause.",
      "The best evenings here are unhurried: a seasonal dinner, a final drink, and the soft return to a room prepared for deep rest."
    ]
  },
  {
    id: "wellness-treatments",
    date: "06 Aug 2026",
    category: "Wellness",
    title: "Aurelia Spa Introduces New Wellness Treatments",
    text: "Rejuvenate your body and mind with our new spa treatments.",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1000&q=82",
    paragraphs: [
      "Aurelia Spa has added a collection of restorative treatments built around breath, warmth and gentle recovery.",
      "The menu includes mineral body wraps, aromatherapy massage and a focused sleep ritual for guests arriving after long travel days.",
      "Each treatment begins with a short consultation so the therapist can adjust pressure, scent and pacing to the guest's preferred rhythm.",
      "Together with the hotel's calm rooms and coastal setting, the spa program completes a slower and more restorative stay."
    ]
  }
];

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function getRoomFromUrl() {
  const id = new URLSearchParams(window.location.search).get("room") || "ocean-view";
  return rooms.find((room) => room.id === id) || rooms[2];
}

function nightsBetween(checkin, checkout) {
  const inDate = new Date(checkin);
  const outDate = new Date(checkout);
  const diff = Math.round((outDate - inDate) / 86400000);
  return Number.isFinite(diff) && diff > 0 ? diff : 2;
}

function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function defaultBooking(room = rooms[2]) {
  return {
    roomId: room.id,
    checkin: "2026-09-10",
    checkout: "2026-09-13",
    guests: "2 Guests",
    orderNumber: "AUR-20260902-001"
  };
}

function getBooking() {
  const saved = JSON.parse(localStorage.getItem("aureliaBooking") || "null");
  const booking = saved || defaultBooking();
  const room = rooms.find((item) => item.id === booking.roomId) || rooms[2];
  const nights = nightsBetween(booking.checkin, booking.checkout);
  const roomTotal = room.price * nights;
  const taxes = Math.round(roomTotal * 0.1);
  const service = 40;
  return { ...booking, room, nights, roomTotal, taxes, service, total: roomTotal + taxes + service };
}

function saveBooking(data) {
  localStorage.setItem("aureliaBooking", JSON.stringify(data));
}

function getSavedBooking() {
  const saved = JSON.parse(localStorage.getItem("aureliaBooking") || "null");
  if (!saved) return null;
  const room = rooms.find((item) => item.id === saved.roomId) || rooms[2];
  return getBookingWithRoom(saved, room);
}

function getBookingWithRoom(booking, room) {
  const nights = nightsBetween(booking.checkin, booking.checkout);
  const roomTotal = room.price * nights;
  const taxes = Math.round(roomTotal * 0.1);
  const service = 40;
  return { ...booking, room, nights, roomTotal, taxes, service, total: roomTotal + taxes + service };
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initBookingForms() {
  document.querySelectorAll(".js-booking-form").forEach((form) => {
    form.addEventListener("submit", () => {
      const data = new FormData(form);
      const existing = getBooking();
      saveBooking({
        roomId: existing.room.id,
        checkin: data.get("checkin") || "2026-09-10",
        checkout: data.get("checkout") || "2026-09-13",
        guests: String(data.get("guests") || "2 Guests"),
        orderNumber: existing.orderNumber
      });
    });
  });
}

function renderRoomCard(room) {
  return `
    <article class="room-card">
      <a href="room-detail.html?room=${room.id}" data-select-room="${room.id}">
        <img src="${room.image}" alt="${room.name}">
      </a>
      <div class="room-card-body">
        <h3>${room.name}</h3>
        <div class="room-meta"><span>${room.size}</span><span>${room.guests}</span><span>${room.bed}</span></div>
        <p>${room.short}</p>
        <div class="price-row"><span>From <strong>${currency.format(room.price)}</strong> / night</span><a class="button primary" href="room-detail.html?room=${room.id}" data-select-room="${room.id}">View Room</a></div>
      </div>
    </article>
  `;
}

function renderRooms() {
  const featured = document.querySelector("[data-featured-rooms]");
  if (featured) featured.innerHTML = [rooms[0], rooms[2], rooms[3]].map(renderRoomCard).join("");

  const list = document.querySelector("[data-room-list]");
  if (list) {
    list.innerHTML = rooms.map((room) => `
      <article class="room-list-card">
        <img src="${room.image}" alt="${room.name}">
        <div>
          <h2>${room.name}</h2>
          <div class="room-meta"><span>${room.size}</span><span>${room.guests}</span><span>${room.bed}</span></div>
          <p>${room.short}</p>
          <p class="price-row"><span>From <strong>${currency.format(room.price)}</strong> / night</span></p>
        </div>
        <a class="button primary" href="room-detail.html?room=${room.id}" data-select-room="${room.id}">View Room</a>
      </article>
    `).join("");
  }

  document.querySelectorAll("[data-select-room]").forEach((link) => {
    link.addEventListener("click", () => {
      const room = rooms.find((item) => item.id === link.dataset.selectRoom) || rooms[2];
      const booking = getBooking();
      saveBooking({ ...booking, roomId: room.id });
    });
  });
}

function renderRoomDetail() {
  const target = document.querySelector("[data-room-detail]");
  if (!target) return;
  const room = getRoomFromUrl();
  document.title = `${room.name} | Aurelia Hotel`;
  target.innerHTML = `
    <div class="room-gallery">
      <img class="main-image" src="${room.image}" alt="${room.name}">
      <div class="thumb-grid">
        ${room.gallery.map((src) => `<img src="${src}" alt="${room.name} gallery image">`).join("")}
      </div>
    </div>
    <aside class="detail-panel">
      <h1>${room.name}</h1>
      <p>${room.short}</p>
      <div class="room-meta"><span>${room.size}</span><span>${room.guests}</span><span>${room.bed}</span></div>
      <h3>Room Amenities</h3>
      <ul class="amenities">
        <li>King-size bed</li>
        <li>Coffee machine</li>
        <li>Ocean view</li>
        <li>Rain shower</li>
        <li>Free Wi-Fi</li>
        <li>Air conditioning</li>
        <li>Smart TV</li>
        <li>Breakfast</li>
      </ul>
      <div class="inline-price"><span>From</span><strong>${currency.format(room.price)}</strong><span>/ night</span></div>
      <form class="mini-booking js-room-booking">
        <label>Check In <input name="checkin" type="date" value="2026-09-10"></label>
        <label>Check Out <input name="checkout" type="date" value="2026-09-13"></label>
        <label>Guests
          <select name="guests"><option>2 Guests</option><option>1 Guest</option><option>3 Guests</option><option>4 Guests</option></select>
        </label>
        <button class="button primary" type="submit">Book This Room</button>
      </form>
    </aside>
  `;

  target.querySelector(".js-room-booking").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveBooking({
      roomId: room.id,
      checkin: data.get("checkin") || "2026-09-10",
      checkout: data.get("checkout") || "2026-09-13",
      guests: String(data.get("guests") || "2 Guests"),
      orderNumber: "AUR-20260902-001"
    });
    window.location.href = "booking-summary.html";
  });
}

function renderNews() {
  const preview = document.querySelector("[data-news-preview]");
  if (preview) {
    preview.innerHTML = news.slice(0, 3).map((item) => `
      <article class="news-card">
        <img src="${item.image}" alt="${item.title}">
        <div class="news-card-body">
          <p class="date">${item.date}</p>
          <h3>${item.title}</h3>
          <a class="read-more" href="news-detail.html?article=${item.id}">Read More</a>
        </div>
      </article>
    `).join("");
  }

  const list = document.querySelector("[data-news-list]");
  if (list) {
    list.innerHTML = news.map((item) => `
      <article class="news-card">
        <img src="${item.image}" alt="${item.title}">
        <div class="news-card-body">
          <p class="date">${item.date}</p>
          <h2>${item.title}</h2>
          <p>${item.text}</p>
          <a class="read-more" href="news-detail.html?article=${item.id}">Read More</a>
        </div>
      </article>
    `).join("");
  }
}

function renderNewsDetail() {
  const target = document.querySelector("[data-news-detail]");
  if (!target) return;
  const id = new URLSearchParams(window.location.search).get("article") || news[0].id;
  const article = news.find((item) => item.id === id) || news[0];
  document.title = `${article.title} | Aurelia Hotel`;
  target.innerHTML = `
    <p class="eyebrow">${article.category}</p>
    <h1>${article.title}</h1>
    <p class="date">${article.date}</p>
    <img class="news-detail-image" src="${article.image}" alt="${article.title}">
    <div class="copy-block">
      ${article.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </div>
    <div class="field-row detail-actions">
      <a class="button secondary" href="news.html">Back to News</a>
      <a class="button primary" href="rooms.html">Explore Rooms</a>
    </div>
  `;
}

function renderSummary() {
  const target = document.querySelector("[data-booking-summary]");
  if (!target) return;
  const booking = getBooking();
  target.innerHTML = `
    <div class="summary-room">
      <img src="${booking.room.image}" alt="${booking.room.name}">
      <div>
        <h2>${booking.room.name}</h2>
        <p>${booking.guests}</p>
      </div>
      <strong>${currency.format(booking.total)}</strong>
    </div>
    <div class="summary-line"><span>${formatDate(booking.checkin)}</span><span>to</span><span>${formatDate(booking.checkout)}</span><span>${booking.nights} Nights</span></div>
    <div class="summary-line"><span>Room Rate</span><strong>${currency.format(booking.room.price)} x ${booking.nights} nights</strong><span>${currency.format(booking.roomTotal)}</span></div>
    <div class="summary-line"><span>Taxes</span><span>${currency.format(booking.taxes)}</span></div>
    <div class="summary-line"><span>Service Fee</span><span>${currency.format(booking.service)}</span></div>
    <div class="summary-total"><span>Total</span><span>${currency.format(booking.total)}</span></div>
    <a class="button primary" href="guest-information.html">Continue Booking</a>
  `;
}

function initGuestForm() {
  const form = document.querySelector(".js-guest-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    localStorage.setItem("aureliaGuest", JSON.stringify(data));
    window.location.href = "demo-payment.html";
  });
}

function initPaymentForm() {
  const form = document.querySelector(".js-payment-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const method = new FormData(form).get("method") || "Demo Credit Card";
    const booking = getBooking();
    localStorage.setItem("aureliaPayment", JSON.stringify({ method, demoOnly: true }));
    saveBooking({
      roomId: booking.room.id,
      checkin: booking.checkin,
      checkout: booking.checkout,
      guests: booking.guests,
      orderNumber: booking.orderNumber,
      bookingStatus: "Confirmed",
      paymentStatus: "Demo Paid",
      confirmedAt: new Date().toISOString()
    });
    window.location.href = "booking-confirmation.html";
  });
}

function renderConfirmation() {
  const target = document.querySelector("[data-confirmation]");
  if (!target) return;
  const booking = getBooking();
  target.innerHTML = `
    <div class="checkmark">OK</div>
    <p class="eyebrow">Your Stay Is Confirmed</p>
    <h1>Thank You</h1>
    <p>Thank you for choosing Aurelia Hotel. This confirmation is for demo testing only.</p>
    <div class="confirmation-details">
      <p><strong>Booking Number</strong><br>${booking.orderNumber}</p>
      <p><strong>${booking.room.name}</strong><br>${formatDate(booking.checkin)} to ${formatDate(booking.checkout)} · ${booking.nights} Nights · ${booking.guests}</p>
      <p><strong>Total</strong><br>${currency.format(booking.total)}</p>
    </div>
    <div class="field-row">
      <a class="button secondary" href="my-booking.html">My Booking</a>
      <a class="button primary" href="index.html">Back to Home</a>
    </div>
  `;
}

function renderMyBooking() {
  const target = document.querySelector("[data-my-booking]");
  if (!target) return;
  const booking = getSavedBooking();

  if (!booking) {
    target.innerHTML = `
      <div class="empty-state">
        <p class="eyebrow">No Demo Booking</p>
        <h2>No booking saved yet</h2>
        <p>Browse rooms and complete the demo checkout flow to see your saved stay here.</p>
        <a class="button primary" href="rooms.html">Browse Rooms</a>
      </div>
    `;
    return;
  }

  const payment = JSON.parse(localStorage.getItem("aureliaPayment") || "null");
  const paymentStatus = booking.paymentStatus || (payment ? "Demo Paid" : "Draft");
  target.innerHTML = `
    <div class="summary-room">
      <img src="${booking.room.image}" alt="${booking.room.name}">
      <div>
        <p class="eyebrow">${booking.bookingStatus || "Saved Demo Booking"}</p>
        <h2>${booking.room.name}</h2>
        <p>${formatDate(booking.checkin)} to ${formatDate(booking.checkout)} · ${booking.nights} Nights · ${booking.guests}</p>
      </div>
      <strong>${currency.format(booking.total)}</strong>
    </div>
    <div class="booking-status-row">
      <p><strong>Booking Number</strong><span>${booking.orderNumber}</span></p>
      <p><strong>Payment Status</strong><span>${paymentStatus}</span></p>
      <p><strong>Demo Notice</strong><span>No real payment was collected.</span></p>
    </div>
    <div class="field-row">
      <a class="button secondary" href="booking-summary.html">View Summary</a>
      <a class="button primary" href="rooms.html">Book Another Room</a>
    </div>
  `;
}

function initContactForm() {
  const form = document.querySelector(".js-contact-form");
  const note = document.querySelector("[data-contact-note]");
  if (!form || !note) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.reset();
    note.textContent = "Thanks. Your demo message has been saved for this session.";
  });
}

initNav();
initBookingForms();
renderRooms();
renderRoomDetail();
renderNews();
renderNewsDetail();
renderSummary();
initGuestForm();
initPaymentForm();
renderConfirmation();
renderMyBooking();
initContactForm();
