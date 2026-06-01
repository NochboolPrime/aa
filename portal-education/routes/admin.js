const express = require('express');
const router = express.Router();
const queries = require('../models/dbQueries');

const isAdmin = (req, res, next) => {
    if (!req.session.user || !req.session.user.isAdmin) {
        return res.redirect('/login');
    }
    next();
};

router.get('/panel', isAdmin, async (req, res) => {
    const apps = await queries.getAllApplications();
    res.render('admin/panel', { applications: apps });
});

router.post('/update-status', isAdmin, async (req, res) => {
    const { id, status } = req.body;
    await queries.updateApplicationStatus(id, status);
    res.redirect('/admin/panel');
});

module.exports = router;