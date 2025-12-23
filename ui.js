
function renderHomePage() {
    return `
        <div class="container">
            <section class="hero">
                <h2>Peşəkar ustalarla görüşün</h2>
                <p>Ən yaxşı xidmətləri sifariş edin</p>
                <div class="search-box">
                    <input type="text" class="search-input" placeholder="Xidmət və ya usta axtar..." id="search-input">
                </div>
            </section>

            <section class="categories-section">
                <h3 class="section-title">Kateqoriyalar</h3>
                <div class="categories-grid">
                    ${DATA.categories.map(cat => `
                        <div class="category-card" onclick="navigateTo('category', '${cat.id}')">
                            <div class="category-icon">${cat.icon}</div>
                            <div class="category-name">${cat.name}</div>
                        </div>
                    `).join('')}
                </div>
            </section>
        </div>
    `;
}


function renderCategoryPage(categoryId) {
    const category = DATA.categories.find(c => c.id === categoryId);
    const masters = DATA.masters.filter(m => m.category === categoryId);

    return `
        <div class="container">
            <section class="hero">
                <h2>${category.icon} ${category.name}</h2>
                <p>${masters.length} usta tapıldı</p>
            </section>

            <div class="masters-grid">
                ${masters.map(master => `
                    <div class="master-card" onclick="navigateTo('master', ${master.id})">
                        <img src="${master.image}" alt="${master.name}" class="master-image">
                        <div class="master-info">
                            <h3 class="master-name">${master.name}</h3>
                            <p class="master-profession">${master.profession}</p>
                            <div class="master-meta">
                                <div class="meta-item">
                                    <span class="rating">⭐</span>
                                    <span>${master.rating} (${master.reviewCount} rəy)</span>
                                </div>
                                <div class="meta-item">
                                    <span>📍</span>
                                    <span>${master.address}</span>
                                </div>
                                <div class="meta-item">
                                    <span>💰</span>
                                    <span>${master.priceRange}</span>
                                </div>
                                <div class="meta-item">
                                    <span>⚡</span>
                                    <span>${master.nextAvailable}</span>
                                </div>
                            </div>
                            <button class="btn btn-primary btn-block">Detallara bax</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}


function renderMasterProfile(masterId) {
    const master = DATA.masters.find(m => m.id === parseInt(masterId));
    if (!master) return '<div class="container"><p>Usta tapılmadı</p></div>';

    return `
        <div class="container">
            <div class="profile-header">
                <img src="${master.image}" alt="${master.name}" class="profile-image">
                <div class="profile-details">
                    <h2 class="profile-name">${master.name}</h2>
                    <p class="master-profession">${master.profession}</p>
                    <div class="profile-stats">
                        <div class="stat-item">
                            <span class="rating">⭐</span>
                            <span>${master.rating} (${master.reviewCount} rəy)</span>
                        </div>
                        <div class="stat-item">
                            <span>📍</span>
                            <span>${master.address}</span>
                        </div>
                        <div class="stat-item">
                            <span>👨‍💼</span>
                            <span>${master.experience}</span>
                        </div>
                    </div>
                    <a href="https://wa.me/${master.phone.replace(/\+/g, '')}" target="_blank" class="btn btn-whatsapp btn-lg">
                        WhatsApp ilə əlaqə
                    </a>
                </div>
            </div>

            <div class="services-section">
                <h3 class="section-title">Xidmətlər</h3>
                <div id="services-list">
                    ${master.services.map(service => `
                        <div class="service-item" data-service-id="${service.id}">
                            <div class="service-checkbox">
                                <div class="custom-checkbox"></div>
                                <div class="service-details">
                                    <div>${service.name}</div>
                                    <div class="service-duration">~${service.duration} dəq</div>
                                </div>
                            </div>
                            <div class="service-price">${service.price} AZN</div>
                        </div>
                    `).join('')}
                </div>
                <div class="total-section">
                    <span class="total-label">Cəmi:</span>
                    <span class="total-amount" id="total-amount">0 AZN</span>
                </div>
            </div>

            <div class="time-section">
                <h3 class="section-title">Tarix və vaxt seçin</h3>
                <div class="day-selector" id="day-selector"></div>
                <div class="time-slots" id="time-slots"></div>
            </div>

            <button class="btn btn-primary btn-block btn-lg" id="proceed-booking" disabled>
                Rezervasiyanı təsdiq et
            </button>

            <div class="reviews-section">
                <h3 class="section-title">Rəylər</h3>
                ${master.reviews.map(review => `
                    <div class="review-card">
                        <div class="review-header">
                            <span class="review-author">${review.author}</span>
                            <span class="review-rating">${'⭐'.repeat(review.rating)}</span>
                        </div>
                        <div class="review-date">${review.date}</div>
                        <p class="review-text">${review.text}</p>
                    </div>
                `).join('')}
            </div>

            ${master.portfolio && master.portfolio.length > 0 ? `
                <div class="portfolio-section">
                    <h3 class="section-title">İşlər</h3>
                    <div class="portfolio-grid">
                        ${master.portfolio.map(img => `
                            <div class="portfolio-item">
                                <img src="${img}" alt="Portfolio">
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}


function renderConfirmPage(bookingData) {
    const master = DATA.masters.find(m => m.id === parseInt(bookingData.masterId));
    
    return `
        <div class="container">
            <div class="confirm-page">
                <div class="success-icon">✓</div>
                <h2>Rezervasiya uğurla yaradıldı!</h2>
                <p>Rezervasiya məlumatları sizin telefon nömrənizə göndəriləcək</p>

                <div class="booking-details">
                    <div class="detail-row">
                        <span class="detail-label">Usta:</span>
                        <span class="detail-value">${master.name}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Xidmətlər:</span>
                        <span class="detail-value">${bookingData.services.map(s => s.name).join(', ')}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Tarix:</span>
                        <span class="detail-value">${bookingData.date}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Vaxt:</span>
                        <span class="detail-value">${bookingData.time}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Ad:</span>
                        <span class="detail-value">${bookingData.customerName}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Telefon:</span>
                        <span class="detail-value">${bookingData.customerPhone}</span>
                    </div>
                    ${bookingData.servicesTotal ? `
                    <div class="detail-row" style="border-top: 2px solid var(--border); padding-top: 1rem; margin-top: 1rem;">
                        <span class="detail-label">Xidmətlər:</span>
                        <span class="detail-value">${bookingData.servicesTotal.toFixed(2)} AZN</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Xidmət haqqı (${(PLATFORM_CONFIG.commissionRate * 100).toFixed(0)}%):</span>
                        <span class="detail-value">${bookingData.platformCommission.toFixed(2)} AZN</span>
                    </div>
                    ` : ''}
                    <div class="detail-row" style="background: #F0F9FF; margin: 0 -2rem; padding: 1rem 2rem;">
                        <span class="detail-label" style="font-size: 1.1rem; color: var(--text-dark);">Cəmi məbləğ:</span>
                        <span class="detail-value" style="font-size: 1.3rem; font-weight: 700; color: var(--primary-blue);">${bookingData.totalPrice.toFixed(2)} AZN</span>
                    </div>
                </div>

                <div class="back-button">
                    <button class="btn btn-primary btn-lg" onclick="navigateTo('home')">
                        Ana səhifəyə qayıt
                    </button>
                </div>
            </div>
        </div>
    `;
}


function renderBookingsPage() {
    const bookings = getBookings();

    if (bookings.length === 0) {
        return `
            <div class="container">
                <section class="hero">
                    <h2>Rezervasiyalarım</h2>
                </section>
                <div class="empty-state">
                    <div class="empty-state-icon">📅</div>
                    <p>Hələ heç bir rezervasiyanız yoxdur</p>
                    <button class="btn btn-primary btn-lg" onclick="navigateTo('home')">
                        Xidmət axtar
                    </button>
                </div>
            </div>
        `;
    }

    return `
        <div class="container">
            <section class="hero">
                <h2>Rezervasiyalarım</h2>
                <p>${bookings.filter(b => b.status !== 'cancelled').length} aktiv rezervasiya</p>
            </section>

            <div class="bookings-list">
                ${bookings.map(booking => {
                    const master = DATA.masters.find(m => m.id === parseInt(booking.masterId));
                    const isCancelled = booking.status === 'cancelled';
                    const isCompleted = booking.status === 'completed';
                    const canCancel = !isCancelled && !isCompleted;
                    
                    return `
                        <div class="booking-card" style="${isCancelled ? 'opacity: 0.6; border-left-color: #DC2626;' : ''}">
                            <div class="booking-header">
                                <span class="booking-master">${master ? master.name : 'N/A'}</span>
                                <span class="booking-status ${booking.status}" style="
                                    ${isCancelled ? 'background: #FEE2E2; color: #DC2626;' : 
                                      isCompleted ? 'background: #D1FAE5; color: #059669;' : 
                                      'background: #EFF6FF; color: var(--primary-blue);'}
                                ">
                                    ${isCancelled ? '❌ Ləğv edilib' : 
                                      isCompleted ? '✓ Tamamlandı' : '⏳ Gözlənilir'}
                                </span>
                            </div>
                            <div class="booking-info">
                                <div class="booking-info-row">
                                    <span>📅</span>
                                    <span>${booking.date} - ${booking.time}</span>
                                </div>
                                <div class="booking-info-row">
                                    <span>✂️</span>
                                    <span>${booking.services.map(s => s.name).join(', ')}</span>
                                </div>
                                <div class="booking-info-row" style="font-weight: 700; color: var(--primary-blue);">
                                    <span>💰</span>
                                    <span>Cəmi: ${booking.totalPrice.toFixed(2)} AZN</span>
                                </div>
                                ${master ? `
                                <div class="booking-info-row">
                                    <span>📍</span>
                                    <span>${master.address}</span>
                                </div>
                                ` : ''}
                                ${isCancelled ? `
                                <div class="booking-info-row" style="color: #DC2626; font-size: 0.9rem; margin-top: 0.5rem;">
                                    <span>🕒</span>
                                    <span>Ləğv tarixi: ${new Date(booking.cancelledAt).toLocaleDateString('az-AZ')}</span>
                                </div>
                                ` : ''}
                            </div>
                            <div style="display: flex; gap: 1rem; margin-top: 1rem;">
                                ${master && !isCancelled ? `
                                <a href="https://wa.me/${master.phone.replace(/\+/g, '')}" 
                                   target="_blank" 
                                   class="btn btn-whatsapp"
                                   style="flex: 1; text-decoration: none;">
                                    💬 Usta ilə əlaqə
                                </a>
                                ` : ''}
                                ${canCancel ? `
                                <button 
                                    onclick="cancelBooking(${booking.id})"
                                    class="btn"
                                    style="
                                        ${master ? 'flex: 1;' : 'width: 100%;'}
                                        padding: 0.75rem;
                                        border: 2px solid #DC2626;
                                        background: white;
                                        color: #DC2626;
                                        border-radius: 12px;
                                        font-weight: 600;
                                        cursor: pointer;
                                        transition: all 0.3s;
                                    "
                                    onmouseover="this.style.background='#DC2626'; this.style.color='white';"
                                    onmouseout="this.style.background='white'; this.style.color='#DC2626';"
                                >
                                    🗑️ Ləğv et
                                </button>
                                ` : ''}
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}


function renderDays() {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        const dayNames = ['Bazar', 'B.e', 'Ç.a', 'Çər', 'C.a', 'Cümə', 'Şənbə'];
        const dayName = i === 0 ? 'Bu gün' : i === 1 ? 'Sabah' : dayNames[date.getDay()];
        const dateStr = `${date.getDate()}.${date.getMonth() + 1}`;
        const fullDate = `${date.getDate()}.${date.getMonth() + 1}.${date.getFullYear()}`;
        
        days.push({ dayName, dateStr, fullDate });
    }
    
    return days.map((day, index) => `
        <div class="day-tab ${index === 0 ? 'active' : ''}" data-date="${day.fullDate}">
            <div class="day-name">${day.dayName}</div>
            <div class="day-date">${day.dateStr}</div>
        </div>
    `).join('');
}


function renderTimeSlots(date, occupiedSlots = []) {
    const slots = generateTimeSlots();
    
    return slots.map(slot => {
        const isOccupied = occupiedSlots.includes(slot);
        return `
            <div class="time-slot ${isOccupied ? 'disabled' : ''}" data-time="${slot}">
                ${slot}
            </div>
        `;
    }).join('');
}