function renderBreadcrumbs() {
    const breadcrumbsHTML = `
    <div class="container mx-auto px-6 py-4 text-xs text-primary">
        <a href="index.html" class="hover:underline">Beranda</a> 
        <span class="text-gray-400 mx-1">></span>
        <a href="#" class="hover:underline">Pertukangan</a> 
        <span class="text-gray-400 mx-1">></span>
        <span class="text-gray-800 font-medium">ISKU Tool Kit Set 82pcs</span>
    </div>
    `;

    const placeholder = document.getElementById('breadcrumbs-placeholder');
    if (placeholder) {
        placeholder.outerHTML = breadcrumbsHTML;
    }
}