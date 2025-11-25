function getAppsCardHTML() {
    return `
    <div class="mt-6 mb-6 bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <!-- Icon Smartphone -->
        <div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-primary">
            <i class="fas fa-mobile-alt text-xl"></i>
        </div>
        
        <!-- Konten Teks -->
        <div class="flex-1">
            <h3 class="font-bold text-gray-800 text-sm mb-1">Beli di aplikasi, makin banyak promo!</h3>
            <p class="text-xs text-gray-500 leading-relaxed">
                Scan QR-nya untuk lihat barang ini di aplikasi Tokopedia. Bebas ongkir, lho~
            </p>
        </div>

        <!-- Tombol Scan QR -->
        <button onclick="openGetAppsDialog()" class="w-full sm:w-auto border border-gray-300 bg-white text-gray-700 px-4 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 hover:border-gray-400 transition flex items-center justify-center gap-2 shadow-sm">
            <i class="fas fa-qrcode text-gray-500"></i>
            Scan QR
        </button>
    </div>
    `;
}

// --- FUNGSI DIALOG QR CODE ---
window.openGetAppsDialog = function() {
    const content = `
        <div class="space-y-6">
            <!-- Header Section -->
            <div class="text-center">
                <h2 class="font-bold text-lg text-gray-800 mb-2">Beli di aplikasi, makin banyak promo!</h2>
                <p class="text-sm text-gray-500 leading-relaxed px-4">
                    Scan QR ini pakai kamera HP kamu untuk lihat produk ini di aplikasi. Banyak promo dan bebas ongkir, lho~
                </p>
            </div>

            <!-- QR Code Area -->
            <div class="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center shadow-sm">
                <!-- QR Placeholder (Simulasi Canvas) -->
                <div class="w-40 h-40 bg-white p-2 border border-gray-100 rounded mb-4">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.tokopedia.com" alt="QR Code" class="w-full h-full object-contain">
                </div>
                
                <div class="text-center w-full">
                    <p class="text-xs text-gray-400 mb-3">Atau download aplikasi dari:</p>
                    <div class="flex justify-center gap-2">
                        <a href="#" class="hover:opacity-80 transition">
                            <img src="https://lf-web-assets.tokopedia-static.net/obj/tokopedia-web-sg/zeus_v2/e25ec508.svg" class="h-8" alt="Google Play">
                        </a>
                        <a href="#" class="hover:opacity-80 transition">
                            <img src="https://lf-web-assets.tokopedia-static.net/obj/tokopedia-web-sg/zeus_v2/4cc56a99.svg" class="h-8" alt="App Store">
                        </a>
                    </div>
                </div>
            </div>

            <!-- Cara Download (Instruction) -->
            <div>
                <h3 class="font-bold text-gray-800 text-sm mb-3 border-b border-gray-100 pb-2">Cara download aplikasi dengan Scan QR</h3>
                <div class="grid grid-cols-1 gap-4">
                    <!-- Step 1 -->
                    <div class="flex items-start gap-3">
                        <div class="w-12 h-12 flex-shrink-0 bg-gray-50 rounded-lg flex items-center justify-center">
                            <i class="fas fa-camera text-primary text-xl"></i>
                        </div>
                        <div>
                            <p class="text-sm font-bold text-gray-700 mb-1">1. Buka kamera HP-mu</p>
                            <p class="text-xs text-gray-500">Aktifkan fitur Scan QR atau Google Lens di setting kameramu (iOS atau Android).</p>
                        </div>
                    </div>
                    
                    <!-- Step 2 -->
                    <div class="flex items-start gap-3">
                        <div class="w-12 h-12 flex-shrink-0 bg-gray-50 rounded-lg flex items-center justify-center">
                            <i class="fas fa-mouse-pointer text-primary text-xl"></i>
                        </div>
                        <div>
                            <p class="text-sm font-bold text-gray-700 mb-1">2. Klik notifikasi</p>
                            <p class="text-xs text-gray-500">Klik link/notifikasi yang muncul di layar untuk langsung download aplikasi.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    if (typeof window.openGlobalDialog === 'function') {
        // Title kosong karena kita pakai custom header di dalam konten
        window.openGlobalDialog('Scan QR Code', content);
    } else {
        console.error("Error: components/UI/dialog.js belum dimuat.");
    }
};