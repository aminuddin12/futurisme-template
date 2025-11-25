function getVariantButtonHTML(name, price, image, isActive) {
    // Tentukan kelas aktif/tidak aktif
    const activeClass = isActive 
        ? 'active border-primary bg-green-50 text-primary' 
        : 'border-gray-200 text-gray-600 hover:border-primary';
    
    // Icon centang hanya muncul jika aktif
    const checkIcon = isActive 
        ? '<i class="fas fa-check absolute top-0 right-0 bg-primary text-white text-[8px] p-0.5 rounded-bl"></i>' 
        : '';

    return `
    <button onclick="selectVariant(this, '${name}', ${price})" 
            class="variant-btn ${activeClass} relative border px-3 py-2 rounded-lg text-sm transition flex items-center gap-2 min-w-[100px]">
        <img src="${image}" class="w-8 h-8 rounded object-cover">
        <span>${name}</span>
        ${checkIcon}
    </button>
    `;
}