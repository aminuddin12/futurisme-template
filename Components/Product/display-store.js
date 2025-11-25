function renderDisplayStore() {
    const displayStoreHTML = `
    <section id="section-etalase" class="scroll-mt-48 border-t border-gray-100 pt-8">
        <div class="flex justify-between items-center mb-4">
            <h2 class="font-bold text-lg text-gray-800">Lainnya di toko ini</h2>
        </div>
        <div class="relative group">
            <!-- Scroll Buttons -->
            <button id="scroll-left-etalase" class="absolute -left-3 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full w-9 h-9 z-10 flex items-center justify-center border border-gray-100 text-gray-600 hover:text-primary opacity-0 group-hover:opacity-100 transition cursor-pointer">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button id="scroll-right-etalase" class="absolute -right-3 top-1/2 -translate-y-1/2 bg-white shadow-lg rounded-full w-9 h-9 z-10 flex items-center justify-center border border-gray-100 text-gray-600 hover:text-primary opacity-0 group-hover:opacity-100 transition cursor-pointer">
                <i class="fas fa-chevron-right"></i>
            </button>
            
            <!-- Container Produk -->
            <div id="etalase-container" class="flex gap-4 overflow-x-auto scrollbar-hide py-2 scroll-smooth">
                <!-- Produk akan di-inject oleh JS -->
            </div>
        </div>
    </section>
    `;

    const placeholder = document.getElementById('display-store-placeholder');
    if (placeholder) {
        placeholder.outerHTML = displayStoreHTML;
        // Panggil logika inisialisasi setelah HTML masuk ke DOM
        initDisplayStoreLogic();
    }
}

function initDisplayStoreLogic() {
    const etalaseContainer = document.getElementById('etalase-container');
    if (!etalaseContainer) return;

    // Helper function untuk membuat kartu produk etalase
    const createEtalaseCard = (i) => `
        <div class="min-w-[150px] border border-gray-200 rounded-lg p-2 hover:shadow-md transition cursor-pointer bg-white group">
            <div class="relative mb-2 rounded overflow-hidden">
                <img src="https://dummyimage.com/150x150/f3f4f6/9ca3af&text=Prod+${i}" class="w-full aspect-square object-cover group-hover:scale-105 transition">
            </div>
            <div class="font-medium text-xs text-gray-700 line-clamp-2 mb-1 h-8 leading-tight">Produk Toko ${i}</div>
            <div class="font-bold text-sm text-gray-800">Rp${(25+i*5)}.000</div>
        </div>
    `;

    // Render 8 produk dummy
    etalaseContainer.innerHTML = '';
    for(let i=1; i<=8; i++) {
        etalaseContainer.innerHTML += createEtalaseCard(i);
    }

    // Scroll Buttons Logic
    const leftBtn = document.getElementById('scroll-left-etalase');
    const rightBtn = document.getElementById('scroll-right-etalase');
    
    if(leftBtn) leftBtn.onclick = () => etalaseContainer.scrollBy({left: -300, behavior: 'smooth'});
    if(rightBtn) rightBtn.onclick = () => etalaseContainer.scrollBy({left: 300, behavior: 'smooth'});
}