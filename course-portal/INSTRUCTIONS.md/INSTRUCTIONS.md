# ИНСТРУКЦИЯ ПО ИЗМЕНЕНИЮ ПОРТАЛА

## 1. Изменение полей регистрации
Файл: `templates/register.html`
- Логин → `<input name="login" ...>`
- Пароль → `<input name="password" ...>`
- ФИО → `<input name="fio" ...>`
- Телефон → `<input name="phone" ...>`
- Email → `<input name="email" ...>`

В handler `handlers.Register` (функция `Register`) — смотри `c.PostForm("login")` и т.д.

## 2. Изменение полей заявки
Файл: `templates/new-application.html`
Поля:
- course
- start_date (type="date")
- payment (select: Наличными / Перевод по телефону)

## 3. Изменение статуса заявок
В `models/application.go` и в базе — поле `status`.
В админке меняется через POST /admin/applications/:id/status

## 4. Изменение логина/пароля администратора
Сейчас захардкожено в middleware.AdminRequired().
Хочешь через БД — просто используй users.is_admin = true.