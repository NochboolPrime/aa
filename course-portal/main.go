package main

import (
    "course-portal/config"
    "course-portal/internal/handlers"
    "course-portal/internal/repository"
    "github.com/gin-contrib/sessions"
    "github.com/gin-contrib/sessions/cookie"
    "github.com/gin-gonic/gin"
)

func main() {
    cfg := config.Load()

    db := repository.NewPostgresDB(cfg.DB)
    defer db.Close()

    r := gin.Default()

    // Сессии
    store := cookie.NewStore([]byte(cfg.SessionSecret))
    r.Use(sessions.Sessions("mysession", store))

    // Статические файлы
    r.Static("/static", "./static")

    // Шаблоны
    r.LoadHTMLGlob("templates/**/*")

    // Роуты
    r.GET("/", handlers.Home)
    r.GET("/register", handlers.ShowRegister)
    r.POST("/register", handlers.Register)
    r.GET("/login", handlers.ShowLogin)
    r.POST("/login", handlers.Login)
    r.GET("/logout", handlers.Logout)

    // Защищённые роуты пользователя
    user := r.Group("/user")
    user.Use(middleware.AuthRequired())
    {
        user.GET("/applications", handlers.MyApplications)
        user.GET("/new-application", handlers.ShowNewApplication)
        user.POST("/new-application", handlers.CreateApplication)
    }

    // Панель администратора
    admin := r.Group("/admin")
    admin.Use(middleware.AdminRequired())
    {
        admin.GET("/applications", handlers.AdminApplications)
        admin.POST("/applications/:id/status", handlers.UpdateStatus)
    }

    r.Run(":8080")
}