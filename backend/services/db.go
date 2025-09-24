package services

import (
	"fmt"
	"log"
	"os"
	"time"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type Ticket struct {
	gorm.Model
	Status   string
	Username string
}

var tickets = []Ticket{
	{Status: "open", Username: "John Doe"},
	{Status: "closed", Username: "Jane Doe"},
	{Status: "open", Username: "Alice Smith"},
	{Status: "closed", Username: "Bob Johnson"},
	{Status: "closed", Username: "Charlie Brown"},
	{Status: "open", Username: "Diana Prince"},
	{Status: "closed", Username: "Ethan Hunt"},
	{Status: "closed", Username: "Fiona Gallagher"},
	{Status: "open", Username: "George Miller"},
	{Status: "closed", Username: "Hannah Montana"},
	{Status: "closed", Username: "Ian Curtis"},
	{Status: "open", Username: "Julia Roberts"},
	{Status: "closed", Username: "Kevin Spacey"},
	{Status: "closed", Username: "Laura Palmer"},
	{Status: "open", Username: "Michael Scott"},
	{Status: "closed", Username: "Nancy Drew"},
	{Status: "closed", Username: "Oscar Wilde"},
	{Status: "open", Username: "Pam Beesly"},
	{Status: "closed", Username: "Quentin Tarantino"},
	{Status: "closed", Username: "Rachel Green"},
	{Status: "open", Username: "Steve Rogers"},
	{Status: "closed", Username: "Tony Stark"},
}
var DB *gorm.DB

func SetupDb() {
	dsn := fmt.Sprintf(
		"host=%s user=%s password=%s dbname=%s port=%s sslmode=disable",
		getEnv("DB_HOST", "db"),
		getEnv("DB_USER", "postgres"),
		getEnv("DB_PASSWORD", "postgres"),
		getEnv("DB_NAME", "support_db"),
		getEnv("DB_PORT", "5432"),
	)

	var database *gorm.DB
	var err error

	for i := 0; i < 10; i++ {
		database, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
		if err == nil {
			break
		}
		log.Printf("Waiting for DB... try %d/10: %v", i+1, err)
		time.Sleep(3 * time.Second)
	}

	if err != nil {
		log.Fatal("Could not connect to DB:", err)
	}

	DB = database
	migrate()
}

func migrate() {
	DB.AutoMigrate(&Ticket{})

	var count int64
	if err := DB.Model(&Ticket{}).Count(&count).Error; err != nil {
		log.Fatal("failed to count tickets: ", err)
	}
	if count == 0 {
		for _, ticket := range tickets {
			if err := DB.Create(&ticket).Error; err != nil {
				log.Fatal("failed to create ticket: ", err)
			}
		}
	}
}

func getEnv(key, fallback string) string {
	if value, ok := os.LookupEnv(key); ok {
		return value
	}
	return fallback
}
