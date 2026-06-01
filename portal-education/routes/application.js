const express = require('express');
const router = express.Router();
const queries = require('../models/dbQueries');

// Middleware: проверка авторизации
const isAuth = (req, res, next) => {
    if (!req.session.user) return res.redirect('/login');
    next();
};

router.get('/dashboard', isAuth, async (req, res) => {
    const apps = await queries.getUserApplications(req.session.user.id);
    res.render('dashboard', { applications: apps });
});

router.get('/new-application', isAuth, (req, res) => {
    res.render('new-application');
});

router.post('/new-application', isAuth, async (req, res) => {
    const { course, start_date, payment } = req.body;

    // === ПОЛЯ ДЛЯ ИЗМЕНЕНИЯ ===
    if (!course || course.trim() === '') {
        req.flash('error', 'Укажите название курса');
        return res.redirect('/new-application');
    }
    if (!start_date) {
        req.flash('error', 'Укажите дату начала обучения');
        return res.redirect('/new-application');
    }
    if (!['наличными', 'перевод по телефону'].includes(payment)) {
        req.flash('error', 'Выберите способ оплаты');
        return res.redirect('/new-application');
    }

    await queries.createApplication(
        req.session.user.id,
        course,
        start_date,
        payment
    );

    req.flash('success', 'Заявка успешно отправлена администратору!');
    res.redirect('/dashboard');
});

module.exports = router;