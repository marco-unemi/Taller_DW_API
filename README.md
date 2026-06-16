# Agenda de Contactos — API REST

API RESTful para administrar una agenda de contactos, desarrollada con Node.js, Express y MongoDB.

## Stack

- **Node.js** + **Express** — Servidor y enrutado
- **MongoDB** + **Mongoose** — Base de datos NoSQL
- **Postman** — Pruebas funcionales de cada endpoint

## Estructura del proyecto

```
agenda-contactos/
├── config/
│   └── database.js               ← Conexión a MongoDB
├── controllers/
│   └── contactoController.js     ← Lógica CRUD
├── models/
│   └── Contacto.js               ← Schema de Mongoose
├── routes/
│   └── contactoRoutes.js         ← Endpoints REST
├── server.js                     ← Punto de entrada
├── .env                          ← URI de MongoDB y puerto
├── package.json
└── AgendaContactos_CRUD.postman_collection.json
```

## Colección en MongoDB: `contactos`

| # | Campo           | Tipo   | Obligatorio | Descripción             |
|---|-----------------|--------|:-----------:|-------------------------|
| 1 | nombre          | String | ✅          | Nombre del contacto     |
| 2 | apellido        | String | ✅          | Apellido del contacto   |
| 3 | telefono        | String | ✅          | Número de teléfono      |
| 4 | email           | String | ✅          | Correo electrónico      |
| 5 | direccion       | String | ✅          | Dirección física        |
| 6 | empresa         | String | ❌          | Empresa u organización  |
| 7 | fechaNacimiento | Date   | ❌          | Fecha de nacimiento     |
|   | _id             | ObjectId | auto     | Identificador único     |
|   | createdAt       | Date   | auto        | Fecha de creación       |
|   | updatedAt       | Date   | auto        | Última modificación     |

## Endpoints de la API

| Método | Endpoint              | Función                        | Código HTTP |
|--------|-----------------------|--------------------------------|-------------|
| POST   | `/api/contactos`      | Crear un contacto              | 201         |
| GET    | `/api/contactos`      | Listar todos los contactos     | 200         |
| GET    | `/api/contactos/:id`  | Obtener un contacto por ID     | 200 / 404   |
| PUT    | `/api/contactos/:id`  | Actualizar un contacto         | 200 / 404   |
| DELETE | `/api/contactos/:id`  | Eliminar un contacto           | 200 / 404   |

## Instalación y ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Editar .env con tu conexión MongoDB
MONGO_URI=mongodb://localhost:27017/agenda_db

# 3. Iniciar el servidor
npm start
```

El servidor corre en `http://localhost:3000`.

## Pruebas con Postman

Importar `AgendaContactos_CRUD.postman_collection.json` en Postman.

La colección incluye 12 peticiones organizadas en orden de ejecución:

| # | Petición                                          | Método | Campos enviados    |
|---|---------------------------------------------------|--------|--------------------|
| 1 | Crear contacto — 5 campos obligatorios            | POST   | 5                  |
| 2 | Crear contacto — 6 campos (+empresa)              | POST   | 6                  |
| 3 | Crear contacto — 7 campos (+empresa+nacimiento)   | POST   | 7                  |
| 4 | Crear segundo contacto completo                   | POST   | 7                  |
| 5 | Consultar todos los contactos                     | GET    | —                  |
| 6 | Consultar un contacto por ID                      | GET    | —                  |
| 7 | Actualizar teléfono y dirección                   | PUT    | 2                  |
| 8 | Actualizar email y empresa                        | PUT    | 2                  |
| 9 | Eliminar contacto                                 | DELETE | —                  |
| 10| Verificar eliminación (GET todos)                 | GET    | —                  |
| 11| Error: ID inexistente (→ 404)                     | GET    | —                  |
| 12| Error: sin campos obligatorios (→ 400)            | POST   | 1 (incompleto)     |

> La petición 1 guarda automáticamente el `_id` en la variable `contacto_id` para usarla en las peticiones 6–9.

## Ejemplo de respuestas

**POST exitoso (201)**
```json
{
  "ok": true,
  "mensaje": "Contacto creado correctamente",
  "data": {
    "_id": "665abc...",
    "nombre": "María",
    "apellido": "González",
    "telefono": "0987654321",
    "email": "maria.gonzalez@email.com",
    "direccion": "Av. 17 de Septiembre, Milagro",
    "createdAt": "2026-06-16T...",
    "updatedAt": "2026-06-16T..."
  }
}
```

**GET todos (200)**
```json
{
  "ok": true,
  "total": 4,
  "data": [ ... ]
}
```

**Error 404**
```json
{
  "ok": false,
  "mensaje": "Contacto no encontrado"
}
```
