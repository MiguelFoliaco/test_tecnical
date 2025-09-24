# Resolucion Prueba Técnica (Angular/Go)

Este repositorio contiene dos proyectos principales desarrollados para presentar una prueba técnica:

- **Backend:** API REST en Go para la gestión de tickets de soporte.
- **Frontend:** Aplicación Angular para la visualización y busquedas de usuarios de Github.

## Descripción General

El sistema permite crear, consultar, actualizar y eliminar tickets de soporte. El backend expone una API con operaciones CRUD y paginación.
En cuanto al fronted es una pequeña aplicacion donde podra buscar, listar y vizualiar perfiles de Github.

### Backend (`/backend`)

- **Tecnologías:** Go, Gin, GORM, PostgreSQL, Docker.
- **Características:**
  - CRUD de tickets.
  - Paginación.
  - Migración automática y carga inicial de datos de ejemplo.
  - Archivo `resquest.http` para probar los endpoints.

### Frontend (`/frontend`)

- **Tecnologías:** Angular.
- **Características:**
  - Interfaz para visualizar y buscar usuario de Github.
  - Consumo de la API REST del backend.

---

## Cómo levantar cada proyecto

### 1. Backend

1. **Requisitos:**  
   - Docker y Docker Compose  
   - Go 1.20 o superior (solo si ejecutas fuera de Docker)

2. **Levantar la base de datos y el backend con Docker Compose:**
   ```sh
   cd backend
   docker-compose up -d
   ```

   Esto iniciará la base de datos PostgreSQL y el backend en Go.  
   La API estará disponible en [http://localhost:8080](http://localhost:8080).

3. **Probar los endpoints:**  
   Puedes usar el archivo [`backend/resquest.http`](backend/resquest.http) o herramientas como Postman.

### 2. Frontend

1. **Requisitos:**  
   - Node.js y npm

2. **Instalar dependencias:**
   ```sh
   cd frontend
   npm install
   ```

3. **Levantar la aplicación Angular:**
   ```sh
   npm start
   ```
   La aplicación estará disponible en [http://localhost:4200](http://localhost:4200).

---

## Notas

- El backend carga automáticamente datos de ejemplo al iniciar, facilitando las pruebas.
- Puedes personalizar la conexión a la base de datos mediante variables de entorno en el archivo [`backend/docker-compose.yml`](backend/docker-compose.yml).

---