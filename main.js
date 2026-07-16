const products = [
  { id: 'espresso', name: 'Espresso', price: 5, image: '../images/p1.png' },
  { id: 'cappuccino', name: 'Cappuccino', price: 6, image: '../images/p2.png' },
  { id: 'latte', name: 'Latte', price: 8, image: '../images/p3.png' },
  { id: 'mocha', name: 'Mocha', price: 7, image: '../images/p4.png' },
  { id: 'americano', name: 'Americano', price: 5, image: '../images/p5.png' },
  { id: 'iced-coffee', name: 'Iced Coffee', price: 5, image: '../images/p6.png' },
  { id: 'caramel-latte', name: 'Caramel Latte', price: 7, image: '../images/p3.png' },
  { id: 'flat-white', name: 'Flat White', price: 6, image: '../images/p1.png' },
  { id: 'hot-chocolate', name: 'Hot Chocolate', price: 5, image: '../images/p4.png' }
];

const offers = [
  { id: 'offer-latte', name: 'Latte Deal', price: 4.8, oldPrice: 6, image: '../images/p2.png', badge: '-20%', description: 'Smooth and creamy hot latte.' },
  { id: 'offer-cappuccino', name: 'Cappuccino Deal', price: 3.5, oldPrice: 5, image: '../images/p3.png', badge: '-30%', description: 'Rich espresso with milk foam.' },
  { id: 'offer-iced', name: 'Iced Coffee', price: 3, oldPrice: 4, image: '../images/p1.png', badge: 'New', description: 'Refreshing cold coffee for warm days.' },
  { id: 'offer-combo', name: 'Coffee + Croissant', price: 5, oldPrice: 7, image: '../images/p4.png', badge: 'Bundle', description: 'A perfect breakfast combo.' },
  { id: 'offer-cake', name: 'Chocolate Cake', price: 3.6, oldPrice: 4, image: '../images/p5.png', badge: '-10%', description: 'Soft cake with rich chocolate flavor.' },
  { id: 'offer-espresso', name: 'Espresso Shot', price: 2, oldPrice: 3, image: '../images/p6.png', badge: 'Hot', description: 'Strong and bold coffee shot.' }
];

const getCart = () => JSON.parse(localStorage.getItem('hocoffeeCart')) || [];
const saveCart = (cart) => localStorage.setItem('hocoffeeCart', JSON.stringify(cart));

function updateCartCount() {
  const count = getCart().reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach((el) => (el.textContent = count));
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((cartItem) => cartItem.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  saveCart(cart);
  updateCartCount();
  showToast(`${item.name} added to cart`);
}

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = 'position:fixed;right:24px;bottom:24px;z-index:1000;background:#3b2118;color:white;padding:14px 20px;border-radius:999px;box-shadow:0 12px 28px rgba(0,0,0,.25);font-weight:700;opacity:0;transform:translateY(10px);transition:.25s ease;';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 1800);
}

function productCard(product) {
  return `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}">
      <h2>${product.name}</h2>
      <p class="price">$${product.price.toFixed(2)}</p>
      <button class="btn add-to-cart" data-id="${product.id}">Add to Cart</button>
    </article>
  `;
}

function offerCard(offer) {
  return `
    <article class="offer-card">
      <img src="${offer.image}" alt="${offer.name}">
      <h3>${offer.name}</h3>
      <p>${offer.description}</p>
      <p><span class="old-price">$${offer.oldPrice.toFixed(2)}</span><strong>$${offer.price.toFixed(2)}</strong></p>
      <span class="badge">${offer.badge}</span><br>
      <button class="btn add-to-cart" data-id="${offer.id}" data-offer="true">Order Now</button>
    </article>
  `;
}

function renderProducts() {
  const list = document.querySelector('[data-products]');
  if (!list) return;

  const limit = Number(list.dataset.limit) || products.length;
  list.innerHTML = products.slice(0, limit).map(productCard).join('');
}

function renderOffers() {
  const cards = document.querySelector('[data-offers]');
  if (!cards) return;
  cards.innerHTML = offers.map(offerCard).join('');
}

function renderCart() {
  const cartContainer = document.querySelector('[data-cart-items]');
  const summary = document.querySelector('[data-cart-summary]');
  if (!cartContainer || !summary) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <div class="empty-cart">
        <h2>Your cart is empty</h2>
        <p>Choose your favorite coffee and it will appear here.</p><br>
        <a class="btn" href="products.html">Shop Products</a>
      </div>
    `;
    summary.innerHTML = `
      <h2>Order Summary</h2>
      <div class="checkout-row"><span>Subtotal</span><strong>$0.00</strong></div>
      <div class="checkout-row"><span>Delivery</span><strong>$0.00</strong></div>
      <div class="checkout-row checkout-total"><span>Total</span><span>$0.00</span></div>
      <button class="btn" disabled style="width:100%;opacity:.6;cursor:not-allowed;">Checkout</button>
    `;
    return;
  }

  cartContainer.innerHTML = cart.map((item) => `
    <article class="item1">
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h2>${item.name}</h2>
        <p class="price">$${item.price.toFixed(2)}</p>
        <div class="qty-control">
          <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
          <strong>${item.quantity}</strong>
          <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
        </div><br>
        <button class="remove-btn" data-action="remove" data-id="${item.id}">Remove</button>
      </div>
      <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
    </article>
  `).join('');

  const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const delivery = subtotal >= 25 ? 0 : 2;
  const total = subtotal + delivery;

  summary.innerHTML = `
    <h2>Order Summary</h2>
    <div class="checkout-row"><span>Subtotal</span><strong>$${subtotal.toFixed(2)}</strong></div>
    <div class="checkout-row"><span>Delivery</span><strong>${delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}</strong></div>
    <div class="checkout-row checkout-total"><span>Total</span><span>$${total.toFixed(2)}</span></div>
    <button class="btn" style="width:100%;margin-top:18px;" data-checkout>Checkout</button>
  `;
}
function checkout() {
  // التحقق إذا كان المستخدم قد سجل دخوله
  let isLoggedIn = localStorage.getItem("userLoggedIn");

  if (!isLoggedIn) {
    // إذا لم يكن مسجلاً، وجهه إلى صفحة التسجيل
    alert("Please sign up to proceed with checkout.");
    window.location.href = "signup.html";  // التوجيه إلى صفحة Sign Up
  } else {
    // إذا كان مسجلاً، يتم التوجيه إلى صفحة الدفع أو المتابعة
    alert("Proceeding to checkout...");
    // هنا يمكنك إضافة كود للمتابعة في عملية الدفع إذا كنت بحاجة لذلك
  }
}

function changeQuantity(id, action) {
  let cart = getCart();
  const item = cart.find((cartItem) => cartItem.id === id);
  if (!item) return;

  if (action === 'increase') item.quantity += 1;
  if (action === 'decrease') item.quantity -= 1;
  if (action === 'remove' || item.quantity <= 0) cart = cart.filter((cartItem) => cartItem.id !== id);

  saveCart(cart);
  updateCartCount();
  renderCart();
}



function setupBookingForm() {
  const form = document.querySelector('[data-booking-form]');
  if (!form) return;

  const dateInput = form.querySelector('input[type="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = document.querySelector('[data-booking-message]');
    const name = form.querySelector('[name="name"]').value.trim();
    const guests = form.querySelector('[name="guests"]').value;

    if (message) {
      message.textContent = `Thank you, ${name}! Your table for ${guests} guest(s) has been booked. We will contact you soon.`;
      message.style.display = 'block';
    }

    form.reset();
  });
}

function setupMenuToggle() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navbar');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

document.addEventListener('click', (event) => {
  const addButton = event.target.closest('.add-to-cart');
  if (addButton) {
    const source = addButton.dataset.offer ? offers : products;
    const item = source.find((product) => product.id === addButton.dataset.id);
    if (item) addToCart({ id: item.id, name: item.name, price: item.price, image: item.image });
  }

  const cartButton = event.target.closest('[data-action]');
  if (cartButton) changeQuantity(cartButton.dataset.id, cartButton.dataset.action);

  const checkout = event.target.closest('[data-checkout]');
  if (checkout) {
    localStorage.removeItem('hocoffeeCart');
    updateCartCount();
    renderCart();
    showToast('Order confirmed successfully');
  }
});

renderProducts();
renderOffers();
renderCart();
setupBookingForm();
setupMenuToggle();
updateCartCount();
