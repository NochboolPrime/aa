package repository

import (
    "context"
    "course-portal/internal/models"
    "fmt"
    "github.com/jackc/pgx/v5"
    "github.com/jackc/pgx/v5/pgxpool"
)

type DBConfig struct {
    Host     string
    Port     string
    User     string
    Password string
    DBName   string
}

type Postgres struct {
    pool *pgxpool.Pool
}

func NewPostgresDB(cfg DBConfig) *Postgres {
    dsn := fmt.Sprintf("postgres://%s:%s@%s:%s/%s?sslmode=disable",
        cfg.User, cfg.Password, cfg.Host, cfg.Port, cfg.DBName)

    pool, err := pgxpool.New(context.Background(), dsn)
    if err != nil {
        panic(err)
    }
    return &Postgres{pool: pool}
}

func (p *Postgres) Close() {
    p.pool.Close()
}

// Методы ниже — с подробными комментариями, где что менять