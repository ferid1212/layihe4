

const DATA = {
    categories: [
        { id: 'barber', name: 'Bərbər', icon: '✂️' },
        { id: 'hairdresser', name: 'Saç ustası', icon: '💇' },
        { id: 'manicure', name: 'Manikür', icon: '💅' },
        { id: 'massage', name: 'Massaj', icon: '💆' },
        { id: 'cosmetology', name: 'Kosmetoloq', icon: '✨' },
        { id: 'makeup', name: 'Makiyaj', icon: '💄' }
    ],

    masters: [
        {
            id: 1,
            name: 'Elçin Məmmədov',
            profession: 'Bərbər',
            category: 'barber',
            rating: 4.9,
            reviewCount: 127,
            experience: '8 il təcrübə',
            address: 'Nəsimi r-nu, Bakı',
            priceRange: '15-40 AZN',
            nextAvailable: 'Bu gün, 14:00',
            phone: '+994501234567',
            image: 'data:image/svg+xml,%3Csvg width="400" height="400" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="400" height="400" fill="%233B82F6"/%3E%3Ctext x="50%25" y="50%25" font-size="120" fill="white" text-anchor="middle" dy=".3em"%3EEM%3C/text%3E%3C/svg%3E',
            services: [
                { id: 's1', name: 'Klassik saç kəsimi', price: 20, duration: 30 },
                { id: 's2', name: 'Saqqal düzəldilməsi', price: 15, duration: 20 },
                { id: 's3', name: 'Saç+Saqqal', price: 30, duration: 45 },
                { id: 's4', name: 'Uşaq saç kəsimi', price: 15, duration: 25 }
            ],
            reviews: [
                { author: 'Rəşad A.', rating: 5, date: '2024-12-15', text: 'Çox peşəkar yanaşma, əla iş. Tövsiyə edirəm!' },
                { author: 'Kamran M.', rating: 5, date: '2024-12-10', text: 'Ustanın əli çox yüngüldür, nəticədən çox razı qaldım.' },
                { author: 'Fərid H.', rating: 4, date: '2024-12-05', text: 'Yaxşı xidmət, bir az gec başladı amma.' }
            ],
            portfolio: [
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%23DBEAFE"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%233B82F6" text-anchor="middle" dy=".3em"%3E✂️%3C/text%3E%3C/svg%3E',
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%23BFDBFE"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%233B82F6" text-anchor="middle" dy=".3em"%3E✂️%3C/text%3E%3C/svg%3E',
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%2393C5FD"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%23FFFFFF" text-anchor="middle" dy=".3em"%3E✂️%3C/text%3E%3C/svg%3E',
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%2360A5FA"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%23FFFFFF" text-anchor="middle" dy=".3em"%3E✂️%3C/text%3E%3C/svg%3E'
            ]
        },
        {
            id: 2,
            name: 'Leyla Həsənova',
            profession: 'Saç ustası',
            category: 'hairdresser',
            rating: 4.8,
            reviewCount: 89,
            experience: '6 il təcrübə',
            address: 'Yasamal r-nu, Bakı',
            priceRange: '25-60 AZN',
            nextAvailable: 'Sabah, 11:00',
            phone: '+994551234567',
            image: 'data:image/svg+xml,%3Csvg width="400" height="400" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="400" height="400" fill="%2360A5FA"/%3E%3Ctext x="50%25" y="50%25" font-size="120" fill="white" text-anchor="middle" dy=".3em"%3ELH%3C/text%3E%3C/svg%3E',
            services: [
                { id: 's5', name: 'Qadın saç kəsimi', price: 30, duration: 45 },
                { id: 's6', name: 'Saç boyama', price: 50, duration: 90 },
                { id: 's7', name: 'Fön', price: 25, duration: 30 },
                { id: 's8', name: 'Saç düzləşdirmə', price: 60, duration: 120 }
            ],
            reviews: [
                { author: 'Aynur K.', rating: 5, date: '2024-12-12', text: 'Əla master, saçımı mənimlə bərabər düşünür!' },
                { author: 'Günay M.', rating: 5, date: '2024-12-08', text: 'Hər dəfə gələndə razı qalıram, tövsiyə edirəm.' }
            ],
            portfolio: [
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%23DBEAFE"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%233B82F6" text-anchor="middle" dy=".3em"%3E💇%3C/text%3E%3C/svg%3E',
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%23BFDBFE"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%233B82F6" text-anchor="middle" dy=".3em"%3E💇%3C/text%3E%3C/svg%3E'
            ]
        },
        {
            id: 3,
            name: 'Nigar Əliyeva',
            profession: 'Manikür ustası',
            category: 'manicure',
            rating: 5.0,
            reviewCount: 156,
            experience: '5 il təcrübə',
            address: 'Nərimanov r-nu, Bakı',
            priceRange: '20-50 AZN',
            nextAvailable: 'Bu gün, 16:30',
            phone: '+994701234567',
            image: 'data:image/svg+xml,%3Csvg width="400" height="400" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="400" height="400" fill="%233B82F6"/%3E%3Ctext x="50%25" y="50%25" font-size="120" fill="white" text-anchor="middle" dy=".3em"%3ENƏ%3C/text%3E%3C/svg%3E',
            services: [
                { id: 's9', name: 'Klassik manikür', price: 20, duration: 45 },
                { id: 's10', name: 'Gel lak', price: 30, duration: 60 },
                { id: 's11', name: 'Pedikür', price: 25, duration: 60 },
                { id: 's12', name: 'Nail art', price: 40, duration: 90 }
            ],
            reviews: [
                { author: 'Səbinə R.', rating: 5, date: '2024-12-18', text: 'Çox təmiz və peşəkar işləyir!' },
                { author: 'Tamilla İ.', rating: 5, date: '2024-12-14', text: 'Nail art dəqiq istədiyim kimi oldu.' }
            ],
            portfolio: [
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%23DBEAFE"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%233B82F6" text-anchor="middle" dy=".3em"%3E💅%3C/text%3E%3C/svg%3E',
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%23BFDBFE"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%233B82F6" text-anchor="middle" dy=".3em"%3E💅%3C/text%3E%3C/svg%3E',
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%2393C5FD"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%23FFFFFF" text-anchor="middle" dy=".3em"%3E💅%3C/text%3E%3C/svg%3E'
            ]
        },
        {
            id: 4,
            name: 'Tural Quliyev',
            profession: 'Massaj terapevti',
            category: 'massage',
            rating: 4.7,
            reviewCount: 64,
            experience: '4 il təcrübə',
            address: 'Səbail r-nu, Bakı',
            priceRange: '40-80 AZN',
            nextAvailable: 'Sabah, 10:00',
            phone: '+994551234568',
            image: 'data:image/svg+xml,%3Csvg width="400" height="400" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="400" height="400" fill="%2360A5FA"/%3E%3Ctext x="50%25" y="50%25" font-size="120" fill="white" text-anchor="middle" dy=".3em"%3ETQ%3C/text%3E%3C/svg%3E',
            services: [
                { id: 's13', name: 'Klassik massaj', price: 40, duration: 60 },
                { id: 's14', name: 'Dərin toxuma massajı', price: 50, duration: 60 },
                { id: 's15', name: 'Aromaterapiya', price: 60, duration: 75 },
                { id: 's16', name: 'İdman massajı', price: 55, duration: 60 }
            ],
            reviews: [
                { author: 'Elvin S.', rating: 5, date: '2024-12-16', text: 'Bel ağrım tamamilə keçdi, təşəkkürlər!' },
                { author: 'Orkhan M.', rating: 4, date: '2024-12-11', text: 'Yaxşı massaj, rahatlayıram.' }
            ],
            portfolio: [
                'data:image/svg+xml,%3Csvg width="300" height="300" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="300" height="300" fill="%23DBEAFE"/%3E%3Ctext x="50%25" y="50%25" font-size="60" fill="%233B82F6" text-anchor="middle" dy=".3em"%3E💆%3C/text%3E%3C/svg%3E'
            ]
        }
    ]
};


function generateTimeSlots() {
    const slots = [];
    for (let h = 9; h <= 18; h++) {
        slots.push(`${h}:00`);
        if (h < 18) slots.push(`${h}:30`);
    }
    return slots;
}


function getRandomOccupiedSlots(date) {
    const allSlots = generateTimeSlots();
    const occupied = [];
    const count = Math.floor(Math.random() * 5) + 2;
    for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * allSlots.length);
        if (!occupied.includes(allSlots[randomIndex])) {
            occupied.push(allSlots[randomIndex]);
        }
    }
    return occupied;
}


const PLATFORM_CONFIG = {
    commissionRate: 0.10, 
    commissionType: 'percentage', 
    fixedCommission: 5, 
    displayCommission: true 
};
