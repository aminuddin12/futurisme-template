function getProductInfoHTML() {
    // --- 1. AMBIL KOMPONEN-KOMPONEN PARTIAL ---
    
    const titleProduct = (typeof getProductTitleHTML === 'function') ? getProductTitleHTML() : '';
    const soldCountProduct = (typeof getProductSoldCountHTML === 'function') ? getProductSoldCountHTML() : '';
    const ratingHeadProduct = (typeof getProductRatingHeadHTML === 'function') ? getProductRatingHeadHTML() : '';
    const discussionCountProduct = (typeof getDiscussionCountHeadHTML === 'function') ? getDiscussionCountHeadHTML() : '';
    const priceDetailsProduct = (typeof getPriceDetailsHTML === 'function') ? getPriceDetailsHTML() : '';
    
    const mainVariantProduct = (typeof getMainVariantHTML === 'function') 
        ? getMainVariantHTML() 
        : '<div class="text-red-500">Error: Main Variant Missing</div>';

    const tabsHTML = (typeof mainTabsProduct !== 'undefined') 
        ? mainTabsProduct 
        : '<div class="text-red-500">Error: Main Tabs Missing</div>';

    const cardStoreProduct = (typeof getCardStoreHTML === 'function')
        ? getCardStoreHTML()
        : '<div class="text-red-500">Error: Card Store Missing</div>';

    const shipmentStoreCard = (typeof getShipmentStoreCardHTML === 'function')
        ? getShipmentStoreCardHTML()
        : '<div class="text-red-500">Error: Shipment Card Missing</div>';

    const getAppsCard = (typeof getAppsCardHTML === 'function')
        ? getAppsCardHTML()
        : '<div class="text-red-500">Error: Get Apps Card Missing</div>';

    // Report Product (BARU)
    const reportProduct = (typeof getReportProductHTML === 'function')
        ? getReportProductHTML()
        : '<div class="text-red-500 text-xs">Error: Report Widget Missing</div>';


    // --- 2. RENDER TEMPLATE UTAMA ---
    return `
    <div class="w-full lg:w-[43%] flex-grow flex-1" data-aos="fade-up">
        
        ${titleProduct}

        <div class="flex items-center gap-3 text-sm text-gray-500 mb-4">
            ${soldCountProduct}
            <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
            ${ratingHeadProduct}
            <span class="w-1 h-1 bg-gray-300 rounded-full"></span>
            ${discussionCountProduct}
        </div>

        <div class="mb-6">
            ${priceDetailsProduct}
        </div>

        <!-- Variant Part -->
        ${mainVariantProduct}

        <!-- Main Tabs Part (Detail Specs + Deskripsi) -->
        ${tabsHTML}

        <!-- Store Card Part -->
        ${cardStoreProduct}

        <!-- Shipment Part -->
        ${shipmentStoreCard}

        <!-- Get Apps Card -->
        ${getAppsCard}

        <!-- Report Product Widget (BARU - Di Bawah Apps) -->
        ${reportProduct}

    </div>
    `;
}