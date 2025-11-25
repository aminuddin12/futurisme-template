function renderFooter() {
    const footerHTML = `
    <footer class="bg-white border-t border-gray-200 pt-12 pb-8 mt-auto">
        <div class="container mx-auto px-4">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                <div>
                    <div class="flex items-center gap-2 mb-4">
                        <i class="fas fa-shopping-bag text-primary text-2xl"></i>
                        <h4 class="font-bold text-xl text-gray-800">ShopModern</h4>
                    </div>
                    <p class="text-sm text-gray-500 leading-relaxed mb-4">
                        Platform belanja online modern dengan pengalaman visual terbaik, aman, dan terpercaya.
                    </p>
                </div>
                <div>
                    <h4 class="font-bold text-gray-800 mb-4">Bantuan</h4>
                    <ul class="space-y-2 text-sm text-gray-500">
                        <li><a href="#" class="hover:text-primary hover:translate-x-1 inline-block transition">Cara Belanja</a></li>
                        <li><a href="#" class="hover:text-primary hover:translate-x-1 inline-block transition">Pengiriman</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold text-gray-800 mb-4">Perusahaan</h4>
                    <ul class="space-y-2 text-sm text-gray-500">
                        <li><a href="#" class="hover:text-primary hover:translate-x-1 inline-block transition">Tentang Kami</a></li>
                        <li><a href="#" class="hover:text-primary hover:translate-x-1 inline-block transition">Karir</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold text-gray-800 mb-4">Download App</h4>
                    <div class="flex flex-col gap-2">
                        <img src="https://dummyimage.com/140x45/000/fff&text=GooglePlay" class="rounded cursor-pointer hover:opacity-80 transition" alt="Google Play">
                        <img src="https://dummyimage.com/140x45/000/fff&text=AppStore" class="rounded cursor-pointer hover:opacity-80 transition" alt="App Store">
                    </div>
                </div>
            </div>
            <div class="border-t border-gray-100 pt-6 text-center text-gray-400 text-sm">
                &copy; 2025 ShopModern Indonesia.
            </div>
        </div>
    </footer>
    `;

    const placeholder = document.getElementById('footer-placeholder');
    if (placeholder) {
        placeholder.outerHTML = footerHTML;
    }
}