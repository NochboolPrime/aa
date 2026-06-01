package models

import "time"

type Application struct {
    ID        int       `json:"id"`
    UserID    int       `json:"user_id"`
    Course    string    `json:"course"`
    StartDate string    `json:"start_date"` // формат YYYY-MM-DD
    Payment   string    `json:"payment"`    // "Наличными" или "Перевод по телефону"
    Status    string    `json:"status"`
    CreatedAt time.Time `json:"created_at"`
}