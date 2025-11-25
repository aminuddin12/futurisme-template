function renderProductHeader() {
    const headerHTML = `
    <div id="sticky-product-header" class="fixed left-0 w-full bg-white shadow-md z-40 transform -translate-y-[150%] transition-all duration-300 ease-in-out border-b border-gray-200 hidden md:block" style="top: 60px;">
        <div class="container mx-auto px-6 h-14 flex items-center justify-between">
            <!-- Kiri: Nama Produk -->
            <div class="w-1/4 truncate font-bold text-gray-800 text-sm pr-4 cursor-pointer hover:text-primary transition" onclick="window.scrollTo({top: 0, behavior: 'smooth'})">
                ISKU Tool Kit Set 82pcs Kunci Shock...
            </div>

            <!-- Tengah: Tab Navigasi -->
            <div class="flex-1 flex justify-center gap-8 text-sm font-bold text-gray-500 h-full">
                <a href="#section-detail" data-target="section-detail" class="nav-link h-full flex items-center border-b-2 border-transparent hover:text-primary transition px-2">Detail</a>
                <a href="#section-ulasan" data-target="section-ulasan" class="nav-link h-full flex items-center border-b-2 border-transparent hover:text-primary transition px-2">Ulasan</a>
                <a href="#section-etalase" data-target="section-etalase" class="nav-link h-full flex items-center border-b-2 border-transparent hover:text-primary transition px-2">Etalase</a>
                <a href="#section-rekomendasi" data-target="section-rekomendasi" class="nav-link h-full flex items-center border-b-2 border-transparent hover:text-primary transition px-2">Rekomendasi</a>
            </div>

            <!-- Kanan: Lokasi Dropdown -->
            <div class="w-1/3 flex justify-end">
                <div class="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition group relative">
                    <i class="fas fa-map-marker-alt text-primary"></i>
                    <div class="text-xs text-right leading-tight">
                        <div class="text-gray-500">Dikirim ke</div>
                        <div class="font-bold text-gray-800 truncate max-w-[120px]">Rumah Aminudzin <i class="fas fa-chevron-down text-[10px] ml-1"></i></div>
                    </div>
                    
                    <!-- Dropdown Content -->
                    <div class="absolute top-full right-0 mt-2 w-72 bg-white shadow-xl rounded-lg border border-gray-100 p-4 hidden group-hover:block animate-[fadeIn_0.2s]">
                        <div class="font-bold text-sm mb-3">Pilih Alamat Pengiriman</div>
                        <div class="p-3 bg-green-50 border border-primary/30 rounded-lg text-xs mb-2 cursor-pointer relative">
                            <i class="fas fa-check-circle text-primary absolute top-3 right-3"></i>
                            <span class="font-bold text-gray-700 block mb-1">Rumah Aminudzin</span>
                            <span class="text-gray-500">Jl. Mawar No. 12, Jakarta Selatan, DKI Jakarta 12430</span>
                        </div>
                        <div class="p-3 hover:bg-gray-50 border border-gray-200 rounded-lg text-xs cursor-pointer">
                            <span class="font-bold text-gray-700 block mb-1">Kantor</span>
                            <span class="text-gray-500">Gedung Cyber Lt. 2, Jakarta Pusat</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    const placeholder = document.getElementById('product-header-placeholder');
    if (placeholder) {
        placeholder.outerHTML = headerHTML;
    }

    initStickyHeaderLogic();
}

function initStickyHeaderLogic() {
    const stickyHeader = document.getElementById('sticky-product-header');
    if (!stickyHeader) return;

    const navLinks = stickyHeader.querySelectorAll('.nav-link');
    let lastScrollY = window.scrollY;
    const showThreshold = 200; // Header muncul setelah scroll 200px

    // Click Handler untuk Smooth Scroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const headerHeight = 140; 
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    function handleScroll() {
        const currentScrollY = window.scrollY;
        const scrollingDown = currentScrollY > lastScrollY;

        // --- LOGIKA VISIBILITY ---
        if (currentScrollY > showThreshold) {
            stickyHeader.classList.remove('-translate-y-[150%]');
        } else {
            stickyHeader.classList.add('-translate-y-[150%]');
        }

        // --- LOGIKA POSISI TOP (SINKRONISASI DENGAN NAVLINK) ---
        // Navbar Utama height = 60px (Fixed)
        // Nav Link height estimasi = 45px
        
        if (scrollingDown) {
            // 1. Scroll ke Bawah -> Nav Link di main-nav.js disembunyikan
            // Header Produk NAIK menempati posisi yang ditinggalkan Nav Link
            stickyHeader.style.top = '100px'; 
        } else {
            // 2. Scroll ke Atas -> Nav Link di main-nav.js muncul
            // Header Produk TURUN agar berada di bawah Nav Link
            // 60px (Navbar) + 45px (Nav Link) = 105px
            stickyHeader.style.top = '150px'; 
        }

        // --- SCROLL SPY ---
        let currentSectionId = '';
        const sections = Array.from(navLinks).map(link => {
            const id = link.getAttribute('data-target');
            return document.getElementById(id);
        }).filter(sec => sec !== null);

        const scrollPosition = currentScrollY + 180; 

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('text-primary', 'border-primary');
            link.classList.add('border-transparent');
            
            if (link.getAttribute('data-target') === currentSectionId) {
                link.classList.add('text-primary', 'border-primary');
                link.classList.remove('border-transparent');
            }
        });

        lastScrollY = currentScrollY;
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}