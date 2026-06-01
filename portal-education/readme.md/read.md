# 🚀 ПОЛНОЕ РУКОВОДСТВО ПО ПРОЕКТУ — ВСЁ В ОДНОМ ДОКУМЕНТЕ
# Портал записи на курсы дополнительного профессионального образования

## 1. УСТАНОВКА (выполните по очереди)

```bash
npm install express
npm install ejs
npm install pg
npm install bcrypt
npm install dotenv
npm install express-session
npm install connect-flash
npm install cookie-parser
npm install --save-dev nodemon
2. package.json (создайте файл)
JSON{
  "name": "education-portal",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "bcrypt": "^5.1.1",
    "connect-flash": "^0.1.1",
    "cookie-parser": "^1.4.6",
    "dotenv": "^16.4.5",
    "ejs": "^3.1.10",
    "express": "^4.19.2",
    "express-session": "^1.18.0",
    "pg": "^8.12.0"
  },
  "devDependencies": {
    "nodemon": "^3.1.4"
  }
}
3. Структура проекта
texteducation-portal/
├── .env
├── server.js
├── config/db.js
├── models/dbQueries.js
├── routes/auth.js
├── routes/application.js
├── routes/admin.js
├── views/
│   ├── layout.ejs
│   ├── register.ejs
│   ├── login.ejs
│   ├── dashboard.ejs
│   ├── new-application.ejs
│   └── admin/panel.ejs
└── public/css/style.css

4. ГДЕ И ЧТО МЕНЯТЬ — ПОДРОБНОЕ РУКОВОДСТВО
4.1. Подключение к базе данных → .env
envDB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=ВАШ_ПАРОЛЬ
DB_NAME=имя_базы

SESSION_SECRET=очень_длинный_секретный_ключ_123456789
PORT=3000
Менять: данные PostgreSQL и порт.

4.2. Регистрация — routes/auth.js (самое важное для изменений)
JavaScript// === ИЗМЕНЕНИЕ ВАЛИДАЦИИ РЕГИСТРАЦИИ ===
if (!login || login.length < 6 || !/^[a-zA-Z0-9]+$/.test(login)) { ... }   // ← длина и разрешённые символы логина

if (!password || password.length < 8) { ... }                             // ← минимальная длина пароля

if (!fio || !/^[А-Яа-яЁё\s]+$/.test(fio)) { ... }                         // ← правила для ФИО

if (!phone || !/^8$$   \d{3}   $$\d{3}-\d{2}-\d{2}$/.test(phone)) { ... }      // ← формат телефона

if (!email || !/^\S+@\S+\.\S+$/.test(email)) { ... }                      // ← формат email

// Сообщения об ошибках — меняйте текст здесь
req.flash('error', 'Ваш новый текст ошибки');
Где добавить новое поле в регистрацию:

Добавить <input name="newfield"> в views/register.ejs
Добавить newfield в const { ... } = req.body
Добавить колонку в таблицу users в БД
Добавить параметр в createUser в models/dbQueries.js


4.3. Новая заявка — routes/application.js
JavaScriptrouter.post('/new-application', isAuth, async (req, res) => {
    const { course, start_date, payment } = req.body;   // ← здесь добавляйте новые поля

    // Валидация
    if (!course || !start_date || !payment) { ... }

    // Добавление способов оплаты
    if (!['наличными', 'перевод по телефону', 'картой'].includes(payment)) { ... }
});
Как добавить новое поле в заявку:

Добавьте input в views/new-application.ejs
Добавьте его в const { } = req.body
Добавьте колонку в таблицу applications
Добавьте параметр в createApplication в models/dbQueries.js


4.4. Панель администратора — routes/admin.js
JavaScript// Статусы заявок — добавляйте сюда
<select name="status">
    <option value="Новая">Новая</option>
    <option value="Идет обучение">Идет обучение</option>
    <option value="Обучение завершено">Обучение завершено</option>
    <!-- Новые статусы добавляйте сюда -->
</select>

4.5. HTML-страницы (Views)

































ФайлЧто обычно меняютregister.ejsПоля ввода, плейсхолдеры, текст кнопокlogin.ejsТекст, ссылки на регистрациюnew-application.ejsПоля заявки (курс, дата, оплата)dashboard.ejsОтображение списка своих заявокadmin/panel.ejsТаблица всех заявок, кнопки смены статусаlayout.ejsШапка сайта, меню, футер, подключение CSS
Пример добавления поля в форму заявки (new-application.ejs):
ejs<label>Комментарий:</label>
<input type="text" name="comment" placeholder="Дополнительная информация">

4.6. SQL-запросы — models/dbQueries.js
Здесь все запросы к БД.
Если добавляете новые поля — меняйте INSERT и SELECT запросы.

4.7. Запуск и остановка
Bashnpm run dev        # Запуск с автоперезапуском
npm start          # Обычный запуск
Администратор:
Логин: Admin
Пароль: KorokNET

5. Полезные советы

Flash-сообщения (успех/ошибка) выводятся автоматически через success_msg и error_msg в шаблонах.
Сессия хранится 1 час (можно изменить в server.js).
Защита — пароли хэшируются, SQL-запросы параметризованы.
Для добавления CSS: создайте public/css/style.css и подключите в layout.ejs.