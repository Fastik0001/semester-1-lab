class Booking {
    constructor(id, guestName, room, dateFrom, dateTo) {
        this.id = id;
        this.guestName = guestName;
        this.room = room;
        this.dateFrom = dateFrom;
        this.dateTo = dateTo;
    }

    getNights() {
        const start = new Date(this.dateFrom);
        const end = new Date(this.dateTo);
        const diff = end - start;
        return Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
    }

    conflictsWith(room, checkFrom, checkTo) {
        if (String(this.room) !== String(room)) {
            return false;
        }
        return checkFrom < this.dateTo && checkTo > this.dateFrom;
    }
}

const roomsCatalog = [
    {
        number: "101",
        title: "Стандарт (1-місний)",
        features: "18 м² • Односпальне ліжко • Wi-Fi • Сніданок",
        price: 1200,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
    },
    {
        number: "102",
        title: "Стандарт (2-місний)",
        features: "24 м² • Ліжко Queen-size • Кондиціонер • Вид у двір",
        price: 1650,
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80"
    },
    {
        number: "201",
        title: "Напівлюкс",
        features: "32 м² • King-size • Робоча зона • Кавомашина",
        price: 2300,
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=800&q=80"
    },
    {
        number: "202",
        title: "Напівлюкс Плюс",
        features: "36 м² • Балкон • Ванна кімната преміум • Міні-бар",
        price: 2700,
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
    },
    {
        number: "301",
        title: "Люкс Панорамний",
        features: "48 м² • Панорамні вікна • Вітальня • Джакузі",
        price: 3600,
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"
    },
    {
        number: "302",
        title: "Королівські Апартаменти",
        features: "65 м² • 2 кімнати • Тераса • Персональний сервіс",
        price: 4900,
        image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    }
];

let bookings = [
    new Booking(1, "Коваленко Олександр", "101", "2026-11-25", "2026-11-28"),
    new Booking(2, "Мельник Ірина", "201", "2026-11-26", "2026-11-30"),
    new Booking(3, "Бондаренко Дмитро", "301", "2026-11-27", "2026-12-02"),
    new Booking(4, "Ткаченко Софія", "102", "2026-11-24", "2026-11-27"),
    new Booking(5, "Шевчук Максим", "202", "2026-12-01", "2026-12-05")
];

let nextId = 6;

const roomsGrid = document.getElementById("rooms-grid");
const bookingFormSection = document.getElementById("booking-form-section");
const bookingForm = document.getElementById("booking-form");
const guestNameInput = document.getElementById("guest-name");
const roomSelect = document.getElementById("room-select");
const dateFromInput = document.getElementById("date-from");
const dateToInput = document.getElementById("date-to");
const checkBtn = document.getElementById("check-btn");
const statusMessage = document.getElementById("status-message");

const filterRoomSelect = document.getElementById("filter-room");
const filterDateInput = document.getElementById("filter-date");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const bookingsTbody = document.getElementById("bookings-tbody");

const totalBookingsEl = document.getElementById("total-bookings");
const occupiedRoomsEl = document.getElementById("occupied-rooms");
const freeRoomsEl = document.getElementById("free-rooms");
const nearestCheckinEl = document.getElementById("nearest-checkin");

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
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function renderRoomCards() {
    const currentlySelected = roomSelect.value;
    roomsGrid.innerHTML = "";

    roomsCatalog.forEach(roomItem => {
        const roomBookingsCount = bookings.filter(b => String(b.room) === roomItem.number).length;
        const isSelected = currentlySelected === roomItem.number;

        const card = document.createElement("article");
        card.className = `room-card ${isSelected ? "selected" : ""}`;

        const fallback = getFallbackRoomImage(roomItem.number);

        card.innerHTML = `
            <div class="room-img-wrap">
                <img src="${roomItem.image}" alt="${roomItem.title}" loading="lazy">
                <span class="room-number-tag">№ ${roomItem.number}</span>
                <span class="room-bookings-tag ${roomBookingsCount > 0 ? "busy" : "free"}">
                    ${roomBookingsCount > 0 ? `Бронювань: ${roomBookingsCount}` : "Повністю вільний"}
                </span>
            </div>
            <div class="room-card-body">
                <h3 class="room-card-title">${roomItem.title}</h3>
                <p class="room-card-features">${roomItem.features}</p>
                <div class="room-card-footer">
                    <div class="room-price">${roomItem.price} грн <span>/ ніч</span></div>
                    <span class="select-room-hint">${isSelected ? "✓ Обрано" : "Обрати номер"}</span>
                </div>
            </div>
        `;

        const imgEl = card.querySelector("img");
        imgEl.onerror = () => {
            imgEl.src = fallback;
        };

        card.addEventListener("click", () => {
            roomSelect.value = roomItem.number;
            renderRoomCards();
            bookingFormSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
            guestNameInput.focus();
        });

        roomsGrid.appendChild(card);
    });
}

function findDateConflict(room, dateFrom, dateTo) {
    return bookings.find(booking => booking.conflictsWith(room, dateFrom, dateTo));
}

function showMessage(text, type) {
    statusMessage.textContent = text;
    statusMessage.className = `status-message ${type}`;
}

function validateBookingInputs(room, dateFrom, dateTo) {
    if (!dateFrom || !dateTo) {
        showMessage("Будь ласка, оберіть обидві дати: заїзду та виїзду.", "error");
        return false;
    }

    if (dateFrom >= dateTo) {
        showMessage("Помилка: дата виїзду повинна бути пізнішою за дату заїзду.", "error");
        return false;
    }

    const conflict = findDateConflict(room, dateFrom, dateTo);
    if (conflict) {
        showMessage(
            `Конфлікт дат! Номер №${room} вже зайнятий (гість: ${conflict.guestName}, період: ${conflict.dateFrom} — ${conflict.dateTo}).`,
            "error"
        );
        return false;
    }

    return true;
}

bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const guestName = guestNameInput.value.trim();
    const room = roomSelect.value;
    const dateFrom = dateFromInput.value;
    const dateTo = dateToInput.value;

    if (!guestName) {
        showMessage("Введіть ПІБ гостя.", "error");
        return;
    }

    if (!validateBookingInputs(room, dateFrom, dateTo)) {
        return;
    }

    const newBooking = new Booking(nextId++, guestName, room, dateFrom, dateTo);
    bookings.push(newBooking);

    showMessage(`Успішно! Номер №${room} заброньовано для ${guestName} (${dateFrom} — ${dateTo}).`, "success");
    guestNameInput.value = "";
    renderRoomCards();
    renderBookingsTable();
});

checkBtn.addEventListener("click", () => {
    const room = roomSelect.value;
    const dateFrom = dateFromInput.value;
    const dateTo = dateToInput.value;

    if (validateBookingInputs(room, dateFrom, dateTo)) {
        showMessage(`Номер №${room} вільний у період з ${dateFrom} по ${dateTo}. Можна оформлювати бронювання!`, "success");
    }
});

function deleteBooking(id) {
    bookings = bookings.filter(booking => booking.id !== id);
    showMessage(`Бронювання #${id} успішно видалено.`, "success");
    renderRoomCards();
    renderBookingsTable();
}

function getInitials(name) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(part => part[0].toUpperCase())
        .join("");
}

function formatNights(nights) {
    if (nights % 10 === 1 && nights % 100 !== 11) return `${nights} ніч`;
    if ([2, 3, 4].includes(nights % 10) && ![12, 13, 14].includes(nights % 100)) return `${nights} ночі`;
    return `${nights} ночей`;
}

function renderBookingsTable() {
    const selectedRoom = filterRoomSelect.value;
    const selectedDate = filterDateInput.value;

    const filteredBookings = bookings.filter(booking => {
        const matchesRoom = (selectedRoom === "all") || (String(booking.room) === selectedRoom);
        const matchesDate = !selectedDate || (booking.dateFrom <= selectedDate && selectedDate <= booking.dateTo);
        return matchesRoom && matchesDate;
    });

    bookingsTbody.innerHTML = "";

    if (filteredBookings.length === 0) {
        bookingsTbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="8">За обраними параметрами активних бронювань не знайдено.</td>
            </tr>
        `;
    } else {
        filteredBookings.forEach(booking => {
            const tr = document.createElement("tr");
            const nights = booking.getNights();

            tr.innerHTML = `
                <td><strong>#${booking.id}</strong></td>
                <td>
                    <div class="guest-cell">
                        <span class="guest-avatar">${getInitials(booking.guestName)}</span>
                        <span class="guest-name-text">${booking.guestName}</span>
                    </div>
                </td>
                <td><span class="room-badge">№ ${booking.room}</span></td>
                <td>${booking.dateFrom}</td>
                <td>${booking.dateTo}</td>
                <td><span class="nights-pill">${formatNights(nights)}</span></td>
                <td>
                    <span class="status-badge">
                        <span class="status-dot"></span>Активне
                    </span>
                </td>
                <td>
                    <button type="button" class="delete-btn">Видалити</button>
                </td>
            `;

            tr.querySelector(".delete-btn").addEventListener("click", () => deleteBooking(booking.id));
            bookingsTbody.appendChild(tr);
        });
    }

    updateStats();
}

function updateStats() {
    totalBookingsEl.textContent = bookings.length;

    const uniqueRooms = new Set(bookings.map(b => String(b.room)));
    occupiedRoomsEl.textContent = `${uniqueRooms.size} / ${roomsCatalog.length}`;
    freeRoomsEl.textContent = Math.max(0, roomsCatalog.length - uniqueRooms.size);

    if (bookings.length > 0) {
        const sortedDates = bookings.map(b => b.dateFrom).sort();
        nearestCheckinEl.textContent = sortedDates[0];
    } else {
        nearestCheckinEl.textContent = "—";
    }
}

roomSelect.addEventListener("change", renderRoomCards);

filterRoomSelect.addEventListener("change", renderBookingsTable);
filterDateInput.addEventListener("input", renderBookingsTable);

resetFiltersBtn.addEventListener("click", () => {
    filterRoomSelect.value = "all";
    filterDateInput.value = "";
    renderBookingsTable();
});

dateFromInput.value = "2026-11-28";
dateToInput.value = "2026-11-30";

renderRoomCards();
renderBookingsTable();