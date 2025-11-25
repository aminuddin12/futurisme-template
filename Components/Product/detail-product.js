function renderProductDetail() {
    
    const injectContent = () => {
        const galleryHTML = (typeof getProductGalleryHTML === 'function') ? getProductGalleryHTML() : '';
        const infoHTML = (typeof getProductInfoHTML === 'function') ? getProductInfoHTML() : '';

        const detailHTML = `
        <section id="section-detail" class="scroll-mt-36">
            <div class="flex flex-col md:flex-row gap-6">
                ${galleryHTML}
                ${infoHTML}
            </div>
        </section>
        `;

        const placeholder = document.getElementById('product-detail-placeholder');
        if (placeholder) {
            placeholder.outerHTML = detailHTML;
            if (typeof AOS !== 'undefined') AOS.refresh();
        }
    };

    // --- LOGIKA DYNAMIC LOADING ---
    const scriptsToLoad = [];
    
    // Core
    if (typeof getProductGalleryHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/galery.js');
    if (typeof getProductInfoHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/index.js');
    
    // Basic Parts
    if (typeof getProductTitleHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/title.js');
    if (typeof getProductSoldCountHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/soldCount.js');
    if (typeof getProductRatingHeadHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/productRatingHead.js');
    if (typeof getDiscussionCountHeadHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/discussionCountHead.js');
    if (typeof getPriceDetailsHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/priceDetails.js');

    // Variant Parts
    if (typeof getVariantButtonHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/Variant/variantButton.js');
    if (typeof getMainVariantHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/Variant/mainVariant.js');

    // Tabs & Dialog Parts
    if (typeof getTabTitleHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/TabsDetail/tabTitle.js');
    if (typeof getTabPanelHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/TabsDetail/tabPanel.js');
    if (typeof getProductMainTabsHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/TabsDetail/mainTabs.js');
    
    // Store Parts
    if (typeof getCardStoreHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/Store/CardStore.js');
    if (typeof getShipmentStoreCardHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/Store/shipmentStoreCard.js');
    if (typeof getShipmentModalContent === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/Store/shipmentModalContent.js');
    
    // Get Apps Part
    if (typeof getAppsCardHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/GetApps/getAppsCard.js');

    // Report Part (Widget & Modal)
    if (typeof getReportProductHTML === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/Report/reportProduct.js');
    if (typeof renderReportModal === 'undefined') scriptsToLoad.push('Components/Product/Details/Parts/Report/reportProductModal.js'); // Tambahan Baru

    // Load Global Dialog
    if (typeof renderGlobalDialog === 'undefined') scriptsToLoad.push('Components/UI/dialog.js');

    if (scriptsToLoad.length > 0) {
        let loadedCount = 0;
        scriptsToLoad.forEach(src => {
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => {
                loadedCount++;
                if (loadedCount === scriptsToLoad.length) injectContent();
            };
            script.onerror = () => {
                console.error(`Gagal memuat script: ${src}`);
                loadedCount++;
                if (loadedCount === scriptsToLoad.length) injectContent();
            };
            document.head.appendChild(script);
        });
    } else {
        injectContent();
    }
}