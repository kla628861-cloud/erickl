
const products = [
  {
    id: 1,
    name: "Kemeja Casual Premium",
    category: "Baju",
    price: 149000,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600"
  },
  {
    id: 2,
    name: "Kaos Oversize Black",
    category: "Baju",
    price: 89000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: 3,
    name: "Kemeja Formal Pria",
    category: "Baju",
    price: 179000,
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600"
  },
  {
    id: 4,
    name: "Kaos Basic White",
    category: "Baju",
    price: 79000,
    image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600"
  },
  {
    id: 5,
    name: "Celana Chino Cream",
    category: "Celana",
    price: 189000,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600"
  },
  {
    id: 6,
    name: "Celana Jeans Pria",
    category: "Celana",
    price: 219000,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600"
  },
  {
    id: 7,
    name: "Celana Cargo Black",
    category: "Celana",
    price: 199000,
    image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600"
  },
  {
    id: 8,
    name: "Celana Casual Cream",
    category: "Celana",
    price: 169000,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600"
  }
];

let cart = [];
let currentCategory = "Semua";

const formatRupiah = (number) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(number);
};

// MENAMPILKAN PRODUK
function renderProducts() {
  const list = document.getElementById("product-list");
  const keyword = document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(product => {
    const matchCategory =
      currentCategory === "Semua" ||
      product.category === currentCategory;

    const matchSearch =
      product.name.toLowerCase().includes(keyword);

    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    list.innerHTML = "<p>Produk tidak ditemukan.</p>";
    return;
  }

  list.innerHTML = filtered.map(product => `
    <div class="product-card">
      <img src="${product.image}"
           alt="${product.name}"
           loading="lazy"
           onerror="this.src='https://placehold.co/600x600?text=MENSTYLE'">

      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="price">${formatRupiah(product.price)}</p>

        <button class="add-button"
          onclick="addToCart(${product.id})">
          + Tambah ke Keranjang
        </button>
      </div>
    </div>
  `).join("");
}

// FILTER KATEGORI
function filterProducts(category, button) {
  currentCategory = category;

  document.querySelectorAll(".filter").forEach(item => {
    item.classList.remove("active");
  });

  button.classList.add("active");
  renderProducts();
}

// TAMBAH KE KERANJANG
function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
}

// HAPUS PRODUK
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// UPDATE KERANJANG
function updateCart() {
  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cart-count").textContent = count;
  document.getElementById("cart-total").textContent =
    formatRupiah(total);

  const cartItems = document.getElementById("cart-items");

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Keranjang masih kosong 🛒</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <h4>${item.name}</h4>
        <p>${formatRupiah(item.price)} × ${item.quantity}</p>
      </div>

      <button onclick="removeFromCart(${item.id})">
        Hapus
      </button>
    </div>
  `).join("");
}

// BUKA / TUTUP KERANJANG
function toggleCart() {
  document.getElementById("cart-panel")
    .classList.toggle("show");

  document.getElementById("cart-overlay")
    .classList.toggle("show");
}

// CHECKOUT
function checkout() {
  if (cart.length === 0) {
    alert("Keranjang belanja masih kosong!");
    return;
  }

  let message = "Halo MENSTYLE, saya ingin memesan:\n\n";

  cart.forEach(item => {
    message +=
      `${item.name} (${item.quantity} pcs) - ${formatRupiah(item.price * item.quantity)}\n`;
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  message += `\nTotal: ${formatRupiah(total)}`;
  message += "\n\nMohon informasi cara pemesanannya.";

  // GANTI NOMOR INI DENGAN NOMOR WHATSAPP TOKO
  const nomorWhatsApp = "6281234567890";

  const url = `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
}

// JALANKAN WEBSITE
renderProducts();
updateCart();
