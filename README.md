# Frontend - Blog Test App

Aplicación frontend desarrollada como parte de una evaluación técnica de programación web. Este proyecto consume una API REST desarrollada en Node.js para permitir el registro de usuarios, inicio de sesión, consulta de perfil, cambio de contraseña y gestión de comentarios en un feed.

## Tecnologías utilizadas

* React
* Vite
* TypeScript
* React Router DOM
* Axios
* CSS

## Funcionalidades principales

La aplicación permite:

* Registrar nuevos usuarios.
* Iniciar sesión.
* Guardar el token JWT recibido por el backend.
* Consultar la información del usuario autenticado.
* Visualizar el feed de comentarios.
* Crear nuevos comentarios.
* Cambiar contraseña.
* Cerrar sesión.

## Relación con el backend

Este frontend consume los siguientes endpoints del backend:

| Método | Endpoint           | Función                                |
| ------ | ------------------ | -------------------------------------- |
| POST   | `/register`        | Registrar usuario                      |
| POST   | `/login`           | Iniciar sesión                         |
| GET    | `/me`              | Obtener perfil del usuario autenticado |
| POST   | `/change-password` | Cambiar contraseña                     |
| GET    | `/feed`            | Listar comentarios                     |
| POST   | `/feed`            | Crear comentario                       |

La URL base configurada para la API es:

```txt
http://localhost:3000
```

Esta configuración se encuentra en:

```txt
src/api/api.ts
```

## Estructura general del proyecto

```txt
frontend/
├── public/
│
├── src/
│   ├── api/
│   │   └── api.ts
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── ProtectedRoute.tsx
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── Feed.tsx
│   │   ├── Profile.tsx
│   │   └── ChangePassword.tsx
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## Requisitos previos

Antes de ejecutar el proyecto es necesario contar con:

* Node.js instalado.
* npm instalado.
* Backend ejecutándose en `http://localhost:3000`.

Verificar versiones:

```bash
node -v
npm -v
```

## Instalación del proyecto

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO_FRONTEND
cd NOMBRE_DEL_REPOSITORIO_FRONTEND
```

Instalar dependencias:

```bash
npm install
```

## Ejecución en modo desarrollo

Para ejecutar el frontend en modo desarrollo:

```bash
npm run dev
```

La aplicación quedará disponible normalmente en:

```txt
http://localhost:5173
```

## Construcción del proyecto

Para generar la versión de producción:

```bash
npm run build
```

Este comando genera los archivos compilados en la carpeta:

```txt
dist/
```

## Vista previa de la compilación

Después de construir el proyecto, se puede ejecutar una vista previa local con:

```bash
npm run preview
```

## Flujo de uso

1. Ejecutar primero el backend en `http://localhost:3000`.
2. Ejecutar el frontend con `npm run dev`.
3. Abrir `http://localhost:5173`.
4. Registrar un usuario.
5. Iniciar sesión.
6. Acceder al feed.
7. Crear comentarios.
8. Consultar perfil.
9. Cambiar contraseña si se requiere.
10. Cerrar sesión.

## Rutas principales

| Ruta               | Descripción                    |
| ------------------ | ------------------------------ |
| `/login`           | Pantalla de inicio de sesión   |
| `/register`        | Pantalla de registro           |
| `/feed`            | Feed de comentarios            |
| `/me`              | Perfil del usuario autenticado |
| `/change-password` | Cambio de contraseña           |

## Manejo de autenticación

Después de iniciar sesión correctamente, el backend devuelve un token JWT.

El frontend almacena el token en `localStorage` bajo la clave:

```txt
access_token
```

Posteriormente, Axios agrega automáticamente el token en las peticiones protegidas mediante el header:

```txt
Authorization: Bearer TOKEN_JWT
```

La configuración se encuentra en:

```txt
src/api/api.ts
```

## Protección de rutas

El frontend incluye un componente `ProtectedRoute` para evitar que usuarios sin token accedan visualmente a rutas protegidas como:

* `/feed`
* `/me`
* `/change-password`

Esta protección es únicamente a nivel frontend. La seguridad real se mantiene en el backend mediante middlewares que validan el token JWT.

## Seguridad en frontend

Se tomaron las siguientes consideraciones:

* No se almacena la contraseña en `localStorage`.
* No se almacena la nueva contraseña después de usar el formulario.
* El token se elimina al cerrar sesión.
* El token se elimina cuando algunas peticiones protegidas devuelven errores de autorización.
* Los comentarios se renderizan como texto plano.
* No se utiliza `dangerouslySetInnerHTML`.
* El frontend no envía `userId` al crear comentarios; el backend toma el usuario desde el token.
* El cambio de contraseña elimina el token local y redirige al login.
* Las rutas protegidas requieren token para mostrarse.

Nota: Para esta prueba técnica se utilizó `localStorage` para almacenar el JWT y simplificar el flujo de autenticación. 

## Foto de perfil

La foto de perfil se maneja mediante una URL de imagen proporcionada durante el registro.

Si el usuario no proporciona una URL de imagen, el frontend muestra una imagen temporal por defecto.


## Uso de Inteligencia Artificial

Durante el desarrollo del frontend utilicé inteligencia artificial de forma activa como apoyo para acelerar la construcción de la interfaz y la integración con la API.

En este caso, la IA tuvo una participación importante en:

* Proponer la estructura inicial del proyecto frontend.
* Generar una primera versión de los componentes principales.
* Crear ejemplos de pantallas para login, registro, feed, perfil y cambio de contraseña.
* Proponer la configuración de Axios para consumir el backend.
* Apoyar en el manejo de rutas con React Router DOM.
* Sugerir mejoras visuales para el perfil y la barra de navegación.
* Revisar detalles de seguridad en el consumo del token y renderizado de comentarios.
* Ayudar a documentar el proceso de instalación, construcción y ejecución.

Mi metodología de trabajo fue la siguiente:

1. Primero desarrollé y probé el backend para asegurar que los endpoints funcionaran correctamente.
2. Después inicié el proyecto frontend con Vite, React y TypeScript.
3. Utilicé IA para generar una base funcional de componentes y estructura.
4. Integré los componentes dentro del proyecto real.
5. Probé manualmente el flujo completo contra mi backend local.
6. Ajusté errores de nombres de campos, rutas, manejo de token y respuestas de la API.
7. Mejoré la presentación visual de algunas secciones como perfil y navegación.
8. Verifiqué que el frontend no mostrara información sensible ni enviara datos innecesarios al backend.

La IA fue utilizada como herramienta de apoyo para construir más rápido y para resolver bloqueos técnicos. El código integrado fue revisado, probado y ajustado dentro del proyecto antes de considerarlo parte de la entrega.

## Limitaciones

* No se implementó carga real de archivos para foto de perfil.
* No se implementó edición de perfil, ya que el backend no expone un endpoint para actualizar datos del usuario.
* No se implementó refresh token.
* No se implementó manejo global avanzado de estado.
* No se realizó despliegue en producción.
* La protección principal de seguridad depende del backend.

## Scripts disponibles

Los scripts principales del proyecto son:

```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "preview": "vite preview"
}
```

Ejecutar en desarrollo:

```bash
npm run dev
```

Construir aplicación:

```bash
npm run build
```

Vista previa de producción:

```bash
npm run preview
```

## Autor

Leobardo Rivera.
