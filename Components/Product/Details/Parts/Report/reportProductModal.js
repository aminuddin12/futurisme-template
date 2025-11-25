function renderReportModal() {
    // Cek jika modal sudah ada di DOM
    if (document.getElementById('report-product-modal')) return;

    const modalHTML = `
    <div id="report-product-modal" class="fixed inset-0 z-[120] hidden items-center justify-center bg-black/50 backdrop-blur-sm opacity-0 transition-opacity duration-300 flex">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 m-auto transform scale-95 transition-transform duration-300 relative flex flex-col max-h-[90vh]">
            
            <!-- Header -->
            <div class="p-4 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
                <h5 class="font-bold text-gray-800 text-lg">Laporkan Produk</h5>
                <button onclick="closeReportModal()" class="text-gray-400 hover:text-gray-800 transition p-1">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>

            <!-- Body -->
            <div class="p-6 overflow-y-auto scrollbar-hide flex-grow">
                <p class="text-sm font-bold text-gray-800 mb-4">Pilih kategori pelanggaran yang terjadi pada produk ini</p>
                
                <!-- List Opsi Pelanggaran -->
                <div class="space-y-4">
                    
                    <!-- Opsi 1 -->
                    <label class="flex items-start gap-3 cursor-pointer group">
                        <div class="relative flex items-center mt-0.5">
                            <input type="radio" name="report_reason" class="peer h-4 w-4 border-gray-300 text-primary focus:ring-primary">
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-bold text-gray-700 group-hover:text-primary transition">Produk Palsu atau Imitasi</p>
                            <p class="text-xs text-gray-500 mt-1">Konten produk mengandung informasi yang menandakan bahwa produk palsu.</p>
                        </div>
                    </label>

                    <!-- Opsi 2 -->
                    <label class="flex items-start gap-3 cursor-pointer group">
                        <div class="relative flex items-center mt-0.5">
                            <input type="radio" name="report_reason" class="peer h-4 w-4 border-gray-300 text-primary focus:ring-primary">
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-bold text-gray-700 group-hover:text-primary transition">Indikasi Penipuan & Manipulasi Transaksi</p>
                            <p class="text-xs text-gray-500 mt-1">Produk memiliki indikasi penipuan, manipulasi kategori, transaksi, dan reputasi.</p>
                        </div>
                    </label>

                    <!-- Opsi 3 -->
                    <label class="flex items-start gap-3 cursor-pointer group">
                        <div class="relative flex items-center mt-0.5">
                            <input type="radio" name="report_reason" class="peer h-4 w-4 border-gray-300 text-primary focus:ring-primary">
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-bold text-gray-700 group-hover:text-primary transition">Produk Dewasa & Pornografi</p>
                            <p class="text-xs text-gray-500 mt-1">Produk dengan gambar, judul, atau deskripsi yang melanggar norma kesusilaan.</p>
                        </div>
                    </label>

                    <!-- Opsi 4 -->
                    <label class="flex items-start gap-3 cursor-pointer group">
                        <div class="relative flex items-center mt-0.5">
                            <input type="radio" name="report_reason" class="peer h-4 w-4 border-gray-300 text-primary focus:ring-primary">
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-bold text-gray-700 group-hover:text-primary transition">Produk Ilegal dan Berbahaya</p>
                            <p class="text-xs text-gray-500 mt-1">Menjual produk yang dilarang dalam syarat dan ketentuan.</p>
                        </div>
                    </label>

                    <!-- Text Area (Contoh Kondisional, bisa ditampilkan selalu atau saat dipilih) -->
                    <div class="mt-4 pt-4 border-t border-gray-100">
                        <p class="text-sm font-bold text-gray-700 mb-2">Detail Pelanggaran <span class="text-red-500 text-xs ml-1">Wajib</span></p>
                        <textarea class="w-full border border-gray-300 rounded-lg p-3 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition" rows="3" placeholder="Jelaskan detail laporan Anda..."></textarea>
                        <div class="flex justify-between text-xs text-gray-400 mt-1">
                            <span>Min. 30 karakter</span>
                            <span>0/30</span>
                        </div>
                    </div>

                    <!-- Upload Foto -->
                    <div class="mt-2">
                        <p class="text-sm font-bold text-gray-700 mb-1">Foto bukti laporan (0/3)</p>
                        <p class="text-xs text-gray-500 mb-2">Upload foto bukti pelanggaran.</p>
                        <div class="border-2 border-dashed border-gray-300 rounded-lg p-4 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-gray-50 transition w-20 h-20">
                            <i class="fas fa-camera text-gray-400 text-2xl"></i>
                        </div>
                    </div>

                </div>
            </div>

            <!-- Footer -->
            <div class="p-4 border-t border-gray-100 bg-white rounded-b-xl flex-shrink-0 flex flex-col gap-3">
                <div class="flex items-start gap-2 bg-gray-50 p-3 rounded-lg">
                    <input type="checkbox" id="confirm-report" class="mt-0.5">
                    <label for="confirm-report" class="text-xs text-gray-600 cursor-pointer">Saya menyatakan bahwa segala informasi yang dilaporkan memang benar.</label>
                </div>
                
                <div class="flex gap-3">
                    <button onclick="closeReportModal()" class="flex-1 border border-gray-300 text-gray-600 font-bold py-2 rounded-lg hover:bg-gray-50 transition">Batalkan</button>
                    <button disabled class="flex-1 bg-gray-200 text-gray-400 font-bold py-2 rounded-lg cursor-not-allowed">Laporkan</button>
                </div>
            </div>
        </div>
    </div>
    `;

    // Inject ke body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// --- GLOBAL UTILS ---

window.openReportModal = function() {
    // Pastikan modal dirender
    renderReportModal();

    const modal = document.getElementById('report-product-modal');
    const content = modal.querySelector('div'); // Container konten dalam modal

    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        setTimeout(() => {
            modal.classList.remove('opacity-0');
            content.classList.remove('scale-95');
            content.classList.add('scale-100');
        }, 10);
    }
};

window.closeReportModal = function() {
    const modal = document.getElementById('report-product-modal');
    const content = modal.querySelector('div');

    if (modal) {
        modal.classList.add('opacity-0');
        content.classList.remove('scale-100');
        content.classList.add('scale-95');
        setTimeout(() => {
            modal.classList.remove('flex');
            modal.classList.add('hidden');
        }, 300);
    }
};