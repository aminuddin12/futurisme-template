function renderMainNavCenter() {
    const navCenterHTML = `
    <!-- Main Navbar Center -->
    <div class="container mx-auto px-4 py-3 md:py-4 flex items-center gap-4 md:gap-8 bg-white z-20 relative">
        <!-- Logo -->
        <a href="index.html" class="text-2xl font-extrabold text-primary tracking-tighter flex items-center gap-1 group">
            <i class="fas fa-shopping-bag group-hover:rotate-12 transition-transform"></i>
            <span>SHOP</span>
        </a>
        
        <!-- Search Bar -->
        <div class="flex-1 relative group z-50">
            <div class="relative">
                <input type="text" placeholder="Cari di ShopModern..." class="w-full border border-gray-200 bg-gray-50 rounded-lg py-2.5 px-4 pl-10 focus:outline-none focus:border-primary focus:ring-2 focus:ring-green-100 focus:bg-white transition-all shadow-sm">
                <i class="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors"></i>
            </div>
        </div>

        <!-- User Actions -->
        <div class="flex items-center gap-3 md:gap-6">
            <div class="hidden md:flex gap-2">
                <button class="px-4 py-1.5 rounded-md border border-gray-200 font-bold text-sm text-gray-600 hover:border-primary hover:text-primary hover:bg-green-50 transition-all">Masuk</button>
                <button class="px-4 py-1.5 rounded-md bg-primary font-bold text-sm text-white hover:bg-green-600 hover:shadow-lg hover:shadow-green-200 transition-all transform hover:-translate-y-0.5">Daftar</button>
            </div>
        </div>
    </div>
    `;

    // Inject ke placeholder khusus
    const placeholder = document.getElementById('nav-center-placeholder');
    if (placeholder) {
        placeholder.outerHTML = navCenterHTML;
    }
}