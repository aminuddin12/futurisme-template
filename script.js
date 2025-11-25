if (typeof renderNavbar === 'function') renderNavbar();
if (typeof renderFooter === 'function') renderFooter();
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. INISIALISASI ANIMASI (AOS) ---
    AOS.init({
        once: true, // Animasi hanya terjadi sekali saat scroll
        offset: 50, // Trigger sedikit lebih awal
        duration: 600,
        easing: 'ease-out-cubic',
    });

    // --- 2. DATA DUMMY ---
    const categories = [
        { name: "Gadget", icon: "fa-mobile-alt", color: "bg-blue-50 text-blue-500" },
        { name: "Fashion", icon: "fa-tshirt", color: "bg-orange-50 text-orange-500" },
        { name: "Elektronik", icon: "fa-laptop", color: "bg-purple-50 text-purple-500" },
        { name: "Kecantikan", icon: "fa-spa", color: "bg-pink-50 text-pink-500" },
        { name: "Otomotif", icon: "fa-car", color: "bg-gray-100 text-gray-600" },
        { name: "Olahraga", icon: "fa-futbol", color: "bg-green-50 text-green-600" },
        { name: "Ibu & Bayi", icon: "fa-baby", color: "bg-yellow-50 text-yellow-600" },
        { name: "Voucher", icon: "fa-ticket-alt", color: "bg-red-50 text-red-500" },
    ];

    const products = Array.from({ length: 24 }, (_, i) => ({
        id: i + 1,
        name: `Produk Unggulan Modern Seri ${i + 1} Original`,
        price: (i + 1) * 75000,
        discount: Math.floor(Math.random() * 60) + 10,
        rating: (3.5 + Math.random() * 1.5).toFixed(1),
        sold: Math.floor(Math.random() * 1000) + 50,
        location: ["Jakarta", "Surabaya", "Bandung"][Math.floor(Math.random() * 3)],
        image: `https://dummyimage.com/300x300/f3f4f6/9ca3af&text=Prod-${i+1}`
    }));

    // --- 3. RENDER KATEGORI ---
    const categoryGrid = document.getElementById('category-grid');
    categories.forEach((cat, index) => {
        const div = document.createElement('div');
        // Tambahkan atribut data-aos untuk animasi staggered
        div.setAttribute('data-aos', 'zoom-in');
        div.setAttribute('data-aos-delay', index * 50); // delay bertahap
        
        div.className = "flex flex-col items-center justify-center p-3 rounded-xl border border-transparent hover:border-gray-200 hover:bg-white hover:shadow-lg transition-all cursor-pointer group";
        div.innerHTML = `
            <div class="w-12 h-12 rounded-full ${cat.color} flex items-center justify-center text-xl mb-2 group-hover:scale-110 transition-transform duration-300">
                <i class="fas ${cat.icon}"></i>
            </div>
            <span class="text-xs text-center font-medium text-gray-600 group-hover:text-primary transition-colors">${cat.name}</span>
        `;
        categoryGrid.appendChild(div);
    });

    // --- 4. RENDER PRODUK ---
    const productGrid = document.getElementById('product-grid');
    products.forEach((prod, index) => {
        const card = document.createElement('div');
        const delay = (index % 6) * 100; // Delay reset setiap baris baru (agar tidak terlalu lama menunggu item terakhir)
        
        card.setAttribute('data-aos', 'fade-up');
        card.setAttribute('data-aos-delay', delay);

        card.className = "product-card bg-white border border-gray-100 rounded-xl overflow-hidden relative group cursor-pointer h-full flex flex-col";
        
        // Format Rupiah
        const priceString = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumSignificantDigits: 9 }).format(prod.price);
        const originalPrice = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumSignificantDigits: 9 }).format(prod.price * (100 + prod.discount) / 100);

        card.innerHTML = `
            <div class="relative aspect-square overflow-hidden bg-gray-100">
                <img src="${prod.image}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="${prod.name}">
                
                <div class="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-1 rounded-bl-lg shadow-sm">
                    ${prod.discount}% OFF
                </div>

                <div class="absolute inset-x-0 bottom-0 p-3 flex gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/50 to-transparent pt-8">
                    <button class="flex-1 bg-primary text-white text-xs font-bold py-2 rounded hover:bg-green-600 shadow-lg">Beli</button>
                    <button class="w-8 h-8 bg-white text-primary rounded flex items-center justify-center hover:bg-green-50 shadow-lg"><i class="fas fa-cart-plus"></i></button>
                </div>
            </div>

            <div class="p-3 flex flex-col flex-1">
                <h3 class="text-xs md:text-sm font-medium text-gray-700 line-clamp-2 mb-1 group-hover:text-primary transition-colors leading-relaxed">
                    ${prod.name}
                </h3>
                
                <div class="mt-auto">
                    <div class="flex flex-col mb-1">
                        <span class="text-xs text-gray-400 line-through">${originalPrice}</span>
                        <span class="text-sm md:text-base font-bold text-gray-900">${priceString}</span>
                    </div>
                    
                    <div class="flex items-center gap-1 text-[10px] text-gray-500">
                        <i class="fas fa-star text-yellow-400"></i>
                        <span>${prod.rating}</span>
                        <span class="w-px h-2 bg-gray-300 mx-1"></span>
                        <span>Terjual ${prod.sold}</span>
                    </div>
                    
                    <div class="flex items-center gap-1 mt-2 text-[10px] text-gray-400">
                        <i class="fas fa-map-marker-alt"></i> ${prod.location}
                    </div>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });

    // --- 5. SLIDER LOGIC (Sederhana & Stabil) ---
    const slides = [
        { img: "https://dummyimage.com/900x380/00AA5B/fff&text=Mega+Sale+12.12", title: "Pesta Belanja Akhir Tahun" },
        { img: "https://dummyimage.com/900x380/1F2937/fff&text=Gadget+Baru", title: "Upgrade Gadgetmu" },
        { img: "https://dummyimage.com/900x380/EE4D2D/fff&text=Gratis+Ongkir", title: "Kirim ke Seluruh Indonesia" }
    ];
    
    const sliderWrapper = document.querySelector('.slider-wrapper');
    const dotsContainer = document.getElementById('slider-dots');
    let currentSlide = 0;

    // Build Slides
    slides.forEach((slide, idx) => {
        const div = document.createElement('div');
        div.className = "min-w-full h-full bg-cover bg-center relative";
        div.style.backgroundImage = `url('${slide.img}')`;
        sliderWrapper.appendChild(div);

        // Build Dots
        const dot = document.createElement('button');
        dot.className = `h-2 rounded-full transition-all duration-300 ${idx === 0 ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white'}`;
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    function goToSlide(index) {
        currentSlide = index;
        if (currentSlide >= slides.length) currentSlide = 0;
        if (currentSlide < 0) currentSlide = slides.length - 1;
        
        sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update Dots
        Array.from(dotsContainer.children).forEach((dot, idx) => {
            dot.className = `h-2 rounded-full transition-all duration-300 ${idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white'}`;
        });
    }

    // Auto Slide
    setInterval(() => goToSlide(currentSlide + 1), 5000);
    
    // Event Listeners Buttons
    document.getElementById('next-slide').addEventListener('click', () => goToSlide(currentSlide + 1));
    document.getElementById('prev-slide').addEventListener('click', () => goToSlide(currentSlide - 1));


    // --- 6. LOGIKA FLOATING CART (Interaksi Baloon) ---
    const cartFab = document.getElementById('cart-fab');
    const cartBalloon = document.getElementById('cart-balloon');
    const cartItemsContainer = document.getElementById('cart-items');
    
    // Toggle Balloon
    let isCartOpen = false;
    cartFab.addEventListener('click', (e) => {
        e.stopPropagation();
        isCartOpen = !isCartOpen;
        if(isCartOpen) {
            cartBalloon.classList.remove('scale-0', 'opacity-0');
            cartBalloon.classList.add('scale-100', 'opacity-100');
        } else {
            cartBalloon.classList.add('scale-0', 'opacity-0');
            cartBalloon.classList.remove('scale-100', 'opacity-100');
        }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!cartBalloon.contains(e.target) && !cartFab.contains(e.target) && isCartOpen) {
            isCartOpen = false;
            cartBalloon.classList.add('scale-0', 'opacity-0');
            cartBalloon.classList.remove('scale-100', 'opacity-100');
        }
    });

    // Populate Dummy Cart Items
    const dummyCart = [
        { name: "Wireless Headphone Sony", price: "Rp 1.500.000", img: "text=Headphone" },
        { name: "Mouse Gaming Logitech", price: "Rp 850.000", img: "text=Mouse" },
        { name: "Keyboard Mechanical", price: "Rp 2.150.000", img: "text=Keyboard" }
    ];

    dummyCart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = "flex gap-3 items-center p-2 hover:bg-gray-50 rounded transition";
        itemDiv.innerHTML = `
            <img src="https://dummyimage.com/60x60/eee/999&${item.img}" class="w-12 h-12 rounded object-cover border border-gray-200">
            <div class="flex-1 min-w-0">
                <h5 class="text-xs font-bold text-gray-700 truncate">${item.name}</h5>
                <p class="text-xs text-primary font-medium mt-0.5">${item.price}</p>
            </div>
            <button class="text-gray-400 hover:text-red-500 px-2"><i class="fas fa-trash-alt text-xs"></i></button>
        `;
        cartItemsContainer.appendChild(itemDiv);
    });

    // Flash Sale Slider (Simpel)
    const flashContainer = document.getElementById('flash-sale-slider');
    const flashItems = [
        { name: "TWS Anker", price: "Rp 199rb", img: "text=TWS" },
        { name: "Powerbank", price: "Rp 99rb", img: "text=PB" },
        { name: "Kabel Data", price: "Rp 29rb", img: "text=Cable" }
    ];
    let flashIdx = 0;
    
    function renderFlashItem() {
        const item = flashItems[flashIdx];
        flashContainer.innerHTML = `
            <div class="flex gap-3 items-center h-full animate-[fadeIn_0.5s_ease]">
                <img src="https://dummyimage.com/100x100/fff/000&${item.img}" class="w-20 h-20 rounded object-cover border border-gray-100">
                <div class="flex-1">
                    <div class="text-xs text-gray-500 mb-1">Segera Habis!</div>
                    <div class="font-bold text-gray-800 text-sm mb-1">${item.name}</div>
                    <div class="font-bold text-secondary">${item.price}</div>
                    <div class="w-full bg-gray-200 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div class="bg-secondary h-full w-[80%] animate-[width_1s_ease]"></div>
                    </div>
                </div>
            </div>
        `;
        flashIdx = (flashIdx + 1) % flashItems.length;
    }
    renderFlashItem();
    setInterval(renderFlashItem, 3000);

    // --- 7. LOGIKA HALAMAN PRODUK (Hanya jalan jika ada elemen terkait) ---
if(document.getElementById('main-image')) {
    
    // Logic Ganti Gambar
    window.changeImage = function(src) {
        document.getElementById('main-image').src = src;
        const thumbs = document.querySelectorAll('.thumbnail');
        thumbs.forEach(thumb => {
            if(thumb.querySelector('img')) { // Cek hanya jika thumbnail image
                thumb.classList.remove('border-primary', 'border-2');
                thumb.classList.add('border-gray-200', 'border');
                if(thumb.querySelector('img').src === src) {
                   thumb.classList.remove('border-gray-200', 'border');
                   thumb.classList.add('border-primary', 'border-2');
                }
            }
        });
    };

    // Logic Quantity
    window.updateQty = function(change) {
        const input = document.getElementById('qty-input');
        if(!input) return;
        let val = parseInt(input.value);
        val += change;
        if(val < 1) val = 1;
        input.value = val;
    };

    // Logic Varian Selection
    const variantBtns = document.querySelectorAll('.variant-btn');
    if(variantBtns.length > 0) {
        variantBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                variantBtns.forEach(b => {
                    b.classList.remove('border-primary', 'bg-green-50', 'text-primary', 'border-2');
                    b.classList.add('border-gray-200', 'text-gray-600', 'border');
                });
                this.classList.remove('border-gray-200', 'text-gray-600', 'border');
                this.classList.add('border-primary', 'bg-green-50', 'text-primary', 'border-2');
                const label = document.getElementById('selected-color');
                if(label) label.innerText = this.innerText;
            });
        });
    }
}
});