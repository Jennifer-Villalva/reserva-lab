# ReservaLab – Sistema de Gestión de Espacios Académicos

## 1. Descripción del proyecto

ReservaLab es una aplicación web desarrollada para facilitar la gestión y reserva de espacios académicos. Permite consultar los espacios disponibles, revisar sus características, realizar reservas y administrar las reservas registradas.

El sistema cuenta con una interfaz intuitiva, adaptable y diseñada para facilitar la experiencia del usuario.

## 2. Objetivo general

Desarrollar una aplicación web que permita gestionar reservas de espacios académicos mediante una interfaz dinámica, utilizando Vite, JavaScript y Bootstrap.

## 3. Tecnologías utilizadas

- **HTML5:** estructura principal de la aplicación.
- **CSS3:** estilos y diseño visual.
- **JavaScript:** lógica y funcionalidades del sistema.
- **Bootstrap 5:** componentes y diseño adaptable.
- **Vite:** herramienta de desarrollo y compilación.
- **LocalStorage:** almacenamiento local de las reservas.
- **Git y GitHub:** control de versiones y repositorio del proyecto.

## 4. Funcionalidades del sistema

### 4.1. Catálogo de espacios
Presenta los espacios académicos disponibles, incluyendo:

- Sala de cómputo.
- Auditorio pequeño.
- Sala de reuniones.
- Laboratorio de redes.
- Cabina de grabación.

Cada espacio muestra su capacidad, equipamiento, categoría, tarifa por hora y disponibilidad.

### 4.2. Búsqueda y filtros
Permite buscar espacios por nombre y filtrar el catálogo según la categoría y capacidad.

### 4.3. Registro de reservas
El usuario puede seleccionar un espacio académico, establecer la fecha, indicar la cantidad de horas y elegir el turno.

### 4.4. Cálculo de tarifas
El sistema calcula automáticamente el subtotal, los recargos y el valor total de la reserva.

Se consideran las siguientes condiciones:
- Recargo del 15 % para el turno nocturno.
- Recargo del 10 % por equipamiento adicional.

### 4.5. Administración de reservas
Permite registrar nuevas reservas, visualizar las reservas realizadas y cancelar aquellas que ya no se necesitan.

### 4.6. Almacenamiento de información
Se utiliza LocalStorage para conservar las reservas en el navegador, incluso después de actualizar la página.

## 5. Instalación y ejecución

Para ejecutar el proyecto localmente se necesita tener instalado Node.js.

Clonar o descargar el repositorio y abrir la carpeta del proyecto en Visual Studio Code.

Instalar las dependencias:

```bash
npm install
```

Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

Abrir en el navegador la dirección local proporcionada por Vite, normalmente:

```text
http://localhost:5173/
```

## 6. Compilación del proyecto

Para generar la versión de producción se utiliza:

```bash
npm run build
```

Vite genera los archivos optimizados dentro de la carpeta `dist`.

Para visualizar la versión compilada:

```bash
npm run preview
```

## 7. Diferencias entre Vite y Bootstrap

**Vite:** es una herramienta de desarrollo frontend que permite iniciar el servidor local, gestionar dependencias y compilar los archivos para producción. También proporciona Hot Module Replacement (HMR), que permite reflejar los cambios realizados en el código sin tener que reiniciar todo el servidor.

**Bootstrap:** es un framework CSS que facilita la creación de interfaces mediante componentes y clases prediseñadas, permitiendo desarrollar diseños adaptables a diferentes tamaños de pantalla.

Ambas tecnologías cumplen funciones diferentes y complementarias dentro de ReservaLab.

## 8. Rendimiento y HMR

Vite permite un entorno de desarrollo rápido gracias a su servidor y a la actualización de módulos en caliente (HMR).

Bootstrap facilita la construcción de interfaces sin tener que desarrollar desde cero todos los estilos y componentes.

La combinación de ambas tecnologías permite mejorar el proceso de desarrollo y mantener una interfaz organizada y adaptable.

## 9. Estructura del proyecto

```text
reserva-lab/
│
├── public/
├── src/
│   ├── assets/
│   ├── counter.js
│   ├── main.js
│   └── style.css
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 10. Conclusión

ReservaLab permite gestionar de manera sencilla las reservas de espacios académicos. Mediante JavaScript se implementan las operaciones y cálculos del sistema, mientras que Bootstrap y CSS permiten ofrecer una interfaz visual organizada y adaptable.

El uso de Vite facilita el desarrollo y la compilación de la aplicación, mientras que LocalStorage permite conservar los registros de reservas en el navegador.

**Proyecto académico: ReservaLab – Gestión de espacios académicos.**