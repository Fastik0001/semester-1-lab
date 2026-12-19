const API_URL = '/api/bookings';

const roomsCatalog = [
    {
        number: '101',
        title: 'Стандарт (1-місний)',
        features: '18 м² • Односпальне ліжко • Wi-Fi • Сніданок',
        price: 1200,
        image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'
    },
    {
        number: '102',
        title: 'Стандарт (2-місний)',
        features: '24 м² • Ліжко Queen-size • Кондиціонер • Вид у двір',
        price: 1650,
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80'
    },
    {
        number: '201',
        title: 'Напівлюкс',
        features: '32 м² • King-size • Робоча зона • Кавомашина',
        price: 2300,
        image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80'
    },
    {
        number: '202',
        title: 'Напівлюкс Плюс',
        features: '36 м² • Балкон • Ванна кімната преміум • Міні-бар',
        price: 2700,
        image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80'
    },
    {
        number: '301',
        title: 'Люкс Панорамний',
        features: '48 м² • Панорамні вікна • Вітальня • Джакузі',
        price: 3600,
        image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80'
    },
    {
        number: '302',
        title: 'Королівські Апартаменти',
        features: '65 м² • 2 кімнати • Тераса • Персональний сервіс',
        price: 4900,
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80'
    }
];

let allBookings = [];

const roomsGrid = document.getElementById('rooms-grid');
const bookingFormSection = document.getElementById('booking-form-section');
const formTitle = document.getElementById('form-title');
const bookingForm = document.getElementById('booking-form');
const editIdInput = document.getElementById('edit-id');
const guestNameInput = document.getElementById('guest-name');
const roomSelect = document.getElementById('room-select');
const dateFromInput = document.getElementById('date-from');
const dateToInput = document.getElementById('date-to');
const checkBtn = document.getElementById('check-btn');
const submitBtn = document.getElementById('submit-btn');
const cancelEditBtn = document.getElementById('cancel-edit-btn');
const statusMessage = document.getElementById('status-message');

const filterRoomSelect = document.getElementById('filter-room');
const filterDateInput = document.getElementById('filter-date');
const resetFiltersBtn = document.getElementById('reset-filters-btn');
const bookingsTbody = document.getElementById('bookings-tbody');

const totalBookingsEl = document.getElementById('total-bookings');
const occupiedRoomsEl = document.getElementById('occupied-rooms');
const freeRoomsEl = document.getElementById('free-rooms');
const nearestCheckinEl = document.getElementById('nearest-checkin');

function getFallbackRoomImage(roomNumber) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360">
        <defs>
            <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1e293b"/>
                <stop offset="100%" stop-color="#0f172a"/>
            </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#bg)"/>
        <text x="50%" y="48%" font-size="52" text-anchor="middle">🏨</text>
        <text x="50%" y="68%" font-family="sans-serif" font-size="22" fill="#fcd34d" text-anchor="middle">Номер № ${roomNumber}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function showMessage(text, type) {
    statusMessage.textContent = text;
    statusMessage.className = `status-message ${type}`;
}

function calcNights(dateFrom, dateTo) {
    const diff = new Date(dateTo) - new Date(dateFrom);
    return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
}

function formatNights(nights) {
    if (nights % 10 === 1 && nights % 100 !== 11) return `${nights} ніч`;
    if ([2, 3, 4].includes(nights % 10) && ![12, 13, 14].includes(nights % 100)) return `${nights} ночі`;
    return `${nights} ночей`;
}

function getInitials(name) {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join('');
}

async function loadBookings() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Сервер повернув помилку');
        }
        allBookings = await response.json();
        renderRoomCards();
        renderBookingsTable();
        updateStats();
    } catch (err) {
        showMessage('Помилка з’єднання із сервером Node.js. Переконайтеся, що server.js запущено.', 'error');
    }
}

function renderRoomCards() {
    const currentlySelected = roomSelect.value;
    roomsGrid.innerHTML = '';

    roomsCatalog.forEach(roomItem => {
        const roomBookingsCount = allBookings.filter(b => String(b.room) === roomItem.number).length;
        const isSelected = currentlySelected === roomItem.number;

        const card = document.createElement('article');
        card.className = `room-card ${isSelected ? 'selected' : ''}`;
        const fallback = getFallbackRoomImage(roomItem.number);

        card.innerHTML = `
            <div class="room-img-wrap">
                <img src="${roomItem.image}" alt="${roomItem.title}" loading="lazy">
                <span class="room-number-tag">№ ${roomItem.number}</span>
                <span class="room-bookings-tag ${roomBookingsCount > 0 ? 'busy' : 'free'}">
                    ${roomBookingsCount > 0 ? `Бронювань: ${roomBookingsCount}` : 'Повністю вільний'}
                </span>
            </div>
            <div class="room-card-body">
                <h3 class="room-card-title">${roomItem.title}</h3>
                <p class="room-card-features">${roomItem.features}</p>
                <div class="room-card-footer">
                    <div class="room-price">${roomItem.price} грн <span>/ ніч</span></div>
                    <span class="select-room-hint">${isSelected ? '✓ Обрано' : 'Обрати номер'}</span>
                </div>
            </div>
        `;

        const imgEl = card.querySelector('img');
        imgEl.onerror = () => {
            imgEl.src = fallback;
        };

        card.addEventListener('click', () => {
            roomSelect.value = roomItem.number;
            renderRoomCards();
            bookingFormSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            guestNameInput.focus();
        });

        roomsGrid.appendChild(card);
    });
}

function renderBookingsTable() {
    const selectedRoom = filterRoomSelect.value;
    const selectedDate = filterDateInput.value;

    const filtered = allBookings.filter(b => {
        const matchRoom = selectedRoom === 'all' || String(b.room) === selectedRoom;
        const matchDate = !selectedDate || (b.dateFrom <= selectedDate && selectedDate <= b.dateTo);
        return matchRoom && matchDate;
    });

    bookingsTbody.innerHTML = '';

    if (filtered.length === 0) {
        bookingsTbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="8">За обраними параметрами активних бронювань не знайдено.</td>
            </tr>
        `;
        return;
    }

    filtered.forEach(b => {
        const tr = document.createElement('tr');
        const nights = calcNights(b.dateFrom, b.dateTo);

        tr.innerHTML = `
            <td><strong>#${b.id}</strong></td>
            <td>
                <div class="guest-cell">
                    <span class="guest-avatar">${getInitials(b.guestName)}</span>
                    <span class="guest-name-text">${b.guestName}</span>
                </div>
            </td>
            <td><span class="room-badge">№ ${b.room}</span></td>
            <td>${b.dateFrom}</td>
            <td>${b.dateTo}</td>
            <td><span class="nights-pill">${formatNights(nights)}</span></td>
            <td>
                <span class="status-badge">
                    <span class="status-dot"></span>Активне
                </span>
            </td>
            <td>
                <div class="action-group">
                    <button type="button" class="edit-btn">Редагувати</button>
                    <button type="button" class="delete-btn">Видалити</button>
                </div>
            </td>
        `;

        tr.querySelector('.edit-btn').addEventListener('click', () => startEdit(b));
        tr.querySelector('.delete-btn').addEventListener('click', () => deleteBooking(b.id));
        bookingsTbody.appendChild(tr);
    });
}

function updateStats() {
    totalBookingsEl.textContent = allBookings.length;

    const uniqueRooms = new Set(allBookings.map(b => String(b.room)));
    occupiedRoomsEl.textContent = `${uniqueRooms.size} / ${roomsCatalog.length}`;
    freeRoomsEl.textContent = Math.max(0, roomsCatalog.length - uniqueRooms.size);

    if (allBookings.length > 0) {
        const nearest = [...allBookings].map(b => b.dateFrom).sort()[0];
        nearestCheckinEl.textContent = nearest;
    } else {
        nearestCheckinEl.textContent = '—';
    }
}

function startEdit(booking) {
    editIdInput.value = booking.id;
    guestNameInput.value = booking.guestName;
    roomSelect.value = booking.room;
    dateFromInput.value = booking.dateFrom;
    dateToInput.value = booking.dateTo;

    formTitle.textContent = `Редагування бронювання #${booking.id}`;
    submitBtn.textContent = 'Зберегти зміни';
    submitBtn.className = 'btn btn-warning';
    cancelEditBtn.classList.remove('hidden');

    renderRoomCards();
    bookingFormSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function resetFormMode() {
    editIdInput.value = '';
    bookingForm.reset();
    dateFromInput.value = '2026-11-28';
    dateToInput.value = '2026-11-30';

    formTitle.textContent = 'Додати нове бронювання';
    submitBtn.textContent = '+ Додати бронювання';
    submitBtn.className = 'btn btn-primary';
    cancelEditBtn.classList.add('hidden');
    renderRoomCards();
}

checkBtn.addEventListener('click', () => {
    const room = roomSelect.value;
    const dateFrom = dateFromInput.value;
    const dateTo = dateToInput.value;
    const excludeId = editIdInput.value ? Number(editIdInput.value) : null;

    if (!dateFrom || !dateTo) {
        showMessage('Будь ласка, оберіть обидві дати: заїзду та виїзду.', 'error');
        return;
    }

    if (dateFrom >= dateTo) {
        showMessage('Помилка: дата виїзду повинна бути пізнішою за дату заїзду.', 'error');
        return;
    }

    const conflict = allBookings.find(b =>
        b.id !== excludeId &&
        String(b.room) === String(room) &&
        dateFrom < b.dateTo &&
        dateTo > b.dateFrom
    );

    if (conflict) {
        showMessage(
            `Конфлікт дат! Номер №${room} вже зайнятий (гість: ${conflict.guestName}, період: ${conflict.dateFrom} — ${conflict.dateTo}).`,
            'error'
        );
        return;
    }

    showMessage(`Номер №${room} вільний у період з ${dateFrom} по ${dateTo}. Можна оформлювати бронювання!`, 'success');
});

bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const editId = editIdInput.value;
    const payload = {
        guestName: guestNameInput.value.trim(),
        room: roomSelect.value,
        dateFrom: dateFromInput.value,
        dateTo: dateToInput.value
    };

    const url = editId ? `${API_URL}/${editId}` : API_URL;
    const method = editId ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Помилка обробки запиту сервером.', 'error');
            return;
        }

        showMessage(
            editId
                ? `Бронювання #${editId} успішно оновлено на сервері!`
                : `Номер №${result.room} успішно заброньовано для ${result.guestName}!`,
            'success'
        );

        resetFormMode();
        await loadBookings();
    } catch (err) {
        showMessage('Не вдалося виконати запит до сервера Node.js.', 'error');
    }
});

async function deleteBooking(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        const result = await response.json();

        if (!response.ok) {
            showMessage(result.error || 'Помилка видалення.', 'error');
            return;
        }

        if (String(editIdInput.value) === String(id)) {
            resetFormMode();
        }

        showMessage(result.message, 'success');
        await loadBookings();
    } catch (err) {
        showMessage('Помилка з’єднання при видаленні.', 'error');
    }
}

roomSelect.addEventListener('change', renderRoomCards);
cancelEditBtn.addEventListener('click', resetFormMode);
filterRoomSelect.addEventListener('change', renderBookingsTable);
filterDateInput.addEventListener('input', renderBookingsTable);
resetFiltersBtn.addEventListener('click', () => {
    filterRoomSelect.value = 'all';
    filterDateInput.value = '';
    renderBookingsTable();
});

dateFromInput.value = '2026-11-28';
dateToInput.value = '2026-11-30';

loadBookings();
