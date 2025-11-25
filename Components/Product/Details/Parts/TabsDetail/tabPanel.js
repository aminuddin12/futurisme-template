function getTabPanelHTML(activeTab) {
    let content = '';

    switch (activeTab) {
        case 'detail':
            content = `
                <div class="text-sm text-gray-600 mb-6 space-y-2 animate-[fadeIn_0.3s]">
                    <p><span class="w-32 inline-block text-gray-400">Kondisi:</span> <span class="text-gray-800">Baru</span></p>
                    <p><span class="w-32 inline-block text-gray-400">Min. Pemesanan:</span> <span class="text-gray-800">1 Buah</span></p>
                    <p><span class="w-32 inline-block text-gray-400">Etalase:</span> <a href="#" class="text-primary font-bold">Semua Etalase</a></p>
                </div>
                
                <!-- Container Deskripsi Relative -->
                <div class="relative border-b border-gray-100 pb-4">
                    <!-- 
                        Content Deskripsi
                        - max-h-[150px]: Tinggi awal (collapsed state)
                        - overflow-hidden: Menyembunyikan sisa teks
                        - transition-all duration-500 ease-in-out: Kunci animasi smooth
                    -->
                    <div id="product-description-content" class="text-sm text-gray-700 leading-relaxed mb-2 overflow-hidden transition-all duration-500 ease-in-out pb-12 max-h-[150px]">
                        <p><b>ISKU Tool Kit Set 82pcs Kunci Shock</b> merupakan set alat perkakas lengkap yang wajib dimiliki untuk kebutuhan bengkel, otomotif mobil/motor, maupun kebutuhan rumah tangga.</p>
                        <br>
                        <p>Kelengkapan yang sangat presisi dan material yang kuat menjadikan set ini pilihan utama para profesional maupun hobi otomotif. Desain box yang ergonomis memudahkan penyimpanan dan mobilitas.</p>
                        <br>
                        <ul class="list-disc pl-5 space-y-1 text-gray-600">
                            <li>Material Chrome Vanadium (Anti Karat)</li>
                            <li>Box Penyimpanan Kokoh (Hard Case)</li>
                            <li>Presisi tinggi standar industri</li>
                            <li>Tahan lama dan tidak mudah slek</li>
                            <li>Cocok untuk perbaikan mobil, motor, dan mesin industri</li>
                        </ul>
                        <br>
                        <p><b>Isi Dalam Box:</b></p>
                        <ul class="list-disc pl-5 space-y-1 text-gray-600">
                            <li>12pcs Kunci Ring Pas (8-22mm)</li>
                            <li>13pcs Socket 1/4" (4-14mm)</li>
                            <li>15pcs Socket 1/2" (10-32mm)</li>
                            <li>2pcs Ratchet Handle (1/2" & 1/4")</li>
                            <li>Extension Bars, Sliding T-Bar, Universal Joint</li>
                            <li>Spinner Handle, Bit Sockets, dll.</li>
                        </ul>
                        <br>
                        <p>Dapatkan jaminan kualitas terbaik hanya di ISKU Official Store. Garansi retur jika barang tidak sesuai deskripsi.</p>
                    </div>
                    
                    <!-- Gradient Overlay -->
                    <!-- transition-opacity duration-300: Agar overlay hilang perlahan -->
                    <div id="desc-overlay" class="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-white via-white/90 to-transparent z-0 pointer-events-none transition-opacity duration-300 opacity-100"></div>
                    
                    <!-- Button Container -->
                    <div class="absolute bottom-0 left-0 w-full flex justify-center pb-0 z-10 transform translate-y-1/2">
                        <button id="toggle-desc-btn" onclick="toggleDescription()" class="bg-white border border-gray-200 text-primary px-8 py-2 rounded-full font-bold text-sm hover:bg-green-50 hover:border-primary shadow-lg transition-all flex items-center gap-2 group">
                            <span>Lihat Selengkapnya</span>
                            <!-- Icon dengan transition transform agar bisa berputar -->
                            <i class="fas fa-chevron-down transition-transform duration-300 group-hover:translate-y-0.5"></i>
                        </button>
                    </div>
                </div>
                
                <div class="h-6"></div>
            `;
            break;

        case 'spesifikasi':
            content = `
                <div class="grid grid-cols-1 gap-4 text-sm animate-[fadeIn_0.3s]">
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <span class="block text-gray-400 text-xs mb-1">Merek</span>
                        <span class="font-bold text-gray-800">ISKU Official</span>
                    </div>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <span class="block text-gray-400 text-xs mb-1">Material</span>
                        <span class="font-bold text-gray-800">Chrome Vanadium Steel (CR-V)</span>
                    </div>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <span class="block text-gray-400 text-xs mb-1">Berat Produk</span>
                        <span class="font-bold text-gray-800">3.5 Kg</span>
                    </div>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <span class="block text-gray-400 text-xs mb-1">Garansi</span>
                        <span class="font-bold text-gray-800">1 Tahun (Garansi Toko)</span>
                    </div>
                    <div class="bg-gray-50 p-3 rounded-lg">
                        <span class="block text-gray-400 text-xs mb-1">Negara Produsen</span>
                        <span class="font-bold text-gray-800">Indonesia</span>
                    </div>
                </div>
                <div class="mt-4 text-xs text-gray-400">
                    *Spesifikasi dapat berubah sewaktu-waktu tanpa pemberitahuan.
                </div>
            `;
            break;

        case 'info':
            content = `
                <div class="flex flex-col gap-3 animate-[fadeIn_0.3s]">
                    <button onclick="openInfoDialog('kebijakan')" class="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-green-50 transition text-left group">
                        <span class="font-bold text-gray-700 group-hover:text-primary">Kebijakan Pengembalian Produk</span>
                        <i class="fas fa-chevron-right text-gray-400 group-hover:text-primary"></i>
                    </button>
                    <button onclick="openInfoDialog('faktur')" class="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-green-50 transition text-left group">
                        <span class="font-bold text-gray-700 group-hover:text-primary">Permintaan Faktur Pajak</span>
                        <i class="fas fa-chevron-right text-gray-400 group-hover:text-primary"></i>
                    </button>
                    <button onclick="openInfoDialog('kurir')" class="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-green-50 transition text-left group">
                        <span class="font-bold text-gray-700 group-hover:text-primary uppercase text-xs">Khusus Pengiriman Kurir Toko/Custom Logistic</span>
                        <i class="fas fa-chevron-right text-gray-400 group-hover:text-primary"></i>
                    </button>
                    <button onclick="openInfoDialog('jam')" class="flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-green-50 transition text-left group">
                        <span class="font-bold text-gray-700 group-hover:text-primary">Jam Operasional Toko</span>
                        <i class="fas fa-chevron-right text-gray-400 group-hover:text-primary"></i>
                    </button>
                </div>
            `;
            break;
    }

    return `<div>${content}</div>`;
}

// --- GLOBAL FUNCTION FOR TOGGLE (Improved Animation) ---
window.toggleDescription = function() {
    const content = document.getElementById('product-description-content');
    const btn = document.getElementById('toggle-desc-btn');
    const overlay = document.getElementById('desc-overlay');
    const icon = btn.querySelector('i');
    const text = btn.querySelector('span');

    // Cek apakah sedang collapsed (terlipat)
    const isCollapsed = content.classList.contains('max-h-[150px]');

    if (isCollapsed) {
        // --- EXPAND ACTION (Buka) ---
        
        // 1. Hitung tinggi asli konten (scrollHeight)
        const fullHeight = content.scrollHeight + "px";
        
        // 2. Set style height secara eksplisit ke tinggi scrollHeight untuk memicu transisi
        //    Kita tidak bisa transisi ke 'auto' atau 'none', jadi harus pixel spesifik
        content.style.maxHeight = fullHeight;
        
        // 3. Hapus kelas pembatas Tailwind
        content.classList.remove('max-h-[150px]');
        
        // 4. Update UI Tombol & Overlay
        text.innerText = 'Lihat Lebih Sedikit';
        
        // Putar icon panah ke atas
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
        
        // Fade out overlay
        overlay.classList.remove('opacity-100');
        overlay.classList.add('opacity-0');
        // pointer-events-none sudah ada, jadi user bisa select text di bawahnya

    } else {
        // --- COLLAPSE ACTION (Tutup) ---
        
        // 1. Set max-height kembali ke nilai kecil (misal 150px)
        //    Karena style inline 'maxHeight' masih menempel nilai pixel besar tadi, kita timpa
        content.style.maxHeight = '150px';
        
        // 2. Tambahkan kembali kelas pembatas (untuk konsistensi state)
        content.classList.add('max-h-[150px]');
        
        // 3. Update UI Tombol & Overlay
        text.innerText = 'Lihat Selengkapnya';
        
        // Putar icon panah ke bawah
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
        
        // Fade in overlay
        overlay.classList.remove('opacity-0');
        overlay.classList.add('opacity-100');
        
        // 4. Scroll kembali ke posisi tombol agar user tidak kehilangan konteks jika kontennya sangat panjang
        //    Gunakan setTimeout agar scroll terjadi bersamaan dengan animasi menutup
        setTimeout(() => {
            content.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
};