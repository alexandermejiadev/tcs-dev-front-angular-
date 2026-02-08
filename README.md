# 🏦 TcsReto - Frontend Technical Test

Este proyecto fue desarrollado como parte de una prueba técnica, cumpliendo estrictamente con los requisitos de **Clean Code**, **SOLID** y buenas prácticas de desarrollo, sin el uso de librerías de estilos externas.

## 🚀 Características Principales

El proyecto cubre las funcionalidades solicitadas:

* **Listado de Productos:** Visualización de datos consumidos desde una API REST local.
* **Búsqueda en Tiempo Real:** Filtrado de productos mediante un campo de texto por nombre o descripción.
* **Paginación Personalizada:** Control de cantidad de registros a mostrar (5, 10, 20 resultados por página).
* **Formulario Reactivo:**
    * Validaciones síncronas (Campos requeridos, longitud mínima/máxima).
    * **Validación Asíncrona:** Verificación de ID único contra el servidor para evitar duplicados.
    * **Lógica de Negocio:** La fecha de revisión se calcula y asigna automáticamente para ser exactamente un año posterior a la fecha de liberación seleccionada.
* **Edición de Productos:** Reutilización del formulario con carga de datos existentes, manteniendo la integridad del ID (campo deshabilitado).
* **Eliminación:** Implementación de un **Menú Contextual** (Dropdown) y un **Modal de Confirmación** personalizado maquetado desde cero.

## 🛠️ Stack Tecnológico

* **Framework:** Angular 14+.
* **Lenguaje:** TypeScript 4.8+.
* **Estilos:** SCSS (Sass) - **Sin Frameworks** (Bootstrap, Tailwind, Material) para demostrar dominio de CSS Grid y Flexbox.
* **Testing:** Jasmine & Karma. Coverage **> 70%**.
* **HTTP:** `HttpClient` conectado al backend local.

## 📋 Prerrequisitos

Asegúrate de tener instalado:
* Node.js.
* Angular CLI.
* **Backend:** El servidor local (`repo-interview-main`) debe estar corriendo en el puerto `3002`.

## ⚙️ Instalación y Ejecución

1.  **Clonar el repositorio:**
    ```bash
    git clone https://github.com/alexandermejiadev/tcs-dev-front-angular-
    cd tcs-dev-front-angular-
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm start
    ```
    Navega a `http://localhost:4200/`.

## ✅ Testing y Cobertura

El proyecto cuenta con pruebas unitarias robustas que cubren servicios, componentes y lógica de negocio.

Para ejecutar los tests y generar el reporte de cobertura:

```bash
ng test --no-watch --code-coverage