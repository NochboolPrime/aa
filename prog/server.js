const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: 'postgres',      // ← твой пользователь
    host: 'localhost',
    database: 'dpo_db',    // ← имя твоей базы
    password: 'твой_пароль', // ← твой пароль от postgres
    port: 5432,
});

// ====================== РЕГИСТРАЦИЯ ======================
app.post('/register', async (req, res) => {
    const { login, password, fio, phone, email } = req.body;
    
    try {
        const result = await pool.query(
            `INSERT INTO users (login, password, fio, phone, email) 
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [login, password, fio, phone, email]
        );
        res.json({ success: true, user: result.rows[0] });
    } catch (err) {
        res.json({ success: false, message: 'Логин уже занят или ошибка' });
    }
});

// ====================== ВХОД ======================
app.post('/login', async (req, res) => {
    const { login, password } = req.body;
    
    const result = await pool.query(
        'SELECT * FROM users WHERE login = $1 AND password = $2',
        [login, password]
    );
    
    if (result.rows.length > 0) {
        res.json({ success: true, user: result.rows[0] });
    } else {
        res.json({ success: false, message: 'Неверный логин или пароль' });
    }
});

// ====================== МОИ ЗАЯВКИ ======================
app.post('/my-apps', async (req, res) => {
    const { userId } = req.body;
    const result = await pool.query(
        'SELECT * FROM applications WHERE user_id = $1 ORDER BY id DESC',
        [userId]
    );
    res.json({ apps: result.rows });
});

// ====================== НОВАЯ ЗАЯВКА ======================
app.post('/new-app', async (req, res) => {
    const { userId, course, startDate, payment } = req.body;
    
    await pool.query(
        `INSERT INTO applications (user_id, course, start_date, payment, status) 
         VALUES ($1, $2, $3, $4, 'Новая')`,
        [userId, course, startDate, payment]
    );
    res.json({ success: true });
});

// ====================== ВСЕ ЗАЯВКИ ДЛЯ АДМИНА ======================
app.post('/all-apps', async (req, res) => {
    const result = await pool.query(`
        SELECT a.*, u.fio 
        FROM applications a 
        JOIN users u ON a.user_id = u.id 
        ORDER BY a.id DESC
    `);
    res.json({ apps: result.rows });
});

// ====================== СМЕНА СТАТУСА ======================
app.post('/change-status', async (req, res) => {
    const { appId, status } = req.body;
    await pool.query(
        'UPDATE applications SET status = $1 WHERE id = $2',
        [status, appId]
    );
    res.json({ success: true });
});

app.listen(3000, () => {
    console.log('Сервер запущен: http://localhost:3000');
});