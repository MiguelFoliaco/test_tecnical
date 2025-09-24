# Documentación del Proyecto Test-Tecnical

## Descripción

Este proyecto es una aplicación Angular que permite buscar usuarios de GitHub, visualizar información detallada y mostrar estadísticas en un gráfico de barras. Utiliza Angular, Chart.js y NgRx Signal Store para la gestión reactiva del estado.

---

## Estructura Principal

- **src/app/pages/home/main-search/**  
  Componente para buscar usuarios y manejar la paginación.

- **src/app/pages/home/chart/**  
  Componente para mostrar un gráfico de barras con seguidores de los usuarios buscados.

- **src/app/store/**  
  Implementación del estado global usando NgRx Signal Store y rxMethod.

- **src/env/env.ts**  
  Archivo de configuración de variables de entorno.

---

## Funcionalidades Implementadas

- Búsqueda de usuarios de GitHub por nombre.
- Paginación de resultados.
- Visualización de detalles de cada usuario.
- Gráfico de barras con seguidores de los usuarios buscados.
- Manejo de errores globales.
- Estado global compartido entre componentes usando signals.
- Actualización reactiva de los datos y el gráfico.

---

## Actividades Realizadas
- Crear una aplicación que incluya un campo de entrada texto y un botón, para que se
pueda capturar el usuario y recuperar la información utilizando el API anteriormente
indicado.
- Mostrar los primeros 10 usuarios del resultado de la búsqueda, incluyendo su
nombre de usuario ('user.login') y el id ('user.id') de cada registro.
- Convertir cada Perfil de usuario en un enlace, para que al hacer clic en cada
registro, navegue a una ruta que incluya la propiedad 'user.login' como parámetro.
- Crear un componente independiente en el que se lea el parámetro de la URL, y a
continuación, obtenga los datos de dicho usuario mediante la siguiente API:
https://api.github.com/users/YOUR_NAME

- Incluir la imagen del usuario ('avatar_url') y alguna otra información (de su
elección) en el componente.
- Incluir un validador que verifique que el texto de búsqueda de usuarios sea de un
mínimo de 4 caracteres, y otro que nos permita realizar la búsqueda de la palabra
“doublevpartners”.
- Integrar cualquier librería de gráficos que pueda encontrar y crear un gráfico de
barras simple para mostrar el número de seguidores de los 10 primeros usuarios.
- Incluir un componente para mostrar mensajes de error en toda la aplicación.
- Si estás utilizando Angular, agregar a la declaración del servicio que obtiene los
datos un método que utilice Observables y otro Promises.
- Si estás utilizando Angular, agregar un Guard que no permita consultar el perfil
de usuarios con un 'score' menor a 30.0.
  - La API de github unicamente me retornaba `score` con valor de 1, por lo cual para poder ver la pestaña de usuario agregue el archivo `src/env/env.ts` con una configuración minima para modificar esta regla, debería cambiarlo a 0.
  ```typescript
       export const env = {
         minScore: 30
       }
  ```
- CSS: Utilizar algún framework (a elección) para escribir los archivos CSS, tomando
en cuenta la compatibilidad con distintos navegadores.
- Iconos: Utilizar una librería para el manejo de iconos donde lo considere necesario

---

## Pasos para Levantar el Proyecto

1. **Instalar dependencias**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno**
   - Modifica `src/env/env.ts` según tus necesidades. Segun los requisitos el minimo de score debe ser de 30(Actualmente configurado) pero la API de github arroja unicamente resultados de 1, si desea ver la pagina de usuario debe cambiar el valor de `env.minScore` a `0`.

3. **Ejecutar la aplicación**
   `npm start` o `ng serve`

4. **Abrir en el navegador**
   - Accede a [http://localhost:4200](http://localhost:4200)

---
