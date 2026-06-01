package handlers

import (
	"course-portal/internal/repository"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func AdminApplications(c *gin.Context) {
	db := c.MustGet("db").(*repository.PostgresDB)
	apps, _ := db.GetAllApplications()
	c.HTML(http.StatusOK, "admin/applications.html", gin.H{"applications": apps})
}

func UpdateApplicationStatus(c *gin.Context) {
	id, _ := strconv.Atoi(c.Param("id"))
	status := c.PostForm("status")

	db := c.MustGet("db").(*repository.PostgresDB)
	db.UpdateApplicationStatus(id, status)
	c.Redirect(http.StatusFound, "/admin/applications")
}