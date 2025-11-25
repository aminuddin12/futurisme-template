function getShipmentModalContent() {
    return `
    <div class="space-y-4">
        <!-- Header Info Lokasi -->
        <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <div class="flex items-start gap-3 mb-3">
                <div class="w-5 flex justify-center opacity-70 mt-0.5"><i class="fas fa-map-pin text-gray-600"></i></div>
                <div class="text-sm">
                    <p class="text-gray-500 text-xs mb-0.5">Dikirim dari</p>
                    <p class="font-bold text-gray-800">Kota Administrasi Jakarta Pusat</p>
                </div>
            </div>
            <div class="pl-2.5 ml-2 border-l-2 border-gray-300 border-dashed h-4"></div>
            <div class="flex items-start gap-3 mt-1">
                <div class="w-5 flex justify-center mt-0.5"><i class="fas fa-map-marker-alt text-primary"></i></div>
                <div class="text-sm">
                    <p class="text-gray-500 text-xs mb-0.5">Tujuan Pengiriman</p>
                    <p class="font-bold text-gray-800">Rumah Agung Hadi</p>
                </div>
            </div>
        </div>

        <!-- Info Berat -->
        <div class="flex items-center gap-2 text-xs text-gray-500 px-1">
            <i class="fas fa-weight-hanging"></i>
            <span>Berat 1pcs: <b class="text-gray-800">500gr</b> • Total ongkir dihitung saat checkout</span>
        </div>

        <!-- List Kurir -->
        <div class="space-y-3 pt-2">
            
            <!-- Opsi 1: Standard -->
            <div class="border border-gray-200 rounded-lg p-3 hover:border-primary transition cursor-pointer group">
                <div class="flex justify-between items-center mb-1">
                    <span class="font-bold text-gray-800 text-sm group-hover:text-primary">Standard</span>
                    <span class="font-bold text-gray-800 text-sm">Rp23.500</span>
                </div>
                <p class="text-xs text-gray-500">Estimasi tiba 28 - 29 Nov</p>
            </div>

            <!-- Opsi 2: Reguler (Active/Expanded) -->
            <div class="border border-primary bg-green-50/30 rounded-lg p-3">
                <div class="font-bold text-gray-800 text-sm mb-3">Reguler</div>
                <div class="space-y-3 pl-3 border-l-2 border-gray-200 ml-1">
                    <!-- J&T -->
                    <div class="flex justify-between items-start">
                        <div><div class="font-bold text-gray-700 text-sm">J&T</div><div class="text-xs text-gray-500">Estimasi tiba 27 - 29 Nov</div></div>
                        <div class="font-bold text-gray-800 text-sm">Rp22.000</div>
                    </div>
                    <!-- SiCepat -->
                    <div class="flex justify-between items-start">
                        <div><div class="font-bold text-gray-700 text-sm">SiCepat</div><div class="text-xs text-gray-500">Estimasi tiba 27 - 30 Nov</div></div>
                        <div class="font-bold text-gray-800 text-sm">Rp23.000</div>
                    </div>
                    <!-- JNE -->
                    <div class="flex justify-between items-start">
                        <div><div class="font-bold text-gray-700 text-sm">JNE</div><div class="text-xs text-gray-500">Estimasi tiba 28 - 30 Nov</div></div>
                        <div class="font-bold text-gray-800 text-sm">Rp26.000</div>
                    </div>
                </div>
            </div>

            <!-- Opsi Lainnya -->
            <div class="border border-gray-200 rounded-lg p-3 hover:border-primary transition cursor-pointer opacity-70 hover:opacity-100 flex justify-between items-center">
                <span class="font-bold text-gray-800 text-sm">Kargo</span>
                <span class="text-xs text-gray-400">Cek saat checkout</span>
            </div>
            <div class="border border-gray-200 rounded-lg p-3 hover:border-primary transition cursor-pointer opacity-70 hover:opacity-100 flex justify-between items-center">
                <span class="font-bold text-gray-800 text-sm">Instant 3 Jam</span>
                <span class="text-xs text-gray-400">Cek saat checkout</span>
            </div>
            <div class="border border-gray-200 rounded-lg p-3 hover:border-primary transition cursor-pointer opacity-70 hover:opacity-100 flex justify-between items-center">
                <span class="font-bold text-gray-800 text-sm">Kurir Toko</span>
                <span class="text-xs text-gray-400">Cek saat checkout</span>
            </div>
        </div>
    </div>
    `;
}