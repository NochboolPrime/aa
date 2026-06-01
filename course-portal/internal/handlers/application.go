package handlers

import (
	"course-portal/internal/repository"
	"net/http"

	"github.com/gin-contrib/sessions"
	"github.com/gin-gonic/gin"
)

func MyApplications(c *gin.Context) {
	db := c.MustGet("db").(*repository.PostgresDB)
	userID := sessions.Default(c).Get("user_id").(int)

	apps, _ := db.GetApplicationsByUserID(userID)
	c.HTML(http.StatusOK, "my-applications.html", gin.H{"applications": apps})
}

func ShowNewApplicationPage(c *gin.Context) {
	c.HTML(http.StatusOK, "new-application.html", nil)
}

func CreateApplication(c *gin.Context) {
	db := c.MustGet("db").(*repository.PostgresDB)
	userID := sessions.Default(c).Get("user_id").(int)

	course := c.PostForm("course")
	startDate := c.PostForm("start_date")
	payment := c.PostForm("payment")

	db.CreateApplication(userID, course, startDate, payment)
	c.Redirect(http.StatusFound, "/user/applications")
}