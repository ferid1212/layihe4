
const appState = {
    currentPage: 'home',
    currentData: null,
    bookingData: null
};


function initApp() {
    handleRoute();
    
   
    window.addEventListener('hashchange', handleRoute);
    
  
    window.addEventListener('hashchange', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    
    updateActiveNavLinks();
}


function handleRoute() {
    const hash = window.location.hash || '#home';
    const [page, query] = hash.substring(1).split('?');
    
    let content = '';
    
    switch (page) {
        case 'home':
            content = renderHomePage();
            appState.currentPage = 'home';
            appState.currentData = null;
            break;
            
        case 'category':
            const categoryId = getQueryParam(query, 'id');
            if (categoryId) {
                content = renderCategoryPage(categoryId);
                appState.currentPage = 'category';
                appState.currentData = categoryId;
            } else {
                window.location.hash = '#home';
                return;
            }
            break;
            
        case 'master':
            const masterId = getQueryParam(query, 'id');
            if (masterId) {
                content = renderMasterProfile(masterId);
                appState.currentPage = 'master';
                appState.currentData = masterId;
            } else {
                window.location.hash = '#home';
                return;
            }
            break;
            
        case 'bookings':
            content = renderBookingsPage();
            appState.currentPage = 'bookings';
            appState.currentData = null;
            break;
            
        case 'confirm':
            if (appState.bookingData) {
                content = renderConfirmPage(appState.bookingData);
                appState.currentPage = 'confirm';
            } else {
                
                window.location.hash = '#home';
                return;
            }
            break;
            
        default:
            content = renderHomePage();
            appState.currentPage = 'home';
            appState.currentData = null;
    }
    
    
    const appContainer = document.getElementById('app');
    if (appContainer) {
        appContainer.innerHTML = content;
    }
    
   
    setTimeout(() => {
        initPageFunctions();
        updateActiveNavLinks();
    }, 0);
}


function initPageFunctions() {
    switch (appState.currentPage) {
        case 'home':
            initHomePage();
            break;
        case 'category':
            initCategoryPage();
            break;
        case 'master':
            if (appState.currentData) {
                initBooking(appState.currentData);
            }
            break;
        case 'bookings':
            initBookingsPage();
            break;
    }
}


function initHomePage() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearchSubmit();
            }
        });
    }
}


function initCategoryPage() {
    
    console.log('Category page initialized');
}


function initBookingsPage() {
    
    console.log('Bookings page initialized');
}


function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    
    if (query.length < 2) {
        return;
    }
    
    
    const results = DATA.masters.filter(master => 
        master.name.toLowerCase().includes(query) || 
        master.profession.toLowerCase().includes(query) ||
        master.category.toLowerCase().includes(query)
    );
    
    console.log(`Search for "${query}":`, results.length, 'results');
}


function handleSearchSubmit() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.toLowerCase().trim();
    
    if (query.length < 2) return;
    
    
    const category = DATA.categories.find(cat => 
        cat.name.toLowerCase().includes(query)
    );
    
    if (category) {
        navigateTo('category', category.id);
        return;
    }
    
   
    const master = DATA.masters.find(m => 
        m.name.toLowerCase().includes(query) ||
        m.profession.toLowerCase().includes(query)
    );
    
    if (master) {
        navigateTo('master', master.id);
        return;
    }
    
    
    const masterResult = DATA.masters.find(m => 
        m.name.toLowerCase().includes(query) || 
        m.profession.toLowerCase().includes(query)
    );
    
    if (masterResult) {
        navigateTo('category', masterResult.category);
    }
}


function getQueryParam(query, param) {
    if (!query) return null;
    const params = new URLSearchParams(query);
    return params.get(param);
}


function navigateTo(page, param) {
    if (page === 'home') {
        window.location.hash = '#home';
    } else if (page === 'category') {
        window.location.hash = `#category?id=${param}`;
    } else if (page === 'master') {
        window.location.hash = `#master?id=${param}`;
    } else if (page === 'bookings') {
        window.location.hash = '#bookings';
    } else if (page === 'confirm') {
       
        appState.bookingData = param;
        window.location.hash = '#confirm';
    }
}


function updateActiveNavLinks() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === window.location.hash || 
            (href === '#home' && !window.location.hash)) {
            link.style.color = 'var(--primary-blue)';
            link.style.fontWeight = '600';
        } else {
            link.style.color = 'var(--text-dark)';
            link.style.fontWeight = '500';
        }
    });
}


function formatDate(dateStr) {
    const [day, month, year] = dateStr.split('.');
    const date = new Date(year, month - 1, day);
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('az-AZ', options);
}


function formatPrice(price) {
    return `${price} AZN`;
}


window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
});


document.addEventListener('click', function(e) {
    const target = e.target.closest('a[href^="#"]');
    if (target) {
        const href = target.getAttribute('href');
        if (href && href !== '#') {
            e.preventDefault();
            window.location.hash = href;
        }
    }
});


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}


window.MasterHub = {
    state: appState,
    navigateTo,
    getBookings,
    clearBookings,
    cancelBooking,
    DATA
};