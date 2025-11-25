function getMainVariantHTML() {
    // Data Varian (Bisa didapat dari API nantinya)
    const variants = [
        { 
            name: '82Pcs Hijau', 
            price: 499000, 
            image: 'https://images.tokopedia.net/img/cache/100-square/VqbcmM/2022/9/22/e7e8c156-324c-4734-9e32-0453c513e9a0.jpg',
            isActive: true 
        },
        { 
            name: '53Pcs Hitam', 
            price: 350000, 
            image: 'https://images.tokopedia.net/img/cache/100-square/VqbcmM/2022/9/22/8e3906a5-397c-472b-8a9d-16017b203874.jpg',
            isActive: false 
        }
    ];

    // Generate HTML Tombol menggunakan komponen variantButton.js
    let buttonsHTML = '';
    if (typeof getVariantButtonHTML === 'function') {
        buttonsHTML = variants.map(v => getVariantButtonHTML(v.name, v.price, v.image, v.isActive)).join('');
    } else {
        buttonsHTML = '<div class="text-red-500">Error: Variant Button Component Missing</div>';
    }

    // Cari varian aktif default untuk label awal
    const activeVariant = variants.find(v => v.isActive) || variants[0];

    return `
    <div class="mb-6 border-b border-gray-100 pb-6">
        <h3 class="font-bold text-gray-700 text-sm mb-3">
            Pilih Varian: <span class="font-normal text-gray-500" id="variant-text">${activeVariant.name}</span>
        </h3>
        <div class="flex flex-wrap gap-3">
            ${buttonsHTML}
        </div>
    </div>
    `;
}