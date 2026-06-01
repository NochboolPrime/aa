package config

import "os"

type Config struct {
    DB           repository.DBConfig
    SessionSecret string
}

func Load() Config {
    return Config{
        DB: repository.DBConfig{
            Host:     getEnv("DB_HOST", "localhost"),
            Port:     getEnv("DB_PORT", "5432"),
            User:     getEnv("DB_USER", "postgres"),
            Password: getEnv("DB_PASSWORD", "yourpassword"),
            DBName:   getEnv("DB_NAME", "course_portal"),
        },
        SessionSecret: getEnv("SESSION_SECRET", "supersecretkeychangeinproduction"),
    }
}

func getEnv(key, fallback string) string {
    if value := os.Getenv(key); value != "" {
        return value
    }
    return fallback
}