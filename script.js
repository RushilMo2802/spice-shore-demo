// ===================== QUICK CUSTOMISATION =====================
// Change this to your restaurant's WhatsApp number, with country code.
// Use digits only: India = 91 + 10-digit mobile number. Do not add + or spaces.
const WHATSAPP_PHONE = "919876543210";

// Change the restaurant name in index.html (search for "Spice Shore Kitchen").
// Edit menu names, descriptions and prices in the MENU object below.
// Replace gallery image URLs in index.html to change the photos.

const MENU = {
  starters: [
    { name: "Prawn Rava Fry", description: "Crisp semolina-crusted prawns with a squeeze of lime.", price: 320 },
    { name: "Goan Chorizo Chilli Fry", description: "Smoky local sausage tossed with peppers and onion.", price: 260 },
    { name: "Stuffed Mushroom Caldin", description: "Button mushrooms filled with herbed coconut masala.", price: 240 },
    { name: "Crispy Rawas Fingers", description: "Golden fish fingers, kokum dip and fresh herbs.", price: 290 }
  ],
  mains: [
    { name: "Goan Fish Curry Rice", description: "A coastal classic with tangy coconut curry and steamed rice.", price: 390 },
    { name: "Chicken Cafreal Plate", description: "Green cafreal-marinated chicken, potato wedges and salad.", price: 420 },
    { name: "Prawn Balchão Bowl", description: "Sweet, spicy and tangy prawn masala served with rice.", price: 460 },
    { name: "Paneer Xacuti", description: "Soft paneer in a roasted coconut and spice gravy.", price: 340 }
  ],
  desserts: [
    { name: "Bebinca Slice", description: "Traditional layered Goan pudding, gently warmed.", price: 180 },
    { name: "Tender Coconut Panna Cotta", description: "Silky coconut cream with a tropical fruit topping.", price: 210 },
    { name: "Dodol & Vanilla", description: "Rich Goan dodol paired with a scoop of vanilla.", price: 190 },
    { name: "Seasonal Fruit Sorbet", description: "A light, refreshing scoop made with seasonal fruit.", price: 160 }
  ]
};

const menuList = document.getElementById("menuList");
const menuTabs = document.querySelectorAll(".menu-tab");

function renderMenu(category) {
  menuList.innerHTML = MENU[category].map(item => `
    <article class="menu-item">
      <div><h3>${item.name}</h3><p>${item.description}</p></div>
      <span class="menu-price">₹${item.price}</span>
    </article>
  `).join("");
}

menuTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    menuTabs.forEach(button => {
      button.classList.remove("active");
      button.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderMenu(tab.dataset.category);
  });
});
renderMenu("starters");

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

const defaultMessage = "Hello Spice Shore Kitchen! I'd like to enquire about ordering or booking a table.";
document.getElementById("heroWhatsApp").href = whatsappUrl(defaultMessage);

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const date = document.getElementById("bookingDate").value;
  const time = document.getElementById("bookingTime").value;
  const guests = document.getElementById("guests").value;

  if (!name || !date || !time || !guests) return;

  const message = [
    "Hello Spice Shore Kitchen! I'd like to request a table booking.",
    "",
    `Name: ${name}`,
    `Date: ${date}`,
    `Time: ${time}`,
    `Number of guests: ${guests}`,
    "",
    "Please confirm availability. Thank you!"
  ].join("\n");

  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
});

// Keep the footer phone link in sync with the WhatsApp number above.
const displayPhone = `+${WHATSAPP_PHONE.slice(0, 2)} ${WHATSAPP_PHONE.slice(2, 7)} ${WHATSAPP_PHONE.slice(7)}`;
const footerPhone = document.getElementById("footerPhone");
footerPhone.textContent = displayPhone;
footerPhone.href = `tel:+${WHATSAPP_PHONE}`;
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  navToggle.textContent = isOpen ? "×" : "☰";
});
siteNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
    navToggle.textContent = "☰";
  });
});

// Prevent selecting a booking date in the past.
const dateInput = document.getElementById("bookingDate");
const localToday = new Date();
const yyyy = localToday.getFullYear();
const mm = String(localToday.getMonth() + 1).padStart(2, "0");
const dd = String(localToday.getDate()).padStart(2, "0");
dateInput.min = `${yyyy}-${mm}-${dd}`;
