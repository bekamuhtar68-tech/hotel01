const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./hotel.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS rooms (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        description TEXT,
        price INTEGER,
        capacity INTEGER,
        images TEXT,
        amenities TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        room_id INTEGER,
        check_in TEXT,
        check_out TEXT,
        guests INTEGER,
        status TEXT DEFAULT 'active'
    )`);

    db.get("SELECT count(*) as count FROM rooms", (err, row) => {
        if (row && row.count === 0) {
            db.run(`INSERT INTO rooms (name, description, price, capacity, images, amenities) VALUES 
            ('Стандарт', 'Уютный одноместный номер со всеми удобствами.', 12000, 1, '[]', 'Wi-Fi, ТВ'),
            ('Двухместный люкс', 'Просторный номер с большой кроватью и видом на парк.', 25000, 2, '[]', 'Wi-Fi, Кондиционер, Мини-бар'),
            ('Семейный номер', 'Идеально для отдыха с детьми. Две комнаты и кухня.', 45000, 4, '[]', 'Wi-Fi, Кухня, Ванная')`);
        }
    });
});

app.get('/api/rooms', (req, res) => {
    const { check_in, check_out, guests } = req.query;
    let sql = "SELECT * FROM rooms WHERE capacity >= ?";
    let params = [guests || 0];

    if (check_in && check_out) {
        sql += ` AND id NOT IN (
            SELECT room_id FROM bookings 
            WHERE (check_in < ? AND check_out > ?) AND status = 'active'
        )`;
        params.push(check_out, check_in);
    }

    db.all(sql, params, (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

app.post('/api/bookings', (req, res) => {
    const { room_id, check_in, check_out, guests } = req.body;
    const checkSql = `SELECT * FROM bookings WHERE room_id = ? AND (check_in < ? AND check_out > ?) AND status = 'active'`;
    
    db.get(checkSql, [room_id, check_out, check_in], (err, row) => {
        if (row) return res.status(400).json({ error: 'Conflict' });
        
        db.run(`INSERT INTO bookings (room_id, check_in, check_out, guests) VALUES (?, ?, ?, ?)`, 
        [room_id, check_in, check_out, guests], function(err) {
            if (err) return res.status(500).json(err);
            res.json({ id: this.lastID });
        });
    });
});

app.get('/api/my-bookings', (req, res) => {
    const sql = `SELECT bookings.*, rooms.name FROM bookings JOIN rooms ON bookings.room_id = rooms.id`;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

app.post('/api/bookings/:id/cancel', (req, res) => {
    db.run(`UPDATE bookings SET status = 'cancelled' WHERE id = ?`, [req.params.id], (err) => {
        if (err) return res.status(500).json(err);
        res.json({ success: true });
    });
});

app.listen(5000, () => {
    console.log('Server started on port 5000');
});