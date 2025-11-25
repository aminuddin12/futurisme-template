// product.js sekarang fokus pada logika global halaman produk (seperti Etalase, Rekomendasi, dan Utils)

document.addEventListener('DOMContentLoaded', () => {

    if(etalaseContainer) for(let i=1; i<=8; i++) etalaseContainer.innerHTML += createProductCard(i, false);
    if(recContainer) for(let i=1; i<=10; i++) recContainer.innerHTML += createProductCard(i, true);

    const leftBtn = document.getElementById('scroll-left-etalase');
    const rightBtn = document.getElementById('scroll-right-etalase');
    if(leftBtn) leftBtn.onclick = () => etalaseContainer.scrollBy({left: -300, behavior: 'smooth'});
    if(rightBtn) rightBtn.onclick = () => etalaseContainer.scrollBy({left: 300, behavior: 'smooth'});

    // --- 4. UTILS (Dipanggil oleh event onclick di HTML) ---
    
    window.changeImage = (element) => {
        const src = typeof element === 'string' ? element : element.src || element.querySelector('img').src;
        const mainImg = document.getElementById('main-image');
        if(mainImg) mainImg.src = src;
        
        const thumbs = document.querySelectorAll('.thumb-btn');
        thumbs.forEach(t => {
            t.classList.remove('border-2', 'border-primary', 'active');
            t.classList.add('border-gray-200');
        });
        
        if (element instanceof HTMLElement && element.classList.contains('thumb-btn')) {
            element.classList.remove('border-gray-200');
            element.classList.add('border-2', 'border-primary', 'active');
        }
    };
    
    window.selectVariant = (btn, name, price) => {
        document.querySelectorAll('.variant-btn').forEach(b => {
            b.classList.remove('border-primary', 'bg-green-50', 'active');
            b.classList.add('border-gray-200');
        });
        btn.classList.remove('border-gray-200');
        btn.classList.add('border-primary', 'bg-green-50', 'active');
        
        const variantText = document.getElementById('variant-text');
        const variantLabel = document.getElementById('selected-variant-label');
        if(variantText) variantText.innerText = name;
        if(variantLabel) variantLabel.innerText = name;
    };

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    window.openLightbox = (src) => {
        if(!lightbox || !lightboxImg) return;
        lightboxImg.src = src;
        lightbox.classList.remove('hidden', 'opacity-0');
        lightbox.classList.add('flex', 'opacity-100');
        setTimeout(() => lightboxImg.classList.remove('scale-95'), 10);
    };
    window.closeLightbox = () => {
        if(!lightbox) return;
        lightbox.classList.add('opacity-0');
        lightboxImg.classList.add('scale-95');
        setTimeout(() => {
            lightbox.classList.add('hidden');
            lightbox.classList.remove('flex');
        }, 300);
    };
});