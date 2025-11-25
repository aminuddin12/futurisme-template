function renderProductDetailCartWidget() {
    const widgetHTML = `
    <div class="hidden lg:block w-[27%] flex-shrink-0 relative">
        <div class="sticky top-[130px] border border-gray-200 rounded-xl p-4 shadow-sm bg-white z-30 transition-all duration-300">
            <h3 class="font-bold text-gray-800 text-sm mb-4">Atur jumlah</h3>
            
            <div class="flex items-center gap-3 mb-4">
                <div class="flex items-center border border-gray-300 rounded-lg h-8">
                    <button class="w-8 h-full text-gray-500 hover:text-primary flex items-center justify-center transition" onclick="updateCartWidgetQty(-1)">
                        <i class="fas fa-minus text-xs"></i>
                    </button>
                    <input type="text" value="1" class="w-10 h-full text-center text-sm font-bold text-gray-700 outline-none border-x border-gray-300" id="widget-qty-input" readonly>
                    <button class="w-8 h-full text-primary hover:text-green-700 flex items-center justify-center transition" onclick="updateCartWidgetQty(1)">
                        <i class="fas fa-plus text-xs"></i>
                    </button>
                </div>
                <div class="text-xs text-gray-500">Stok: <b>975</b></div>
            </div>
            
            <div class="flex justify-between items-center mb-6">
                <span class="text-gray-500 text-sm">Subtotal</span>
                <span class="font-bold text-lg text-gray-800" id="widget-subtotal-display">Rp499.000</span>
            </div>
            
            <div class="flex flex-col gap-2.5">
                <button class="w-full bg-primary text-white font-bold py-2.5 rounded-lg hover:bg-green-600 shadow-lg shadow-green-100 text-sm flex items-center justify-center gap-2 transition">
                    <i class="fas fa-plus"></i> Keranjang
                </button>
                <button class="w-full border border-primary text-primary font-bold py-2.5 rounded-lg hover:bg-green-50 text-sm transition">
                    Beli Langsung
                </button>
            </div>

            <div class="flex justify-between mt-4 text-xs font-bold text-gray-500 px-2 pt-3 border-t border-gray-100">
                <div class="cursor-pointer hover:text-primary flex items-center gap-1 transition"><i class="fas fa-comment-dots"></i> Chat</div>
                <div class="cursor-pointer hover:text-primary flex items-center gap-1 transition"><i class="fas fa-heart"></i> Wishlist</div>
                <div class="cursor-pointer hover:text-primary flex items-center gap-1 transition"><i class="fas fa-share-alt"></i> Share</div>
            </div>
        </div>
    </div>
    `;

    const placeholder = document.getElementById('product-cart-widget-placeholder');
    if (placeholder) {
        placeholder.outerHTML = widgetHTML;
    }
}

// --- LOGIKA WIDGET (Dipindah ke sini agar mandiri) ---

// Harga Dasar (Bisa diambil dari API/Data Produk nanti)
const BASE_PRICE = 499000;

// Fungsi Update Qty Khusus Widget ini
// Diberi nama unik agar tidak bentrok jika ada fungsi global lain
window.updateCartWidgetQty = function(change) {
    const input = document.getElementById('widget-qty-input');
    const display = document.getElementById('widget-subtotal-display');
    
    if(!input) return;
    
    let val = parseInt(input.value) + change;
    if(val < 1) val = 1;
    // Jika ada stok max, tambahkan logika: if(val > maxStock) val = maxStock;
    
    input.value = val;
    
    if(display) {
        const total = val * BASE_PRICE;
        display.innerText = 'Rp' + total.toLocaleString('id-ID');
    }
};