// Fitur pencarian dan filter hanya digunakan pada halaman Shop.
const searchInput = document.getElementById("searchInput");
const productItems = document.querySelectorAll(".product-item");
const categoryButtons = document.querySelectorAll(".category-btn");
let selectedCategory = "all";

function updateProducts() {
  if (!searchInput) return;
  const keyword = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  productItems.forEach(item => {
    const name = item.querySelector("h6").textContent.toLowerCase();
    const category = item.dataset.category;
    const matchCategory = selectedCategory === "all" || category === selectedCategory;
    const matchSearch = name.includes(keyword) || category.toLowerCase().includes(keyword);
    const show = matchCategory && matchSearch;
    item.classList.toggle("d-none", !show);
    if (show) visibleCount++;
  });

  const noProduct = document.getElementById("noProduct");
  if (noProduct) noProduct.classList.toggle("d-none", visibleCount !== 0);
}

if (searchInput) searchInput.addEventListener("input", updateProducts);

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.filter;
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    updateProducts();
  });
});



// Form kontak membuka WhatsApp dengan isi pesan.
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Nomor WhatsApp Solatip
    const nomorWhatsApp = "6287842082890";

    // Mengambil data dari form
    const nama = document.getElementById("nama").value.trim();
    const subjek = document.getElementById("subjek").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    // Membuat isi pesan
    const text = `Halo Solatip!

    Nama: ${nama}
    Subjek: ${subjek}
    Pesan: ${pesan}`;

    // Mengubah pesan menjadi format URL
    const url = `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(text)}`;

    // Membuka WhatsApp
    window.open(url, "_blank");
  });
}