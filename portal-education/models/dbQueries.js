const pool = require('../config/db');

const queries = {
    // ====================== USERS ======================
    createUser: async (login, password, fio, phone, email) => {
        const result = await pool.query(
            `INSERT INTO users (login, password, fio, phone, email) 
             VALUES ($1, $2, $3, $4, $5) RETURNING id`,
            [login, password, fio, phone, email]
        );
        return result.rows[0];
    },

    findUserByLogin: async (login) => {
        const result = await pool.query('SELECT * FROM users WHERE login = $1', [login]);
        return result.rows[0];
    },

    // ====================== APPLICATIONS ======================
    createApplication: async (userId, course, startDate, payment) => {
        const result = await pool.query(
            `INSERT INTO applications (user_id, course, start_date, payment) 
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [userId, course, startDate, payment]
        );
        return result.rows[0];
    },

    getUserApplications: async (userId) => {
        const result = await pool.query(
            `SELECT * FROM applications 
             WHERE user_id = $1 ORDER BY created_at DESC`,
            [userId]
        );
        return result.rows;
    },

    getAllApplications: async () => {
        const result = await pool.query(
            `SELECT a.*, u.fio, u.login, u.email 
             FROM applications a 
             JOIN users u ON a.user_id = u.id 
             ORDER BY a.created_at DESC`
        );
        return result.rows;
    },

    updateApplicationStatus: async (appId, status) => {
        const result = await pool.query(
            `UPDATE applications SET status = $1 WHERE id = $2 RETURNING *`,
            [status, appId]
        );
        return result.rows[0];
    }
};

module.exports = queries;