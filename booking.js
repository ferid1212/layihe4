
const bookingState = {
    masterId: null,
    selectedServices: [],
    selectedDate: null,
    selectedTime: null,
    totalPrice: 0
};


function initBooking(masterId) {
    bookingState.masterId = masterId;
    bookingState.selectedServices = [];
    bookingState.selectedDate = null;
    bookingState.selectedTime = null;
    bookingState.totalPrice = 0;

    setupServiceSelection();
    setupDateSelection();
    setupBookingButton();
}


function setupServiceSelection() {
    const serviceItems = document.querySelectorAll('.service-item');
    
    serviceItems.forEach(item => {
        item.addEventListener('click', function() {
            const serviceId = this.dataset.serviceId;
            const master = DATA.masters.find(m => m.id === parseInt(bookingState.masterId));
            const service = master.services.find(s => s.id === serviceId);
            
            if (this.classList.contains('selected')) {
                this.classList.remove('selected');
                bookingState.selectedServices = bookingState.selectedServices.filter(s => s.id !== serviceId);
            } else {
                this.classList.add('selected');
                bookingState.selectedServices.push(service);
            }
            
            updateTotalPrice();
            updateBookingButton();
        });
    });
}


function updateTotalPrice() {
    const total = bookingState.selectedServices.reduce((sum, service) => sum + service.price, 0);
    bookingState.totalPrice = total;
    document.getElementById('total-amount').textContent = `${total} AZN`;
}


function setupDateSelection() {
    const daySelector = document.getElementById('day-selector');
    daySelector.innerHTML = renderDays();
    
    const today = new Date();
    const todayStr = `${today.getDate()}.${today.getMonth() + 1}.${today.getFullYear()}`;
    bookingState.selectedDate = todayStr;
    
    updateTimeSlots(todayStr);
    
    const dayTabs = document.querySelectorAll('.day-tab');
    dayTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            dayTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const date = this.dataset.date;
            bookingState.selectedDate = date;
            bookingState.selectedTime = null;
            
            updateTimeSlots(date);
            updateBookingButton();
        });
    });
}


function updateTimeSlots(date) {
    const occupiedSlots = getRandomOccupiedSlots(date);
    const timeSlotsContainer = document.getElementById('time-slots');
    timeSlotsContainer.innerHTML = renderTimeSlots(date, occupiedSlots);
    
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        if (!slot.classList.contains('disabled')) {
            slot.addEventListener('click', function() {
                timeSlots.forEach(s => s.classList.remove('selected'));
                this.classList.add('selected');
                
                bookingState.selectedTime = this.dataset.time;
                updateBookingButton();
            });
        }
    });
}


function updateBookingButton() {
    const button = document.getElementById('proceed-booking');
    const isValid = bookingState.selectedServices.length > 0 && 
                    bookingState.selectedDate && 
                    bookingState.selectedTime;
    
    button.disabled = !isValid;
}

function setupBookingButton() {
    const button = document.getElementById('proceed-booking');
    button.addEventListener('click', proceedToConfirmation);
}


function proceedToConfirmation() {
    if (bookingState.selectedServices.length === 0) {
        alert('Xahiş edirik, ən azı bir xidmət seçin');
        return;
    }
    if (!bookingState.selectedDate) {
        alert('Xahiş edirik, tarix seçin');
        return;
    }
    if (!bookingState.selectedTime) {
        alert('Xahiş edirik, vaxt seçin');
        return;
    }
    showBookingModal();
}


function showBookingModal() {
    const master = DATA.masters.find(m => m.id === parseInt(bookingState.masterId));
    
   
    const servicesTotal = bookingState.totalPrice;
    let platformCommission = 0;
    if (PLATFORM_CONFIG.commissionType === 'percentage') {
        platformCommission = servicesTotal * PLATFORM_CONFIG.commissionRate;
    } else {
        platformCommission = PLATFORM_CONFIG.fixedCommission;
    }
    const totalWithCommission = servicesTotal + platformCommission;
    
    const modalHTML = `
        <div id="booking-modal" style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            padding: 20px;
        ">
            <div style="
                background: white;
                border-radius: 16px;
                padding: 2rem;
                max-width: 500px;
                width: 100%;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            ">
                <h3 style="margin-bottom: 1.5rem; color: var(--text-dark); font-size: 1.5rem;">Rezervasiyanı təsdiq edin</h3>
                
                <div class="booking-steps" style="margin-bottom: 2rem; display: flex; justify-content: space-around; gap: 1rem;">
                    <div class="step completed" style="display: flex; align-items: center; gap: 0.5rem;">
                        <div class="step-number" style="width: 32px; height: 32px; border-radius: 50%; background: var(--success); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">✓</div>
                        <span class="step-label" style="font-size: 0.9rem; font-weight: 500;">Xidmət</span>
                    </div>
                    <div class="step completed" style="display: flex; align-items: center; gap: 0.5rem;">
                        <div class="step-number" style="width: 32px; height: 32px; border-radius: 50%; background: var(--success); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">✓</div>
                        <span class="step-label" style="font-size: 0.9rem; font-weight: 500;">Tarix</span>
                    </div>
                    <div class="step active" style="display: flex; align-items: center; gap: 0.5rem;">
                        <div class="step-number" style="width: 32px; height: 32px; border-radius: 50%; background: var(--primary-blue); color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.9rem;">3</div>
                        <span class="step-label" style="font-size: 0.9rem; font-weight: 500;">Məlumat</span>
                    </div>
                </div>

                <div style="background: #F0F9FF; padding: 1rem; border-radius: 12px; margin-bottom: 1.5rem;">
                    <div style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 0.5rem;">
                        <strong>Usta:</strong> ${master.name}
                    </div>
                    <div style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 0.5rem;">
                        <strong>Xidmətlər:</strong> ${bookingState.selectedServices.map(s => s.name).join(', ')}
                    </div>
                    <div style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 0.5rem;">
                        <strong>Tarix və vaxt:</strong> ${bookingState.selectedDate}, ${bookingState.selectedTime}
                    </div>
                    
                    <div style="border-top: 1px solid #BFDBFE; margin-top: 0.75rem; padding-top: 0.75rem;">
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: var(--text-light); margin-bottom: 0.5rem;">
                            <span>Xidmətlər:</span>
                            <span>${servicesTotal.toFixed(2)} AZN</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; color: var(--text-light); margin-bottom: 0.75rem;">
                            <span>Xidmət haqqı (${(PLATFORM_CONFIG.commissionRate * 100).toFixed(0)}%):</span>
                            <span>${platformCommission.toFixed(2)} AZN</span>
                        </div>
                        <div style="display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: 700; color: var(--primary-blue); padding-top: 0.5rem; border-top: 2px solid #3B82F6;">
                            <span>Cəmi:</span>
                            <span>${totalWithCommission.toFixed(2)} AZN</span>
                        </div>
                    </div>
                </div>
                
                <form id="booking-form">
                    <div class="form-group">
                        <label class="form-label" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Ad və Soyad *</label>
                        <input type="text" class="form-input" id="customer-name" required style="width: 100%; padding: 0.75rem 1rem; border: 2px solid var(--border); border-radius: 12px; font-size: 1rem;">
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Telefon nömrəsi *</label>
                        <input type="tel" class="form-input" id="customer-phone" placeholder="+994XX XXX XX XX" required style="width: 100%; padding: 0.75rem 1rem; border: 2px solid var(--border); border-radius: 12px; font-size: 1rem;">
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Qeyd (istəyə görə)</label>
                        <textarea class="form-textarea" id="customer-note" placeholder="Əlavə məlumat..." style="width: 100%; padding: 0.75rem 1rem; border: 2px solid var(--border); border-radius: 12px; font-size: 1rem; min-height: 80px; resize: vertical;"></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label" style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: var(--text-dark);">Ödəniş növü</label>
                        <div class="payment-options" style="display: flex; gap: 1rem;">
                            <div class="payment-option selected" data-payment="cash" style="flex: 1; padding: 1rem; border: 2px solid var(--primary-blue); background: #EFF6FF; border-radius: 12px; cursor: pointer; text-align: center; transition: all 0.3s;">
                                <div style="font-size: 2rem; margin-bottom: 0.25rem;">💵</div>
                                <div style="font-weight: 600;">Nağd</div>
                            </div>
                            <div class="payment-option" data-payment="card" style="flex: 1; padding: 1rem; border: 2px solid var(--border); border-radius: 12px; cursor: pointer; text-align: center; transition: all 0.3s;">
                                <div style="font-size: 2rem; margin-bottom: 0.25rem;">💳</div>
                                <div style="font-weight: 600;">Kart</div>
                            </div>
                        </div>
                    </div>
                    
                    <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                        <button type="button" class="btn btn-secondary" id="cancel-booking-btn" style="flex: 1; padding: 0.75rem 1.5rem; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; background: var(--light-gray); color: var(--text-dark);">
                            Ləğv et
                        </button>
                        <button type="submit" class="btn btn-primary" style="flex: 1; padding: 0.75rem 1.5rem; border: none; border-radius: 12px; font-size: 1rem; font-weight: 600; cursor: pointer; background: var(--primary-blue); color: white;">
                            Təsdiq et
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    const paymentOptions = document.querySelectorAll('.payment-option');
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => {
                opt.classList.remove('selected');
                opt.style.borderColor = 'var(--border)';
                opt.style.background = 'white';
            });
            this.classList.add('selected');
            this.style.borderColor = 'var(--primary-blue)';
            this.style.background = '#EFF6FF';
        });
    });
    
    document.getElementById('cancel-booking-btn').addEventListener('click', closeBookingModal);
    
    document.getElementById('booking-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeBookingModal();
        }
    });
    
    document.getElementById('booking-form').addEventListener('submit', handleBookingSubmit);
}


function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.remove();
    }
}


function handleBookingSubmit(e) {
    e.preventDefault();
    
    const customerName = document.getElementById('customer-name').value.trim();
    const customerPhone = document.getElementById('customer-phone').value.trim();
    const customerNote = document.getElementById('customer-note').value.trim();
    const selectedPayment = document.querySelector('.payment-option.selected');
    const paymentMethod = selectedPayment ? selectedPayment.dataset.payment : 'cash';
    
    if (!customerName || customerName.length < 3) {
        alert('Xahiş edirik, adınızı daxil edin');
        return;
    }
    
    if (!customerPhone || customerPhone.length < 9) {
        alert('Xahiş edirik, düzgün telefon nömrəsi daxil edin');
        return;
    }
    
    
    const servicesTotal = bookingState.totalPrice;
    
   
    let platformCommission = 0;
    if (PLATFORM_CONFIG.commissionType === 'percentage') {
        platformCommission = servicesTotal * PLATFORM_CONFIG.commissionRate;
    } else {
        platformCommission = PLATFORM_CONFIG.fixedCommission;
    }
    
  
    const totalWithCommission = servicesTotal + platformCommission;
    
    const bookingData = {
        id: Date.now(),
        masterId: bookingState.masterId,
        services: bookingState.selectedServices,
        date: bookingState.selectedDate,
        time: bookingState.selectedTime,
        servicesTotal: servicesTotal,           
        platformCommission: platformCommission, 
        totalPrice: totalWithCommission,        
        customerName,
        customerPhone,
        customerNote,
        paymentMethod,
        status: 'upcoming',
        createdAt: new Date().toISOString()
    };
    
    saveBooking(bookingData);
    closeBookingModal();
    navigateTo('confirm', bookingData);
    
    bookingState.selectedServices = [];
    bookingState.selectedDate = null;
    bookingState.selectedTime = null;
    bookingState.totalPrice = 0;
}



function saveBooking(booking) {
    const bookings = getBookings();
    bookings.push(booking);
    localStorage.setItem('masterhub_bookings', JSON.stringify(bookings));
}

function getBookings() {
    const bookings = localStorage.getItem('masterhub_bookings');
    return bookings ? JSON.parse(bookings) : [];
}

function clearBookings() {
    localStorage.removeItem('masterhub_bookings');
}



function cancelBooking(bookingId) {
    const bookings = getBookings();
    const booking = bookings.find(b => b.id === bookingId);
    
    if (!booking) {
        showNotification('Rezervasiya tapılmadı', 'error');
        return false;
    }
    
    if (booking.status === 'cancelled') {
        showNotification('Bu rezervasiya artıq ləğv edilib', 'error');
        return false;
    }
    
    const master = DATA.masters.find(m => m.id === parseInt(booking.masterId));
    showCancelConfirmModal(booking, master);
}

function showCancelConfirmModal(booking, master) {
    
    if (!document.getElementById('cancel-modal-styles')) {
        const style = document.createElement('style');
        style.id = 'cancel-modal-styles';
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from { transform: translateY(30px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    const modalHTML = `
        <div id="cancel-modal" style="
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.6);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            padding: 20px;
            animation: fadeIn 0.3s ease-out;
        ">
            <div style="
                background: white;
                border-radius: 20px;
                padding: 2rem;
                max-width: 450px;
                width: 100%;
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                animation: slideUp 0.3s ease-out;
            ">
                <div style="text-align: center; margin-bottom: 1.5rem;">
                    <div style="
                        width: 70px;
                        height: 70px;
                        background: linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%);
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin: 0 auto 1rem;
                        font-size: 2.5rem;
                    ">⚠️</div>
                    <h3 style="color: var(--text-dark); margin-bottom: 0.75rem; font-size: 1.5rem;">
                        Rezervasiyanı ləğv edirsiniz
                    </h3>
                    <p style="color: var(--text-light); font-size: 0.95rem; line-height: 1.5;">
                        Bu əməliyyatı geri qaytarmaq mümkün olmayacaq. Əminsiniz?
                    </p>
                </div>

                <div style="
                    background: linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%);
                    padding: 1.25rem;
                    border-radius: 16px;
                    margin-bottom: 1.5rem;
                    border: 2px solid var(--border);
                ">
                    <div style="margin-bottom: 0.75rem;">
                        <span style="color: var(--text-light); font-size: 0.85rem; font-weight: 600; text-transform: uppercase;">Usta</span>
                        <div style="color: var(--text-dark); font-weight: 600; font-size: 1.1rem; margin-top: 0.25rem;">
                            ${master ? master.name : 'N/A'}
                        </div>
                    </div>
                    <div style="margin-bottom: 0.75rem;">
                        <span style="color: var(--text-light); font-size: 0.85rem; font-weight: 600; text-transform: uppercase;">Xidmətlər</span>
                        <div style="color: var(--text-dark); font-weight: 500; margin-top: 0.25rem;">
                            ${booking.services.map(s => s.name).join(', ')}
                        </div>
                    </div>
                    <div style="margin-bottom: 0.75rem;">
                        <span style="color: var(--text-light); font-size: 0.85rem; font-weight: 600; text-transform: uppercase;">Tarix və Vaxt</span>
                        <div style="color: var(--text-dark); font-weight: 500; margin-top: 0.25rem;">
                            📅 ${booking.date} - ⏰ ${booking.time}
                        </div>
                    </div>
                    <div style="
                        border-top: 2px solid var(--border);
                        padding-top: 0.75rem;
                        margin-top: 0.75rem;
                    ">
                        <span style="color: var(--text-light); font-size: 0.85rem; font-weight: 600; text-transform: uppercase;">Məbləğ</span>
                        <div style="color: var(--primary-blue); font-weight: 700; font-size: 1.3rem; margin-top: 0.25rem;">
                            ${booking.totalPrice.toFixed(2)} AZN
                        </div>
                    </div>
                </div>

                <div style="display: flex; gap: 1rem;">
                    <button 
                        onclick="closeCancelModal()"
                        style="
                            flex: 1;
                            padding: 1rem;
                            border: 2px solid var(--border);
                            background: white;
                            color: var(--text-dark);
                            border-radius: 12px;
                            font-weight: 600;
                            font-size: 1rem;
                            cursor: pointer;
                            transition: all 0.3s;
                        "
                        onmouseover="this.style.background='var(--light-gray)'"
                        onmouseout="this.style.background='white'"
                    >
                        Xeyr, geri qayıt
                    </button>
                    <button 
                        onclick="executeCancelBooking(${booking.id})"
                        style="
                            flex: 1;
                            padding: 1rem;
                            border: none;
                            background: linear-gradient(135deg, #DC2626 0%, #B91C1C 100%);
                            color: white;
                            border-radius: 12px;
                            font-weight: 600;
                            font-size: 1rem;
                            cursor: pointer;
                            transition: all 0.3s;
                            box-shadow: 0 4px 6px -1px rgba(220, 38, 38, 0.3);
                        "
                        onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 12px -2px rgba(220, 38, 38, 0.4)'"
                        onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 6px -1px rgba(220, 38, 38, 0.3)'"
                    >
                        Bəli, ləğv et
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    document.getElementById('cancel-modal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeCancelModal();
        }
    });
}

function closeCancelModal() {
    const modal = document.getElementById('cancel-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => modal.remove(), 300);
    }
}

function executeCancelBooking(bookingId) {
    const bookings = getBookings();
    const bookingIndex = bookings.findIndex(b => b.id === bookingId);
    
    if (bookingIndex === -1) {
        showNotification('Xəta baş verdi', 'error');
        return;
    }
    
    bookings[bookingIndex].status = 'cancelled';
    bookings[bookingIndex].cancelledAt = new Date().toISOString();
    
    localStorage.setItem('masterhub_bookings', JSON.stringify(bookings));
    
    closeCancelModal();
    showNotification('Rezervasiya uğurla ləğv edildi', 'success');
    
    setTimeout(() => {
        handleRoute();
    }, 1500);
}

function showNotification(message, type = 'success') {
    const bgColor = type === 'success' ? 
        'linear-gradient(135deg, #10B981 0%, #059669 100%)' : 
        'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)';
    const icon = type === 'success' ? '✓' : '✕';
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.75rem;
        border-radius: 16px;
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 600;
        font-size: 1rem;
        animation: slideInRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;
    notification.innerHTML = `
        <span style="
            font-size: 1.5rem;
            width: 30px;
            height: 30px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
        ">${icon}</span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}