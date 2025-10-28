// --- Menu, Search, Cart toggle ---
let navBar = document.querySelector('.nav-bar');
let searchForm = document.querySelector('.search-form');
let cartDisplay = document.querySelector('#cartDisplay');

document.querySelector('#menu-btn').onclick = () => {
  navBar.classList.toggle('active');
  searchForm.classList.remove('active');
  cartDisplay.classList.remove('active');
};

document.querySelector('#search-btn').onclick = () => {
  searchForm.classList.toggle('active');
  navBar.classList.remove('active');
  cartDisplay.classList.remove('active');
};

document.querySelector('#shopping-btn').onclick = () => {
  cartDisplay.classList.toggle('active');
  navBar.classList.remove('active');
  searchForm.classList.remove('active');
};

// --- Search Filter ---
let searchInput = document.querySelector('.search-form input');
let items = document.querySelectorAll('.menu .box, .products .box');

searchInput.addEventListener('keyup', () => {
  let value = searchInput.value.toLowerCase();
  items.forEach(item => {
    let name = item.textContent.toLowerCase();
    item.style.display = name.includes(value) ? 'block' : 'none';
  });
});

// --- Cart Logic ---
let cart = [];
let addButtons = document.querySelectorAll('.add');
let cutButtons = document.querySelectorAll('.Cut');
let CartItems = document.getElementById('cartItems');
let cartTotal = document.getElementById('cartTotal');

addButtons.forEach(btn => {
  btn.onclick = e => {
    e.preventDefault();
    let name = btn.dataset.name;
    let price = parseFloat(btn.dataset.price);
    let item = cart.find(i => i.name === name);

    if (item) {
      item.quantity++;
    } else {
      cart.push({ name, price, quantity: 1 });
    }
    showCart();
    showToast();
  };
});

cutButtons.forEach(btn => {
  btn.onclick = e => {
    e.preventDefault();
    let name = btn.dataset.name;
    let item = cart.find(i => i.name === name);

    if (item) {
      item.quantity--;
      if (item.quantity <= 0) {
        cart = cart.filter(i => i.name !== name);
      }
      showCart();
    }
  };
});

function showCart() {
  CartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${item.name} (${item.quantity}) - $${(item.price * item.quantity).toFixed(2)}
      <button class="remove-btn" data-name="${item.name}">❌</button>
    `;
    CartItems.appendChild(li);
    total += item.price * item.quantity;
  });

  cartTotal.textContent = total.toFixed(2);

  // --- remove button logic ---
  let removeBtns = document.querySelectorAll('.remove-btn');
  removeBtns.forEach(btn => {
    btn.onclick = () => {
      let name = btn.dataset.name;
      cart = cart.filter(i => i.name !== name);
      showCart();
    };
  });
}

// ---- Success Toast ----
let toast = document.getElementById('successToast');
let closeToast = document.getElementById('closeToast');

// show toast for few seconds
function showToast() {
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// close toast manually
closeToast.onclick = () => {
  toast.classList.remove('show');
};
