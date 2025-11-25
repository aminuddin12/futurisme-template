function renderNavbar() {
    const navbarHTML = `
     <header class="bg-white/95 backdrop-blur-md shadow-sm fixed w-full top-0 z-50 transition-all duration-300" id="navbar">
        
        <!-- Top Navbar Placeholder (Akan diisi oleh mainNav-Top.js) -->
        <div id="nav-top-placeholder"></div>

        <!-- Main Navbar Placeholder (Akan diisi oleh mainNav-Center.js) -->
        <div id="nav-center-placeholder"></div>
        
        <!-- Nav-link Placeholder (Akan diisi oleh mainNav-Bottom.js) -->
        <div id="nav-bottom-placeholder"></div>
    </header>
    `;

    // 1. Render Kerangka Navbar Utama
    const placeholder = document.getElementById('navbar-placeholder');
    if (placeholder) {
        placeholder.outerHTML = navbarHTML;
    }

    // 2. Load & Render Nav Top Component (BARU)
    if (typeof renderMainNavTop === 'function') {
        renderMainNavTop();
    } else {
        const scriptTop = document.createElement('script');
        scriptTop.src = 'Components/Navbar/mainNav-Top.js';
        scriptTop.onload = () => {
            if (typeof renderMainNavTop === 'function') renderMainNavTop();
        };
        document.head.appendChild(scriptTop);
    }

    // 3. Load & Render Nav Center Component
    if (typeof renderMainNavCenter === 'function') {
        renderMainNavCenter();
    } else {
        const scriptCenter = document.createElement('script');
        scriptCenter.src = 'Components/Navbar/mainNav-Center.js';
        scriptCenter.onload = () => {
            if (typeof renderMainNavCenter === 'function') renderMainNavCenter();
        };
        document.head.appendChild(scriptCenter);
    }

    // 4. Load & Render Nav Bottom Component
    if (typeof renderMainNavBottom === 'function') {
        renderMainNavBottom();
    } else {
        const scriptBottom = document.createElement('script');
        scriptBottom.src = 'Components/Navbar/mainNav-Bottom.js';
        scriptBottom.onload = () => {
            if (typeof renderMainNavBottom === 'function') renderMainNavBottom();
        };
        document.head.appendChild(scriptBottom);
    }

    // 5. Logika Integrasi Header Produk (Hanya jika placeholder ada)
    const productHeaderPlaceholder = document.getElementById('product-header-placeholder');
    if (productHeaderPlaceholder) {
        if (typeof renderProductHeader === 'function') {
            renderProductHeader();
        } else {
            console.warn('renderProductHeader function not found via main-nav');
        }
    }
}