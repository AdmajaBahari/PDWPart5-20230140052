let products = [
  { kode:"PRD-001", nama:"Laptop ASUS VivoBook 15", kategori:"Elektronik", harga:7500000, stok:12, masuk:"2024-11-02" },
  { kode:"PRD-002", nama:"Mouse Wireless Logitech M235", kategori:"Elektronik", harga:180000, stok:45, masuk:"2024-11-10" },
  { kode:"PRD-003", nama:"Meja Belajar Kayu Jati", kategori:"Furnitur", harga:1250000, stok:6, masuk:"2024-10-15" },
  { kode:"PRD-004", nama:"Kursi Ergonomis Herman Miller", kategori:"Furnitur", harga:4800000, stok:0, masuk:"2024-09-20" },
  { kode:"PRD-005", nama:"Kemeja Batik Modern Pria", kategori:"Pakaian", harga:215000, stok:30, masuk:"2024-12-01" },
  { kode:"PRD-006", nama:"Kaos Polos Oversize", kategori:"Pakaian", harga:89000, stok:3, masuk:"2024-11-25" },
  { kode:"PRD-007", nama:"Beras Premium 5kg", kategori:"Makanan", harga:75000, stok:80, masuk:"2025-01-03" },
  { kode:"PRD-008", nama:"Minyak Goreng 2L", kategori:"Makanan", harga:32000, stok:0, masuk:"2025-01-05" },
  { kode:"PRD-009", nama:"Pulpen Pilot G2 (isi 12)", kategori:"Alat Tulis", harga:48000, stok:25, masuk:"2024-12-10" },
  { kode:"PRD-010", nama:"Buku Tulis Sinar Dunia 10pcs", kategori:"Alat Tulis", harga:27000, stok:55, masuk:"2024-12-12" },
  { kode:"PRD-011", nama:"Headphone Sony WH-1000XM5", kategori:"Elektronik", harga:4200000, stok:4, masuk:"2024-10-30" },
  { kode:"PRD-012", nama:"Keyboard Mechanical Keychron K6", kategori:"Elektronik", harga:950000, stok:9, masuk:"2024-11-18" },
  { kode:"PRD-013", nama:"Lemari Pakaian 3 Pintu", kategori:"Furnitur", harga:2300000, stok:2, masuk:"2024-09-05" },
  { kode:"PRD-014", nama:"Celana Chino Slim Fit", kategori:"Pakaian", harga:175000, stok:18, masuk:"2024-12-20" },
  { kode:"PRD-015", nama:"Kopi Arabica Flores 250gr", kategori:"Makanan", harga:65000, stok:40, masuk:"2025-01-08" },
  { kode:"PRD-016", nama:"Spidol Whiteboard 8 warna", kategori:"Alat Tulis", harga:36000, stok:0, masuk:"2024-11-30" },
  { kode:"PRD-017", nama:"SSD External WD 1TB", kategori:"Elektronik", harga:1350000, stok:7, masuk:"2024-11-05" },
  { kode:"PRD-018", nama:"Rak Buku Minimalis 5 Susun", kategori:"Furnitur", harga:680000, stok:5, masuk:"2024-10-22" },
  { kode:"PRD-019", nama:"Teh Herbal Sariwangi 100 pcs", kategori:"Makanan", harga:28000, stok:90, masuk:"2025-01-10" },
  { kode:"PRD-020", nama:"Stabilo Boss Original 6 warna", kategori:"Alat Tulis", harga:45000, stok:33, masuk:"2024-12-15" }
];

let sortDirection = {};
let currentData = [...products];

// PAGINATION
let currentPage = 1;
let rowsPerPage = 5;

// ── LIVE CLOCK ──
function startClock() {
  const clockEl = document.getElementById('liveClock');
  setInterval(() => {
    const now = new Date();
    clockEl.textContent = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      timeZone: 'Asia/Jakarta', hour12: false
    }).format(now).replace(/\./g, ':') + " WIB";
  }, 1000);
}

// ── UPDATE STATS ──
function updateStats() {
  const tot = products.length;
  const avail = products.filter(p => p.stok > 5).length;
  const low = products.filter(p => p.stok > 0 && p.stok <= 5).length;
  const out = products.filter(p => p.stok === 0).length;

  document.getElementById("statTotal").textContent = tot;
  document.getElementById("statAvail").textContent = avail;
  document.getElementById("statLow").textContent = low;
  document.getElementById("statOut").textContent = out;
}

// ── RENDER TABLE (SUDAH PAGINATION) ──
function renderTable(data = currentData) {
  const tbody = document.getElementById("tableBody");
  if (!tbody) return;

  const start = (currentPage - 1) * rowsPerPage;
  const paginated = data.slice(start, start + rowsPerPage);

  tbody.innerHTML = paginated.map((p, index) => {
    const st = p.stok === 0 ? "Habis" : (p.stok <= 5 ? "Menipis" : "Tersedia");
    const badgeCls = st === "Habis" ? "badge-habis" : (st === "Menipis" ? "badge-menipis" : "badge-tersedia");

    return `<tr>
      <td>${start + index + 1}</td>
      <td><span class="badge bg-secondary opacity-75">${p.kode}</span></td>
      <td style="font-weight:500">${p.nama}</td>
      <td>${p.kategori}</td>
      <td class="text-end">Rp ${p.harga.toLocaleString('id-ID')}</td>
      <td class="text-center">${p.stok}</td>
      <td class="text-center"><span class="badge-status ${badgeCls}">${st}</span></td>
      <td>${p.masuk}</td>
    </tr>`;
  }).join("");

  setupPagination(data);
  updateStats();
}

// ── FILTER ──
function filterData() {
  const sKey = document.getElementById("searchInput").value.toLowerCase();
  const sCat = document.getElementById("categoryFilter").value;
  const sStat = document.getElementById("statusFilter").value;

  currentData = products.filter(p => {
    const st = p.stok === 0 ? "Habis" : (p.stok <= 5 ? "Menipis" : "Tersedia");
    return (
      (p.nama.toLowerCase().includes(sKey) || p.kode.toLowerCase().includes(sKey)) &&
      (sCat === "" || p.kategori === sCat) &&
      (sStat === "" || st === sStat)
    );
  });

  currentPage = 1;
  renderTable(currentData);
}

// ── SORT ──
function sortData(key) {
  sortDirection[key] = !sortDirection[key];

  currentData.sort((a, b) => {
    let valA = a[key];
    let valB = b[key];

    if (typeof valA === 'string') {
      return sortDirection[key]
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA);
    }
    return sortDirection[key] ? valA - valB : valB - valA;
  });

  renderTable(currentData);
}

// ── PAGINATION UI ──
function setupPagination(data) {
  const container = document.getElementById("pagination");
  if (!container) return;

  const pageCount = Math.ceil(data.length / rowsPerPage);
  container.innerHTML = "";

  for (let i = 1; i <= pageCount; i++) {
    container.innerHTML += `
      <button class="btn btn-sm ${i === currentPage ? 'btn-primary' : 'btn-outline-primary'} me-1"
        onclick="changePage(${i})">${i}</button>
    `;
  }
}

function changePage(page) {
  currentPage = page;
  renderTable(currentData);
}

// ── TAMBAH DATA ──
function tambahBarang() {
  const kode = document.getElementById("f_kode").value.trim();
  const nama = document.getElementById("f_nama").value.trim();
  const kategori = document.getElementById("f_kategori").value;
  const harga = parseInt(document.getElementById("f_harga").value);
  const stok = parseInt(document.getElementById("f_stok").value);
  const masuk = document.getElementById("f_masuk").value;

  if (!kode || !nama || !masuk || isNaN(harga) || isNaN(stok)) {
    return alert("⚠️ Harap isi semua kolom!");
  }

  products.push({ kode, nama, kategori, harga, stok, masuk });

  currentData = [...products];
  currentPage = 1;

  renderTable();

  document.getElementById("f_kode").value = "";
  document.getElementById("f_nama").value = "";
  document.getElementById("f_harga").value = "";
  document.getElementById("f_stok").value = "";

  bootstrap.Modal.getInstance(document.getElementById('modalTambah')).hide();
}

// ── INIT ──
document.addEventListener("DOMContentLoaded", () => {
  startClock();
  renderTable();

  document.getElementById("searchInput").addEventListener("input", filterData);
  document.getElementById("categoryFilter").addEventListener("change", filterData);
  document.getElementById("statusFilter").addEventListener("change", filterData);

  document.getElementById("themeToggle").addEventListener("click", () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    document.getElementById("themeIcon").className =
      next === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
  });
});