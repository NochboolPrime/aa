const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const queries = require('../models/dbQueries');

router.get('/register', (req, res) => res.render('register'));
router.get('/login', (req, res) => res.render('login'));

// ====================== РЕГИСТРАЦИЯ ======================
router.post('/register', async (req, res) => {
    const { login, password, fio, phone, email } = req.body;

    // === ПОДРОБНЫЕ КОММЕНТАРИИ ДЛЯ ВАЛИДАЦИИ (можно менять) ===
    if (!login || login.length < 6 || !/^[a-zA-Z0-9]+$/.test(login)) {
        req.flash('error', 'Логин: только латиница + цифры, минимум 6 символов');
        return res.redirect('/register');
    }
    if (!password || password.length < 8) {
        req.flash('error', 'Пароль должен быть минимум 8 символов');
        return res.redirect('/register');
    }
    if (!fio || !/^[А-Яа-яЁё\s]+$/.test(fio)) {
        req.flash('error', 'ФИО: только кириллица и пробелы');
        return res.redirect('/register');
    }
    // Телефон: 8(XXX)XXX-XX-XX
    if (!phone || !/^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(phone)) {
        req.flash('error', 'Телефон в формате: 8(XXX)XXX-XX-XX');
        return res.redirect('/register');
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
        req.flash('error', 'Неверный формат email');
        return res.redirect('/register');
    }

    try {
        const existing = await queries.findUserByLogin(login);
        if (existing) {
            req.flash('error', 'Логин уже занят');
            return res.redirect('/register');
        }

        const hashed = await bcrypt.hash(password, 10);
        await queries.createUser(login, hashed, fio, phone, email);

        req.flash('success', 'Регистрация успешна! Войдите в систему.');
        res.redirect('/login');
    } catch (e) {
        console.error(e);
        req.flash('error', 'Ошибка сервера');
        res.redirect('/register');
    }
});

// ====================== АВТОРИЗАЦИЯ ======================
router.post('/login', async (req, res) => {
    const { login, password } = req.body;

    try {
        const user = await queries.findUserByLogin(login);
        if (!user || !(await bcrypt.compare(password, user.password))) {
            req.flash('error', 'Неверный логин или пароль');
            return res.redirect('/login');
        }

        req.session.user = {
            id: user.id,
            login: user.login,
            fio: user.fio,
            isAdmin: user.is_admin
        };

        if (user.is_admin) {
            return res.redirect('/admin/panel');
        }
        res.redirect('/dashboard');
    } catch (e) {
        req.flash('error', 'Ошибка сервера');
        res.redirect('/login');
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/login');
});

module.exports = router;