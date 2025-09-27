# Proyecto Web: DUX

## Descripción

Este proyecto es una **página web estática** desarrollada con **HTML**, **LESS** y **JavaScript**.

Se ha desarrollado siguiendo la metodología **BEM** (Bloque-Elemento-Modificador) para la estructura de clases en CSS y se ha prestado especial atención a la **accesibilidad** para asegurar una experiencia usable para todos los usuarios.

## Estructura de Carpetas

DUX/
│
├─ assets/                 # Recursos estáticos
│   ├─ icons/              # Iconos
│   └─ img/                # Imágenes
│
├─ src/                    # Código fuente
│   ├─ dist/               # Archivos compilados (CSS y JS)
│   │   ├─ css/
│   │   │   ├─ main.css
│   │   │   └─ responsive.css
│   │   └─ js/
│   │       ├─ carousel.js
│   │       ├─ filters.js
│   │       └─ prices-detail.js
│   │
│   ├─ less/               # Archivos LESS 
│   │   ├─ main.less
│   │   └─ responsive.less
│   │
│   └─ index.html          # Archivo principal HTML
│
└─ README.md               # Documentación del proyecto

## Decisiones Técnicas

* Se ha decidido utilizar **HTML puro y JavaScript sin *frameworks***, para mantener el proyecto ligero y fácil de desplegar.
* Se ha usado **LESS con BEM** para modularizar y mantener consistentes los estilos CSS.
* El proyecto ya incluye los archivos compilados en la ruta `src/dist/css`, así que **no es necesario volver a compilar los archivos LESS para visualizar el sitio web**. La compilación de LESS solo es necesaria si se desea editar y generar de nuevos los estilos.
* Se ha cuidado la **accesibilidad**, usando atributos **ARIA** y demás estructuras semánticas de HTML.

## Instalación y Visualización en Local

Al ser una web estática, la visualización es muy sencilla de realizar:

1.  Descomprimir el archivo ZIP del proyecto en una carpeta.
2.  Abrir el archivo **`index.html`** con cualquier navegador (Chrome, Firefox...).

> **Nota:** No se requiere servidor local, ya que es una web estática.

### (Opcional, para Desarrollo) Modificación de Estilos LESS

Si se desea modificar los archivos fuente de estilos (`.less`) y generar un CSS final:

1.  Es necesario tener el compilador de **LESS instalado globalmente** a través de Node.js:
    ```bash
    npm install -g less
    ```
2.  Ejecutar el comando para compilar los estilos en `.less`, reemplazando la ruta según el archivo que se edite:
    ```bash
    lessc ./src/less/main.less ./src/dist/css/main.css
    ```
    Esto actualizará el archivo CSS compilado que se usa para aplicar los estilos al sitio web.
