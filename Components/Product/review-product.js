function renderReviewProduct() {
    const reviewHTML = `
    <section id="section-ulasan" class="scroll-mt-48 border-t border-gray-100 pt-8">
        <h2 class="font-bold text-lg text-gray-800 mb-6">Ulasan Pembeli</h2>
        <div class="flex flex-col md:flex-row gap-8">
            
            <!-- Filter Kiri -->
            <div class="w-full md:w-[25%] flex-shrink-0">
                <div class="bg-white border border-gray-100 rounded-lg p-4 shadow-sm sticky top-[180px] z-20">
                    <div class="flex items-end gap-2 mb-4">
                        <span class="text-5xl font-extrabold text-gray-800">4.9</span>
                        <span class="text-gray-400 text-sm mb-1">/ 5.0</span>
                    </div>
                    <div class="flex items-center gap-1 text-yellow-400 text-xs mb-4">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                        <span class="text-gray-400 ml-2 text-[10px]">(1.2rb ulasan)</span>
                    </div>
                    <div class="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Filter</div>
                    <div class="flex flex-col gap-2" id="review-filters-col">
                        <button class="text-left px-3 py-2 rounded bg-green-50 border border-primary text-primary text-xs font-bold shadow-sm transition-all" data-filter="all">Semua</button>
                        <button class="text-left px-3 py-2 rounded bg-white border border-gray-200 text-gray-600 text-xs hover:border-primary hover:text-primary transition-all" data-filter="photo">Dengan Foto</button>
                        <button class="text-left px-3 py-2 rounded bg-white border border-gray-200 text-gray-600 text-xs hover:border-primary hover:text-primary transition-all" data-filter="5">Bintang 5</button>
                        <button class="text-left px-3 py-2 rounded bg-white border border-gray-200 text-gray-600 text-xs hover:border-primary hover:text-primary transition-all" data-filter="4">Bintang 4</button>
                    </div>
                </div>
            </div>

            <!-- List Ulasan Kanan -->
            <div class="flex-1" id="reviews-container">
                <!-- Konten akan diisi oleh JS di bawah -->
                <div class="animate-pulse space-y-4">
                    <div class="h-24 bg-gray-100 rounded-lg"></div>
                    <div class="h-24 bg-gray-100 rounded-lg"></div>
                </div>
            </div>
        </div>
    </section>
    `;

    const placeholder = document.getElementById('review-product-placeholder');
    if (placeholder) {
        placeholder.outerHTML = reviewHTML;
        // Setelah HTML masuk, jalankan logikanya
        initReviewLogic();
    }
}

// --- LOGIKA INTERAKSI ULASAN ---
function initReviewLogic() {
    // Data Dummy (Dipindahkan dari product.js)
    const reviewsData = [
        { id: 1, user: "Budi Santoso", rating: 5, date: "2 jam lalu", variant: "82Pcs Hijau", content: "Barang mantap, box kokoh, kunci shocknya presisi ga oblak. Pengiriman cepat.", img: ["https://images.tokopedia.net/img/cache/900/VqbcmM/2022/9/22/e7e8c156-324c-4734-9e32-0453c513e9a0.jpg"] },
        { id: 2, user: "Siti Aminah", rating: 5, date: "1 hari lalu", variant: "82Pcs Hijau", content: "Lengkap banget isinya. Suka sama ratchetnya bunyinya halus. Makasih seller bonus sarung tangannya.", img: [] },
        { id: 3, user: "Dedi Corbu", rating: 4, date: "3 hari lalu", variant: "53Pcs Hitam", content: "Kualitas oke untuk harga segini. Pengiriman agak delay dari ekspedisinya.", img: ["https://images.tokopedia.net/img/cache/900/VqbcmM/2023/1/6/6c07a012-6a6c-48c0-8b1b-9e451152a657.jpg"] },
        { id: 4, user: "Anonim", rating: 5, date: "1 minggu lalu", variant: "82Pcs Hijau", content: "Good product quality, good value for money. Terimakasih.", img: [] },
        { id: 5, user: "Rian Ekky", rating: 3, date: "2 minggu lalu", variant: "53Pcs Hitam", content: "Box ada retak dikit di ujung, tapi isinya aman.", img: [] },
    ];

    const reviewContainer = document.getElementById('reviews-container');
    const reviewFilters = document.querySelectorAll('#review-filters-col button');

    function renderReviews(filter = 'all') {
        if(!reviewContainer) return;
        reviewContainer.innerHTML = '';
        
        let filtered = reviewsData;
        if(filter === 'photo') filtered = reviewsData.filter(r => r.img.length > 0);
        else if(filter !== 'all') filtered = reviewsData.filter(r => r.rating == filter);

        if(filtered.length === 0) {
            reviewContainer.innerHTML = '<div class="text-gray-500 text-sm italic py-8 text-center border border-dashed border-gray-200 rounded-lg">Belum ada ulasan untuk filter ini.</div>';
            return;
        }

        filtered.forEach(r => {
            let imgHtml = '';
            if(r.img.length > 0) {
                imgHtml = `<div class="flex gap-2 mt-3">` + 
                    r.img.map(src => `<img onclick="openLightbox('${src}')" src="${src}" class="w-16 h-16 rounded-lg object-cover cursor-zoom-in border border-gray-200 hover:border-primary transition">`).join('') +
                `</div>`;
            }

            let stars = '';
            for(let i=1; i<=5; i++) stars += `<i class="fas fa-star text-xs ${i<=r.rating ? 'text-yellow-400' : 'text-gray-200'}"></i>`;

            const card = document.createElement('div');
            card.className = "border-b border-gray-100 pb-6 mb-4 animate-[fadeIn_0.5s]";
            card.innerHTML = `
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-3">
                        <div class="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">${r.user.charAt(0)}</div>
                        <div>
                            <div class="font-bold text-sm text-gray-800">${r.user}</div>
                            <div class="text-xs text-gray-400">${r.date}</div>
                        </div>
                    </div>
                </div>
                <div class="flex items-center gap-2 mb-2">
                    <div class="flex">${stars}</div>
                    <div class="inline-block bg-gray-50 px-2 py-0.5 rounded text-[10px] text-gray-500">Varian: ${r.variant}</div>
                </div>
                <p class="text-sm text-gray-700 leading-relaxed">${r.content}</p>
                ${imgHtml}
                <div class="mt-4 flex gap-6 text-xs text-gray-400 font-medium border-t border-gray-50 pt-3">
                    <button class="hover:text-primary flex items-center gap-1 transition"><i class="far fa-thumbs-up"></i> Membantu</button>
                    <button class="hover:text-primary flex items-center gap-1 transition">Lihat Balasan</button>
                </div>
            `;
            reviewContainer.appendChild(card);
        });
    }
    
    // Event Listener untuk Filter
    if(reviewFilters.length > 0) {
        reviewFilters.forEach(btn => {
            btn.addEventListener('click', () => {
                reviewFilters.forEach(b => {
                    b.classList.remove('bg-green-50', 'border-primary', 'text-primary', 'shadow-sm', 'font-bold');
                    b.classList.add('bg-white', 'border-gray-200', 'text-gray-600');
                });
                btn.classList.remove('bg-white', 'border-gray-200', 'text-gray-600');
                btn.classList.add('bg-green-50', 'border-primary', 'text-primary', 'shadow-sm', 'font-bold');
                renderReviews(btn.dataset.filter);
            });
        });
    }

    // Initial Render
    renderReviews();
}