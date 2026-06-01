package models

type User struct {
    ID       int    `json:"id"`
    Login    string `json:"login"`
    Password string `json:"-"` // никогда не отдаём
    FIO      string `json:"fio"`
    Phone    string `json:"phone"`
    Email    string `json:"email"`
    IsAdmin  bool   `json:"is_admin"`
}