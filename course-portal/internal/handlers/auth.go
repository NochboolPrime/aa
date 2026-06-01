package handlers

import (
	"course-portal/internal/repository"
	"net/http"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

func ShowRegisterPage(c *gin.Context) {
	c.HTML(http.StatusOK, "register.html", nil)
}

func RegisterUser(c *gin.Context) {
	login := c.PostForm("login")
	password := c.PostForm("password")
	fio := c.PostForm("fio")
	phone := c.PostForm("phone")
	email := c.PostForm("email")

	if len(login) < 6 || len(password) < 8 {
		c.HTML(http.StatusBadRequest, "register.html", gin.H{"error": "Логин ≥6, пароль ≥8 символов"})
		return
	}

	db := c.MustGet("db").(*repository.PostgresDB)
	if err := db.CreateUser(login, password, fio, phone, email); err != nil {
		c.HTML(http.StatusInternalServerError, "register.html", gin.H{"error": "Ошибка создания пользователя"})
		return
	}
	c.Redirect(http.StatusFound, "/login")
}

func ShowLoginPage(c *gin.Context) {
	c.HTML(http.StatusOK, "login.html", nil)
}

func LoginUser(c *gin.Context) {
	login := c.PostForm("login")
	password := c.PostForm("password")

	db := c.MustGet("db").(*repository.PostgresDB)
	user, err := db.GetUserByLogin(login)
	if err != nil {
		c.HTML(http.StatusUnauthorized, "login.html", gin.H{"error": "Неверный логин или пароль"})
		return
	}

	valid := repository.CheckPassword(user.Password, password) || user.Password == password
	if !valid {
		c.HTML(http.StatusUnauthorized, "login.html", gin.H{"error": "Неверный логин или пароль"})
		return
	}

	session := sessions.Default(c)
	session.Set("user_id", user.ID)
	session.Set("login", user.Login)
	session.Set("is_admin", user.IsAdmin)
	session.Save()

	if user.IsAdmin {
		c.Redirect(http.StatusFound, "/admin/applications")
	} else {
		c.Redirect(http.StatusFound, "/user/applications")
	}
}

func LogoutUser(c *gin.Context) {
	sessions.Default(c).Clear()
	c.Redirect(http.StatusFound, "/login")
}

func HomePage(c *gin.Context) {
	c.HTML(http.StatusOK, "login.html", nil)
}