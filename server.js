const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'bookings.json');

const DEFAULT_BOOKINGS = [
    { id: 1, guestName: 'Коваленко Олександр', room: '101', dateFrom: '2026-11-25', dateTo: '2026-11-28' },
    { id: 2, guestName: 'Мельник Ірина', room: '201', dateFrom: '2026-11-26', dateTo: '2026-11-30' },
    { id: 3, guestName: 'Бондаренко Дмитро', room: '301', dateFrom: '2026-11-27', dateTo: '2026-12-02' },
    { id: 4, guestName: 'Ткаченко Софія', room: '102', dateFrom: '2026-11-24', dateTo: '2026-11-27' },
    { id: 5, guestName: 'Шевчук Максим', room: '202', dateFrom: '2026-12-01', dateTo: '2026-12-05' }
];

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8'
};

function loadBookings() {
    try {
        if (fs.existsSync(DATA_FILE)) {
            const raw = fs.readFileSync(DATA_FILE, 'utf8');
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (err) {
        console.error('Помилка читання bookings.json, використано початкові дані:', err.message);
    }
    saveBookings(DEFAULT_BOOKINGS);
    return [...DEFAULT_BOOKINGS];
}

function saveBookings(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

let bookings = loadBookings();
let nextId = bookings.reduce((max, b) => Math.max(max, Number(b.id) || 0), 0) + 1;

function findDateConflict(room, dateFrom, dateTo, excludeId = null) {
    return bookings.find(b =>
        b.id !== excludeId &&
        String(b.room) === String(room) &&
        dateFrom < b.dateTo &&
        dateTo > b.dateFrom
    );
}

function parseRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (err) {
                reject(new Error('Некоректний формат JSON'));
            }
        });
        req.on('error', reject);
    });
}

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(data));
}

function serveStaticFile(res, fileName) {
    const filePath = path.join(__dirname, fileName);
    const ext = path.extname(fileName);
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end(`Файл ${fileName} не знайдено`);
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(content);
    });
}

function openBrowser(url) {
    if (process.env.NO_OPEN === '1') return;
    if (process.platform === 'win32') {
        exec(`start "" "${url}"`);
    } else if (process.platform === 'darwin') {
        exec(`open "${url}"`);
    } else {
        exec(`xdg-open "${url}"`);
    }
}

const server = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const urlPath = req.url.split('?')[0];

    if (req.method === 'GET' && (urlPath === '/' || urlPath === '/index.html')) {
        serveStaticFile(res, 'index.html');
        return;
    }
    if (req.method === 'GET' && urlPath === '/style.css') {
        serveStaticFile(res, 'style.css');
        return;
    }
    if (req.method === 'GET' && urlPath === '/script.js') {
        serveStaticFile(res, 'script.js');
        return;
    }

    if (req.method === 'GET' && urlPath === '/api/bookings') {
        sendJson(res, 200, bookings);
        return;
    }

    if (req.method === 'POST' && urlPath === '/api/bookings') {
        try {
            const { guestName, room, dateFrom, dateTo } = await parseRequestBody(req);

            if (!guestName || !String(guestName).trim() || !room || !dateFrom || !dateTo) {
                sendJson(res, 400, { error: 'Усі поля є обов’язковими для заповнення.' });
                return;
            }

            if (dateFrom >= dateTo) {
                sendJson(res, 400, { error: 'Дата виїзду повинна бути пізнішою за дату заїзду.' });
                return;
            }

            const conflict = findDateConflict(room, dateFrom, dateTo);
            if (conflict) {
                sendJson(res, 409, {
                    error: `Конфлікт дат! Номер №${room} вже зайнятий (гість: ${conflict.guestName}, ${conflict.dateFrom} — ${conflict.dateTo}).`
                });
                return;
            }

            const newBooking = {
                id: nextId++,
                guestName: String(guestName).trim(),
                room: String(room),
                dateFrom,
                dateTo
            };

            bookings.push(newBooking);
            saveBookings(bookings);
            sendJson(res, 201, newBooking);
        } catch (err) {
            sendJson(res, 400, { error: err.message });
        }
        return;
    }

    if (req.method === 'PUT' && urlPath.startsWith('/api/bookings/')) {
        const id = Number(urlPath.split('/')[3]);
        const index = bookings.findIndex(b => b.id === id);

        if (index === -1) {
            sendJson(res, 404, { error: `Бронювання #${id} не знайдено.` });
            return;
        }

        try {
            const { guestName, room, dateFrom, dateTo } = await parseRequestBody(req);

            if (!guestName || !String(guestName).trim() || !room || !dateFrom || !dateTo) {
                sendJson(res, 400, { error: 'Усі поля є обов’язковими для заповнення.' });
                return;
            }

            if (dateFrom >= dateTo) {
                sendJson(res, 400, { error: 'Дата виїзду повинна бути пізнішою за дату заїзду.' });
                return;
            }

            const conflict = findDateConflict(room, dateFrom, dateTo, id);
            if (conflict) {
                sendJson(res, 409, {
                    error: `Конфлікт дат при редагуванні! Номер №${room} зайнятий гостем ${conflict.guestName} (${conflict.dateFrom} — ${conflict.dateTo}).`
                });
                return;
            }

            bookings[index] = {
                id,
                guestName: String(guestName).trim(),
                room: String(room),
                dateFrom,
                dateTo
            };

            saveBookings(bookings);
            sendJson(res, 200, bookings[index]);
        } catch (err) {
            sendJson(res, 400, { error: err.message });
        }
        return;
    }

    if (req.method === 'DELETE' && urlPath.startsWith('/api/bookings/')) {
        const id = Number(urlPath.split('/')[3]);
        const initialLength = bookings.length;
        bookings = bookings.filter(b => b.id !== id);

        if (bookings.length === initialLength) {
            sendJson(res, 404, { error: `Бронювання #${id} не знайдено.` });
            return;
        }

        saveBookings(bookings);
        sendJson(res, 200, { message: `Бронювання #${id} успішно видалено.` });
        return;
    }

    sendJson(res, 404, { error: 'Маршрут не знайдено' });
});

server.listen(PORT, () => {
    const url = `http://localhost:${PORT}`;
    console.log(`HTTP-сервер Node.js запущено: ${url}`);
    openBrowser(url);
});
