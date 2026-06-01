package middleware

import (
	"course-portal/internal/repository"
	"github.com/gin-gonic/gin"
)

func DBMiddleware(db *repository.PostgresDB) gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Set("db", db)
		c.Next()
	}
}