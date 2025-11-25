// State lokal untuk tab aktif
let activeTabId = 'detail';

function getProductMainTabsHTML() {
    // Pastikan komponen anak tersedia
    const titleHTML = (typeof getTabTitleHTML === 'function') ? getTabTitleHTML(activeTabId) : '';
    const panelHTML = (typeof getTabPanelHTML === 'function') ? getTabPanelHTML(activeTabId) : '';

    // Template Utama hanya berisi Tabs dan Panel, Dialog sudah dipisah
    return `
    <div id="main-tabs-container">
        ${titleHTML}
        ${panelHTML}
    </div>
    `;
}

// --- LOGIKA INTERAKSI ---

// 1. Fungsi Ganti Tab
window.switchTab = function(tabId) {
    activeTabId = tabId;
    const container = document.getElementById('main-tabs-container');
    if (container && typeof getTabTitleHTML === 'function' && typeof getTabPanelHTML === 'function') {
        // Re-render isi container saja
        container.innerHTML = getTabTitleHTML(activeTabId) + getTabPanelHTML(activeTabId);
    }
};

// 2. Data Konten untuk Dialog
const infoContents = {
    'kebijakan': {
        title: 'Kebijakan Pengembalian Produk',
        body: 'Pembeli dapat mengajukan komplain atau retur barang maksimal 2x24 jam setelah barang diterima. Wajib menyertakan video unboxing tanpa terputus. Barang yang diretur harus dalam kondisi lengkap dengan kemasan asli.'
    },
    'faktur': {
        title: 'Permintaan Faktur Pajak',
        body: 'Untuk permintaan faktur pajak, mohon lampirkan NPWP dan nama perusahaan pada catatan pembelian atau chat admin segera setelah melakukan pembayaran. Faktur pajak akan dikirimkan via email maksimal 7 hari kerja setelah transaksi selesai.'
    },
    'kurir': {
        title: 'Pengiriman Kurir Toko',
        body: 'Pengiriman Custom Logistic / Kurir Toko hanya berlaku untuk area Jabodetabek dengan berat barang minimal 20kg. Estimasi pengiriman 1-3 hari kerja. Silakan chat admin untuk konfirmasi ongkos kirim tambahan jika di luar jangkauan free ongkir.'
    },
    'jam': {
        title: 'Jam Operasional Toko',
        body: 'Senin - Jumat: 08.00 - 17.00 WIB<br>Sabtu: 08.00 - 14.00 WIB<br>Minggu & Tanggal Merah: Libur (Slow Response)<br>Pesanan di atas jam 15.00 akan diproses hari kerja berikutnya.'
    }
};

// 3. Fungsi Wrapper untuk Membuka Global Dialog
window.openInfoDialog = function(key) {
    const data = infoContents[key];
    if (data && typeof openGlobalDialog === 'function') {
        // Panggil fungsi dari Components/UI/dialog.js
        openGlobalDialog(data.title, data.body);
    } else {
        console.error("Data info tidak ditemukan atau dialog.js belum dimuat.");
    }
};

// Inisialisasi variabel global
var mainTabsProduct = getProductMainTabsHTML();