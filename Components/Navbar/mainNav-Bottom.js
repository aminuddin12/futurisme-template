function renderMainNavBottom() {
    const navBottomHTML = `
    <!-- Nav-link (Target yang akan disembunyikan) -->
    <div class="border-t border-gray-100 bg-white transition-all duration-300 origin-top overflow-hidden" id="nav-links-container">
        <div class="container mx-auto px-4">
            <nav class="flex gap-6 text-sm font-medium text-gray-500 overflow-x-auto py-3 scrollbar-hide">
                <a href="#" class="text-primary whitespace-nowrap border-b-2 border-primary pb-1">Rekomendasi</a>
                <a href="#" class="hover:text-primary whitespace-nowrap transition pb-1 hover:border-b-2 hover:border-gray-200">Gadget</a>
                <a href="#" class="hover:text-primary whitespace-nowrap transition pb-1 hover:border-b-2 hover:border-gray-200">Fashion Pria</a>
                <a href="#" class="hover:text-primary whitespace-nowrap transition pb-1 hover:border-b-2 hover:border-gray-200">Fashion Wanita</a>
                <a href="#" class="hover:text-primary whitespace-nowrap transition pb-1 hover:border-b-2 hover:border-gray-200">Elektronik</a>
                <a href="#" class="hover:text-primary whitespace-nowrap transition pb-1 hover:border-b-2 hover:border-gray-200">Rumah Tangga</a>
            </nav>
        </div>
    </div>
    `;

    // Kita kembalikan string HTML saja agar bisa disuntikkan oleh parent (main-nav.js)
    // Atau bisa juga langsung inject ke placeholder jika ada.
    // Sesuai pola sebelumnya, mari kita inject langsung ke placeholder khusus.
    
    const placeholder = document.getElementById('nav-bottom-placeholder');
    if (placeholder) {
        placeholder.outerHTML = navBottomHTML;
        initNavBottomScrollLogic(); // Inisialisasi logika scroll setelah render
    }
}

function initNavBottomScrollLogic() {
    const navLinksContainer = document.getElementById('nav-links-container');
    if (!navLinksContainer) return;

    let lastScrollY = window.scrollY;

    // Set state awal
    navLinksContainer.style.maxHeight = '100px'; 
    navLinksContainer.style.opacity = '1';

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const isAtTop = currentScrollY < 50; 
        const isScrollingDown = currentScrollY > lastScrollY;
        
        if (isAtTop) {
            // Di Paling Atas: Tampilkan penuh
            navLinksContainer.style.maxHeight = '100px'; 
            navLinksContainer.style.opacity = '1';
            navLinksContainer.style.marginTop = '0';
        } else if (isScrollingDown) {
            // Scroll Turun (dan bukan di top): Sembunyikan
            navLinksContainer.style.maxHeight = '0px';
            navLinksContainer.style.opacity = '0';
            navLinksContainer.style.marginTop = '-10px'; 
        } else {
            // Scroll Naik: Tampilkan kembali
            navLinksContainer.style.maxHeight = '100px';
            navLinksContainer.style.opacity = '1';
            navLinksContainer.style.marginTop = '0';
        }

        lastScrollY = currentScrollY;
    }, { passive: true });
}