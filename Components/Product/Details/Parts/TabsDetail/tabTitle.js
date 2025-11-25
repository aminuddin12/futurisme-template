function getTabTitleHTML(activeTab) {
    const tabs = [
        { id: 'detail', label: 'Detail Produk' },
        { id: 'spesifikasi', label: 'Spesifikasi' },
        { id: 'info', label: 'Info Penting' }
    ];

    let buttonsHTML = tabs.map(tab => {
        const isActive = tab.id === activeTab;
        const activeClass = isActive 
            ? 'text-primary border-b-2 border-primary font-bold' 
            : 'text-gray-500 hover:text-primary font-medium border-b-2 border-transparent';
        
        return `
            <button onclick="switchTab('${tab.id}')" 
                    class="${activeClass} pb-3 px-1 transition-all duration-200">
                ${tab.label}
            </button>
        `;
    }).join('');

    return `
    <div class="border-b border-gray-100 mb-6">
        <div class="flex gap-8 text-sm w-full overflow-x-auto scrollbar-hide">
            ${buttonsHTML}
        </div>
    </div>
    `;
}