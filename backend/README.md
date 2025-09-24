# Backend de Tickets

Este proyecto es una API REST para la gestión de tickets de soporte, desarrollada en Go usando Gin y GORM con PostgreSQL como base de datos.

## Características

- CRUD de tickets (crear, leer, actualizar, eliminar)
- Paginación en la consulta de tickets
- Migración automática y carga inicial de datos

## Datos iniciales

Al iniciar el proyecto, la base de datos se migra automáticamente y se cargan 22 tickets de ejemplo con distintos usuarios y estados.  
Esto permite que la API tenga datos disponibles desde el primer arranque.

## Requisitos

- Docker y Docker Compose
- Go 1.20 o superior

## Instalación y ejecución

1. **Clona el repositorio**
   ```sh
   git clone <url-del-repo>
   cd backend
   ```

2. **Levanta la base de datos con Docker Compose**
   ```sh
   docker-compose up -d
   ```

3. **Configura las variables de entorno (opcional)**
   Por defecto, la conexión usa:
   - host: `db`
   - user: `postgres`
   - password: `postgres`
   - dbname: `support_db`
   - port: `5432`

4. **Ejecuta el backend**
   ```sh
   go run main.go
   ```

La API estará disponible en [http://localhost:8080](http://localhost:8080).

## Endpoints

Puedes probar los endpoints usando el archivo `resquest.http` o herramientas como Postman.

### Obtener todos los tickets
```http
GET http://localhost:8080/tickets
Accept: application/json
```

### Obtener tickets con paginación
```http
GET http://localhost:8080/tickets?page=1&page_size=3
Accept: application/json
```

### Obtener ticket por ID
```http
GET http://localhost:8080/ticket/2
Accept: application/json
```

### Actualizar ticket por ID
```http
PUT http://localhost:8080/ticket/2
Content-Type: application/json

{
    "status": "closed",
    "username": "Jane Doe 2"
}
```

### Crear ticket
```http
POST http://localhost:8080/ticket
Content-Type: application/json

{
    "status": "closed",
    "username": "Jane Doe 2"
}
```

### Eliminar ticket por ID
```http
DELETE http://localhost:8080/ticket/2
Content-Type: application/json
```

## Migración y datos iniciales

Al iniciar el backend, se ejecuta una migración automática de la base de datos y se insertan los tickets de ejemplo si la tabla está vacía.  
Esto facilita el desarrollo y las pruebas, ya que la API siempre tendrá datos disponibles.

---

**¡Listo! Ahora puedes comenzar a usar y probar la API.**