function getShipmentStoreCardHTML() {
    return `
    <div class="py-4 border-b border-gray-100">
        <h3 class="font-bold text-gray-800 text-base mb-4">Pengiriman</h3>
        
        <div class="space-y-4">
            <!-- Lokasi Asal -->
            <div class="flex items-start gap-3">
                <div class="mt-0.5 text-gray-400 w-5 flex justify-center">
                    <i class="fas fa-map-marker-alt text-lg"></i>
                </div>
                <div class="text-sm">
                    <span class="text-gray-500">Dikirim dari</span> 
                    <span class="font-bold text-gray-800">Kota Administrasi Jakarta Pusat</span>
                </div>
            </div>

            <!-- Info Ongkir & Kurir -->
            <div class="flex items-start gap-3">
                <div class="mt-0.5 text-gray-400 w-5 flex justify-center">
                    <i class="fas fa-truck text-sm"></i>
                </div>
                
                <!-- Wrapper Utama -->
                <div class="flex-1 flex flex-col md:flex-row md:justify-between md:items-end w-full gap-2">
                    
                    <!-- Info Kiri -->
                    <div>
                        <div class="flex flex-wrap items-baseline gap-x-2">
                            <span class="text-gray-500 text-sm">Ongkir mulai</span>
                            <span class="font-bold text-gray-800 text-sm">Rp22.000</span>
                        </div>
                        <div class="text-xs text-gray-500 mt-1 leading-relaxed">
                            Reguler • Estimasi tiba <span class="font-medium text-gray-700">27 - 29 Nov</span>
                        </div>
                    </div>
                    
                    <!-- Tombol Kanan Bawah (Desktop) / Bawah (Mobile) -->
                    <button onclick="openShipmentDialogHandler()" type="button" class="text-primary text-xs font-bold hover:bg-green-50 px-3 py-1.5 rounded transition cursor-pointer flex items-center gap-1 border border-transparent hover:border-green-100 whitespace-nowrap self-start md:self-auto">
                        Lihat Kurir Lainnya 
                        <i class="fas fa-chevron-right text-[10px]"></i>
                    </button>

                </div>
            </div>
        </div>
    </div>
    `;
}

// --- Handler Klik ---
window.openShipmentDialogHandler = function() {
    // 1. Cek apakah fungsi konten tersedia
    if (typeof getShipmentModalContent !== 'function') {
        console.error("Error: shipmentModalContent.js belum dimuat.");
        return;
    }

    // 2. Cek apakah fungsi dialog global tersedia
    if (typeof window.openGlobalDialog !== 'function') {
        console.error("Error: components/UI/dialog.js belum dimuat.");
        // Coba init manual jika script ada tapi belum jalan (jarang terjadi)
        if (typeof renderGlobalDialog === 'function') renderGlobalDialog();
        return;
    }

    // 3. Buka Dialog
    const content = getShipmentModalContent();
    window.openGlobalDialog('Pilihan Pengiriman', content);
};