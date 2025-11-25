function renderRecomendationProduct() {
    const recomendationHTML = `
    <section id="section-rekomendasi" class="scroll-mt-36 border-t border-gray-100 pt-8">
        <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-lg text-gray-800">Rekomendasi untuk Anda</h2>
            <a href="#" class="text-primary font-bold text-sm">Lihat Semua</a>
        </div>
        <div id="rekomendasi-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            <!-- Produk akan di-inject oleh JS -->
            <div class="col-span-full text-center py-10 text-gray-400">Memuat rekomendasi...</div>
        </div>
    </section>
    `;

    const placeholder = document.getElementById('recomendation-product-placeholder');
    if (placeholder) {
        placeholder.outerHTML = recomendationHTML;
        // Panggil logika inisialisasi setelah HTML dirender
        initRecomendationLogic();
    }
}

function initRecomendationLogic() {
    const recContainer = document.getElementById('rekomendasi-grid');
    
    if (!recContainer) return;

    // Bersihkan loading text
    recContainer.innerHTML = '';

    // Helper untuk membuat kartu produk (Sama seperti di product.js sebelumnya)
    const createRecProductCard = (i) => `
        <div class="border border-gray-200 rounded-lg p-2 hover:shadow-lg transition cursor-pointer bg-white group">
            <div class="relative mb-2 rounded overflow-hidden">
                <img src="https://dummyimage.com/150x150/f3f4f6/9ca3af&text=Prod+${i}" class="w-full aspect-square object-cover group-hover:scale-105 transition">
                <div class="absolute top-0 right-0 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-bl">-10%</div>
            </div>
            <div class="font-medium text-xs text-gray-700 line-clamp-2 mb-1 h-8 leading-tight">Produk Rekomendasi Unggulan ${i}</div>
            <div class="font-bold text-sm text-gray-800">Rp${(25+i*5)}.000</div>
            <div class="text-[10px] text-gray-400 mt-1"><i class="fas fa-map-marker-alt"></i> Jakarta</div>
        </div>
    `;

    // Generate 10 produk rekomendasi
    for(let i=1; i<=10; i++) {
        recContainer.innerHTML += createRecProductCard(i);
    }
}