document.addEventListener('DOMContentLoaded', () => {

    // --- 1. STICKY HEADER & SCROLL SPY ---
    const header = document.getElementById('sticky-product-header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Muncul setelah scroll 100px (melewati header utama)
    const scrollThreshold = 100; 

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;

        // Slide Down Effect
        if (scrollY > scrollThreshold) {
            header.classList.remove('-translate-y-[150%]'); 
        } else {
            header.classList.add('-translate-y-[150%]'); 
        }

        // Scroll Spy
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Adjustment agar aktif sebelum benar-benar sampai di atas
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'border-primary');
            link.classList.add('border-transparent');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('text-primary', 'border-primary');
                link.classList.remove('border-transparent');
            }
        });
    });


    // --- 2. RENDER ULASAN ---
    const reviewsData = [
        { id: 1, user: "Budi Santoso", rating: 5, date: "2 jam lalu", variant: "82Pcs Hijau", content: "Barang mantap, box kokoh, kunci shocknya presisi ga oblak. Pengiriman cepat.", img: ["https://images.tokopedia.net/img/cache/900/VqbcmM/2022/9/22/e7e8c156-324c-4734-9e32-0453c513e9a0.jpg"] },
        { id: 2, user: "Siti Aminah", rating: 5, date: "1 hari lalu", variant: "82Pcs Hijau", content: "Lengkap banget isinya. Suka sama ratchetnya bunyinya halus. Makasih seller bonus sarung tangannya.", img: [] },
        { id: 3, user: "Dedi Corbu", rating: 4, date: "3 hari lalu", variant: "53Pcs Hitam", content: "Kualitas oke untuk harga segini. Pengiriman agak delay dari ekspedisinya.", img: ["https://images.tokopedia.net/img/cache/900/VqbcmM/2023/1/6/6c07a012-6a6c-48c0-8b1b-9e451152a657.jpg"] },
        { id: 4, user: "Anonim", rating: 5, date: "1 minggu lalu", variant: "82Pcs Hijau", content: "Good product quality, good value for money. Terimakasih.", img: [] },
    ];

    const reviewContainer = document.getElementById('reviews-container');
    const reviewFilters = document.querySelectorAll('#review-filters-col button');

    function renderReviews(filter = 'all') {
        reviewContainer.innerHTML = '';
        let filtered = reviewsData;
        if(filter === 'photo') filtered = reviewsData.filter(r => r.img.length > 0);
        else if(filter !== 'all') filtered = reviewsData.filter(r => r.rating == filter);

        if(filtered.length === 0) {
            reviewContainer.innerHTML = '<div class="text-gray-500 text-sm italic py-4">Belum ada ulasan untuk filter ini.</div>';
            return;
        }

        filtered.forEach(r => {
            let imgHtml = '';
            if(r.img.length > 0) {
                imgHtml = `<div class="flex gap-2 mt-2">` + 
                    r.img.map(src => `<img onclick="openLightbox('${src}')" src="${src}" class="w-16 h-16 rounded object-cover cursor-zoom-in border border-gray-200 hover:border-primary">`).join('') +
                `</div>`;
            }

            let stars = '';
            for(let i=1; i<=5; i++) stars += `<i class="fas fa-star text-xs ${i<=r.rating ? 'text-yellow-400' : 'text-gray-200'}"></i>`;

            const card = document.createElement('div');
            card.className = "border-b border-gray-100 pb-6 mb-4 animate-[fadeIn_0.5s]";
            card.innerHTML = `
                <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center gap-2">
                        <div class="font-bold text-xs text-gray-800">${r.user}</div>
                        <span class="text-xs text-gray-400">• ${r.date}</span>
                    </div>
                </div>
                <div class="flex items-center gap-1 mb-2">${stars}</div>
                <div class="inline-block bg-gray-50 px-2 py-0.5 rounded text-[10px] text-gray-500 mb-2">Varian: ${r.variant}</div>
                <p class="text-sm text-gray-700 leading-relaxed">${r.content}</p>
                ${imgHtml}
                <div class="mt-3 flex gap-4 text-xs text-gray-400 font-medium">
                    <button class="hover:text-primary"><i class="far fa-thumbs-up"></i> Membantu</button>
                    <button class="hover:text-primary">Lihat Balasan</button>
                </div>
            `;
            reviewContainer.appendChild(card);
        });
    }
    
    reviewFilters.forEach(btn => {
        btn.addEventListener('click', () => {
            reviewFilters.forEach(b => {
                b.classList.remove('bg-green-50', 'border-primary', 'text-primary', 'shadow-sm');
                b.classList.add('bg-white', 'border-gray-200', 'text-gray-600');
            });
            btn.classList.remove('bg-white', 'border-gray-200', 'text-gray-600');
            btn.classList.add('bg-green-50', 'border-primary', 'text-primary', 'shadow-sm');
            renderReviews(btn.dataset.filter);
        });
    });
    renderReviews();

    // --- 3. RENDER ETALASE & REKOMENDASI ---
    const etalaseContainer = document.getElementById('etalase-container');
    const recContainer = document.getElementById('rekomendasi-grid');
    
    const createProductCard = (i, isGrid) => `
        <div class="${isGrid ? 'border border-gray-200 rounded-lg p-2 hover:shadow-lg transition cursor-pointer bg-white group' : 'min-w-[150px] border border-gray-200 rounded-lg p-2 hover:shadow-md transition cursor-pointer bg-white'}">
            <div class="relative mb-2 rounded overflow-hidden">
                <img src="https://dummyimage.com/150x150/f3f4f6/9ca3af&text=Prod+${i}" class="w-full aspect-square object-cover group-hover:scale-105 transition">
                ${isGrid ? '<div class="absolute top-0 right-0 bg-secondary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-bl">-10%</div>' : ''}
            </div>
            <div class="font-medium text-xs text-gray-700 line-clamp-2 mb-1 h-8 leading-tight">Produk Rekomendasi Unggulan ${i}</div>
            <div class="font-bold text-sm text-gray-800">Rp${(25+i*5)}.000</div>
            ${isGrid ? '<div class="text-[10px] text-gray-400 mt-1"><i class="fas fa-map-marker-alt"></i> Jakarta</div>' : ''}
        </div>
    `;

    for(let i=1; i<=8; i++) etalaseContainer.innerHTML += createProductCard(i, false);
    for(let i=1; i<=10; i++) recContainer.innerHTML += createProductCard(i, true);

    document.getElementById('scroll-left-etalase').onclick = () => etalaseContainer.scrollBy({left: -300, behavior: 'smooth'});
    document.getElementById('scroll-right-etalase').onclick = () => etalaseContainer.scrollBy({left: 300, behavior: 'smooth'});

    // --- 4. UTILS ---
    window.changeImage = (src) => document.getElementById('main-image').src = src;
    
    const qtyInput = document.getElementById('qty-input');
    const subtotalDisplay = document.getElementById('subtotal-display');
    const basePrice = 499000;

    window.updateQty = (change) => {
        let val = parseInt(qtyInput.value) + change;
        if(val < 1) val = 1;
        qtyInput.value = val;
        subtotalDisplay.innerText = 'Rp' + (val * basePrice).toLocaleString('id-ID');
    };
    
    // Logic Pilih Varian
    window.selectVariant = (btn, name, price) => {
        // Reset styles
        document.querySelectorAll('.variant-btn').forEach(b => {
            b.classList.remove('border-primary', 'bg-green-50', 'active');
            b.classList.add('border-gray-200');
        });
        // Set active
        btn.classList.remove('border-gray-200');
        btn.classList.add('border-primary', 'bg-green-50', 'active');
        
        // Update texts
        document.getElementById('variant-text').innerText = name;
        document.getElementById('selected-variant-label').innerText = name;
    };

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    window.openLightbox = (src) => {
        lightboxImg.src = src;
        lightbox.classList.remove('hidden', 'opacity-0');
        lightbox.classList.add('flex', 'opacity-100');
        setTimeout(() => lightboxImg.classList.remove('scale-95'), 10);
    };
    window.closeLightbox = () => {
        lightbox.classList.add('opacity-0');
        lightboxImg.classList.add('scale-95');
        setTimeout(() => {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
        }, 300);
    };
});