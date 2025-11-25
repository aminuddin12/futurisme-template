function renderMainNavTop() {
    const navTopHTML = `
    <!-- Top Navbar -->
    <div class="bg-gray-100/50 text-[11px] text-gray-500 py-1 hidden md:block">
        <div class="container mx-auto px-4 flex justify-between">
            <div class="flex gap-4">
                <a href="#" class="hover:text-primary transition">Download App</a>
                <a href="#" class="hover:text-primary transition">Tentang Kami</a>
            </div>
            <div>Bantuan & Layanan Pelanggan</div>
        </div>
    </div>
    `;

    // Inject ke placeholder khusus
    const placeholder = document.getElementById('nav-top-placeholder');
    if (placeholder) {
        placeholder.outerHTML = navTopHTML;
    }
}