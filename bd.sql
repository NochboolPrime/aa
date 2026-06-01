-- 1. Таблица пользователей
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    login VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(100) NOT NULL,
    fio VARCHAR(150) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(100),
    is_admin BOOLEAN DEFAULT FALSE
);

-- 2. Таблица заявок
CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    course VARCHAR(200) NOT NULL,
    start_date DATE NOT NULL,
    payment VARCHAR(50) NOT NULL,
    status VARCHAR(50) DEFAULT 'Новая',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Создаём администратора
INSERT INTO users (login, password, fio, is_admin)
VALUES ('Admin', 'KorokNET', 'Администратор', TRUE)
ON CONFLICT (login) DO NOTHING;