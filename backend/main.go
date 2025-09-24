package main

import (
	"backend/services"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

type ResponseObject struct {
	Page     int               `json:"page"`
	PageSize int               `json:"page_size"`
	Total    int64             `json:"total"`
	Data     []services.Ticket `json:"data"`
}

func getTickets(c *gin.Context) {
	var tickets []services.Ticket
	var ticketsResult []services.Ticket
	var objectResponse ResponseObject

	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	pageSize, _ := strconv.Atoi(c.DefaultQuery("page_size", "10"))

	offSet := (page - 1) * pageSize
	result := services.DB.Limit(pageSize).Offset(offSet).Find(&ticketsResult)
	total_items := services.DB.Find(&tickets).RowsAffected

	if result.Error != nil {
		c.AbortWithStatusJSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}

	objectResponse = ResponseObject{
		Page:     page,
		PageSize: pageSize,
		Total:    total_items,
		Data:     ticketsResult,
	}
	c.IndentedJSON(http.StatusOK, objectResponse)
}

func getTicketByID(c *gin.Context) {
	ID := c.Param("id")
	var ticket services.Ticket
	result := services.DB.First(&ticket, ID)
	if result.Error != nil {
		c.AbortWithStatusJSON(http.StatusNotFound, gin.H{"error": result.Error.Error()})
		return
	}
	c.IndentedJSON(http.StatusOK, ticket)
}

func saveTicket(c *gin.Context) {
	var ticket services.Ticket
	if err := c.BindJSON(&ticket); err != nil {
		c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if ticket.Status != "closed" && ticket.Status != "open" {
		c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": "Status must be closed or open"})
		return
	}
	if ticket.Username == "" {
		c.AbortWithStatusJSON(http.StatusBadRequest, gin.H{"error": "Username cannot be empty"})
		return
	}

	result := services.DB.Create(&ticket)
	if result.Error != nil {
		c.AbortWithStatusJSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}
	c.IndentedJSON(http.StatusCreated, ticket)
}

func updateTicket(c *gin.Context) {
	id := c.Param("id")
	var ticket services.Ticket
	if err := c.ShouldBindJSON(&ticket); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	result := services.DB.Model(&services.Ticket{}).Where("id = ?", id).Updates(ticket)
	if result.Error != nil {
		c.AbortWithStatusJSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}
	c.IndentedJSON(http.StatusOK, result)
}

func deleteTicket(c *gin.Context) {
	id := c.Param("id")
	result := services.DB.Delete(&services.Ticket{}, id)
	if result.Error != nil {
		c.AbortWithStatusJSON(http.StatusInternalServerError, gin.H{"error": result.Error.Error()})
		return
	}
	c.IndentedJSON(http.StatusOK, gin.H{"message": "Ticket deleted successfully"})
}

func main() {

	services.SetupDb()
	router := gin.Default()
	router.GET("/tickets", getTickets)
	router.GET("/ticket/:id", getTicketByID)
	router.PUT("/ticket/:id", updateTicket)
	router.POST("/ticket", saveTicket)
	router.DELETE("/ticket/:id", deleteTicket)
	router.Run(":8080")
}
