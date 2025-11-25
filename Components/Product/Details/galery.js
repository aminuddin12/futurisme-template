// Fungsi ini mengembalikan HTML string, bukan langsung render ke DOM
function getProductGalleryHTML() {
    return `
    <div class="w-full lg:w-[40%] flex-shrink-0" data-aos="fade-right">
        <div class="sticky top-[170px]">
            <div class="rounded-lg overflow-hidden border border-gray-100 mb-3 relative group">
                <img id="main-image" src="https://images.tokopedia.net/img/cache/900/VqbcmM/2022/9/22/e7e8c156-324c-4734-9e32-0453c513e9a0.jpg" class="w-full aspect-square object-contain cursor-zoom-in hover:scale-105 transition-transform duration-500" alt="Produk">
                <div class="absolute top-0 left-0 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-br-lg">Grosir</div>
            </div>
            <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <button onclick="changeImage(this)" class="thumb-btn active border-2 border-primary rounded-lg w-16 h-16 flex-shrink-0 overflow-hidden cursor-pointer">
                    <img src="https://images.tokopedia.net/img/cache/900/VqbcmM/2022/9/22/e7e8c156-324c-4734-9e32-0453c513e9a0.jpg" class="w-full h-full object-cover">
                </button>
                <button onclick="changeImage(this)" class="thumb-btn border border-gray-200 rounded-lg w-16 h-16 flex-shrink-0 overflow-hidden cursor-pointer hover:border-primary">
                    <img src="https://images.tokopedia.net/img/cache/900/VqbcmM/2023/1/6/6c07a012-6a6c-48c0-8b1b-9e451152a657.jpg" class="w-full h-full object-cover">
                </button>
                <button onclick="changeImage(this)" class="thumb-btn border border-gray-200 rounded-lg w-16 h-16 flex-shrink-0 overflow-hidden cursor-pointer hover:border-primary">
                    <img src="https://images.tokopedia.net/img/cache/900/VqbcmM/2022/9/22/8e3906a5-397c-472b-8a9d-16017b203874.jpg" class="w-full h-full object-cover">
                </button>
                <button onclick="changeImage(this)" class="thumb-btn border border-gray-200 rounded-lg w-16 h-16 flex-shrink-0 overflow-hidden cursor-pointer hover:border-primary">
                    <img src="https://images.tokopedia.net/img/cache/900/VqbcmM/2022/9/22/924719e5-9c23-4411-9a73-9a3c6c06a8f1.jpg" class="w-full h-full object-cover">
                </button>
            </div>
            
            <div class="mt-6 border-t border-gray-100 pt-4">
                <h4 class="font-bold text-gray-800 mb-3 text-sm">Ulasan Pilihan</h4>
                <div class="flex gap-2">
                    <div class="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500 cursor-pointer hover:bg-gray-200 border border-gray-200">
                        Foto (150)
                    </div>
                    <div class="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500 cursor-pointer hover:bg-gray-200 border border-gray-200">
                        Video (50)
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}