function getCardStoreHTML() {
    return `
    <div class="py-4 border-t border-b border-gray-100">
        <div class="flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
            
            <!-- Bagian Kiri: Logo & Nama Toko -->
            <div class="flex items-center gap-4 flex-1">
                <div class="relative shrink-0">
                    <img src="https://images.tokopedia.net/img/cache/215-square/aphluv/1997/1/1/e37031142460465ba16fc984f09affff~.image" 
                         class="w-14 h-14 rounded-full border border-gray-100 object-cover" 
                         alt="Logo Collins Official">
                    <img src="https://images.tokopedia.net/img/official_store_badge_2.png" 
                         class="absolute -bottom-1 -right-1 w-5 h-5" 
                         alt="Official Store Badge">
                </div>
                <div>
                    <div class="flex items-center gap-2 mb-1">
                        <h2 class="font-bold text-gray-800 text-base">Collins Official</h2>
                        <img src="https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/official_store/badge_os.png~tplv-zr7vqa5nfb-image.image" 
                             class="h-4 w-auto" 
                             alt="Official Store Text">
                    </div>
                    <div class="text-xs text-green-600 font-bold flex items-center gap-1">
                        <span class="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Online
                        <span class="text-gray-300 mx-1">|</span>
                        <span class="text-gray-500 font-normal">Kab. Tangerang</span>
                    </div>
                </div>
            </div>

            <!-- Bagian Kanan: Tombol & Statistik -->
            <div class="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                
                <!-- Statistik Toko (Rating & Waktu Proses) -->
                <div class="flex gap-4 md:gap-6 border-r border-gray-200 pr-6 md:block hidden">
                    <div class="flex items-center gap-2 mb-1">
                        <img src="https://images.tokopedia.net/img/pdp/icons/shopcredibility/action-star-light.jpg" class="w-4 h-4" alt="Star">
                        <p class="text-sm">
                            <span class="font-bold text-gray-800">4.9</span> 
                            <span class="text-gray-500 text-xs">(87,3 rb)</span>
                        </p>
                    </div>
                    <div class="flex items-center gap-2">
                        <img src="https://images.tokopedia.net/img/pdp/icons/shopcredibility/general-clock-light.jpg" class="w-4 h-4" alt="Clock">
                        <p class="text-sm">
                            <span class="font-bold text-gray-800">± 1 jam</span> 
                            <span class="text-gray-500 text-xs">pesanan diproses</span>
                        </p>
                    </div>
                </div>

                <!-- Tombol Follow -->
                <button class="border border-primary text-primary px-8 py-2 rounded-lg text-sm font-bold hover:bg-green-50 transition flex-shrink-0 w-full md:w-auto">
                    Follow
                </button>
            </div>
        </div>

        <!-- Mobile Only Stats (Tampil hanya di layar kecil) -->
        <div class="flex justify-between mt-4 pt-4 border-t border-gray-50 md:hidden">
             <div class="flex items-center gap-2">
                <img src="https://images.tokopedia.net/img/pdp/icons/shopcredibility/action-star-light.jpg" class="w-4 h-4">
                <p class="text-xs">
                    <span class="font-bold text-gray-800">4.9</span> 
                    <span class="text-gray-500">(87,3 rb)</span>
                </p>
            </div>
            <div class="flex items-center gap-2">
                <img src="https://images.tokopedia.net/img/pdp/icons/shopcredibility/general-clock-light.jpg" class="w-4 h-4">
                <p class="text-xs">
                    <span class="font-bold text-gray-800">± 1 jam</span> 
                    <span class="text-gray-500">pesanan diproses</span>
                </p>
            </div>
        </div>
    </div>
    `;
}