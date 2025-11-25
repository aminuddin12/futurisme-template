function renderGlobalDialog() {
    // Cek apakah dialog sudah ada agar tidak duplikat
    if (document.getElementById('global-dialog')) return;

    const dialogHTML = `
    <!-- Global Dialog Modal -->
    <div id="global-dialog" class="fixed inset-0 z-[110] hidden items-center justify-center bg-black/50 backdrop-blur-sm opacity-0 transition-opacity duration-300 flex">
        
        <!-- Container Modal -->
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4 m-auto transform scale-95 transition-transform duration-300 relative flex flex-col max-h-[90vh]" id="global-dialog-content">
            
            <!-- Header -->
            <div class="p-4 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
                <h3 class="font-bold text-gray-800" id="global-dialog-title">Judul Dialog</h3>
                <button onclick="closeGlobalDialog()" class="text-gray-400 hover:text-gray-800 transition p-1 focus:outline-none">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            
            <!-- Body (Dynamic Content) -->
            <div class="p-6 overflow-y-auto text-sm text-gray-600 leading-relaxed flex-grow scrollbar-hide" id="global-dialog-body">
                <!-- Content will be injected here -->
            </div>
            
            <!-- Footer -->
            <div class="p-4 border-t border-gray-100 bg-gray-50 rounded-b-xl flex-shrink-0">
                <button onclick="closeGlobalDialog()" class="w-full bg-primary text-white font-bold py-2 rounded-lg hover:bg-green-600 transition shadow-lg shadow-green-100">
                    Tutup
                </button>
            </div>
        </div>
    </div>
    `;

    const placeholder = document.getElementById('dialog-placeholder');
    if (placeholder) {
        placeholder.outerHTML = dialogHTML;
    } else {
        // Fallback: Jika placeholder tidak ada, inject langsung ke body
        document.body.insertAdjacentHTML('beforeend', dialogHTML);
    }
}

// --- GLOBAL UTILS UNTUK DIALOG ---

window.openGlobalDialog = function(title, contentHtml) {
    // Coba render dulu jika elemen belum ada
    if (!document.getElementById('global-dialog')) {
        if(typeof renderGlobalDialog === 'function') renderGlobalDialog();
    }

    const dialog = document.getElementById('global-dialog');
    const contentEl = document.getElementById('global-dialog-content');
    const titleEl = document.getElementById('global-dialog-title');
    const bodyEl = document.getElementById('global-dialog-body');

    if (dialog && titleEl && bodyEl) {
        // Set Content
        titleEl.innerText = title;
        bodyEl.innerHTML = contentHtml;
        
        // Show Animation
        dialog.classList.remove('hidden');
        dialog.classList.add('flex'); 
        
        // Delay sedikit agar transisi CSS berjalan
        setTimeout(() => {
            dialog.classList.remove('opacity-0');
            contentEl.classList.remove('scale-95');
            contentEl.classList.add('scale-100');
        }, 10);
    } else {
        console.error("Gagal membuka dialog: Elemen HTML tidak ditemukan.");
    }
};

window.closeGlobalDialog = function() {
    const dialog = document.getElementById('global-dialog');
    const contentEl = document.getElementById('global-dialog-content');
    
    if (dialog) {
        // Hide Animation
        dialog.classList.add('opacity-0');
        contentEl.classList.remove('scale-100');
        contentEl.classList.add('scale-95');
        
        // Wait transition end
        setTimeout(() => {
            dialog.classList.remove('flex');
            dialog.classList.add('hidden');
        }, 300);
    }
};