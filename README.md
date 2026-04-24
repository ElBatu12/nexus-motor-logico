# 🚀 Motor Lógico — Estación Orbital Nexus

> Sistema de gestión de soporte vital construido con **JavaScript Vanilla** y módulos **ES6**, que simula el núcleo lógico automatizado de una estación orbital. Todo el output se visualiza exclusivamente a través de la **consola del navegador**. Sin DOM, sin frameworks, sin dependencias externas.

---

## 📑 Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Tecnologías Utilizadas](#tecnologías-utilizadas)
- [Arquitectura del Proyecto](#arquitectura-del-proyecto)
- [Estructura de Carpetas](#estructura-de-carpetas)
- [Lógica del Sistema](#lógica-del-sistema)
- [Restricciones Técnicas Cumplidas](#restricciones-técnicas-cumplidas)
- [Instalación y Ejecución](#instalación-y-ejecución)
- [Autor](#autor)

---

## 📋 Descripción General

Este proyecto simula el motor lógico de soporte vital de la **Estación Orbital Nexus**, una estación espacial que orbita Marte en el año 2045. El sistema recibe el estado actual de los recursos críticos (oxígeno, agua, biomasa, energía) en cada módulo de la estación, procesa los eventos de consumo reportados y determina de forma algorítmica si los módulos pueden cubrir su demanda localmente.

Al finalizar el procesamiento, el motor emite un **reporte general de diagnóstico** en consola que incluye el estado final de los recursos, los módulos que han caído por debajo de su umbral crítico y las alertas de transferencia que no pudieron ser cubiertas.

---

## 🧰 Tecnologías Utilizadas

| Tecnología | Versión | Rol en el proyecto |
|---|---|---|
| **JavaScript (Vanilla)** | ES6+ | Lógica principal: procesamiento de eventos y generación del reporte |
| **HTML5** | — | Punto de entrada — únicamente carga el script principal |
| **Módulos ES6** | — | Sistema `import / export` para separar responsabilidades en archivos |
| **Visual Studio Code** | 1.116.0 | Editor de código utilizado durante el desarrollo |
| **Google Chrome** | 147 | Navegador para ejecutar y verificar el output en consola |
| **Live Server** (extensión) | — | Servidor local necesario para habilitar los módulos ES6 en el navegador |
| **Git** | — | Control de versiones local y remoto |

> ⚠️ **Node.js no se utiliza.** El proyecto corre exclusivamente en el navegador web.

---

## 🏛️ Arquitectura del Proyecto

El proyecto sigue una arquitectura **modular por responsabilidad**, inspirada en el patrón MVC adaptado al frontend, donde cada archivo cumple un rol específico y único:

```
┌─────────────────────────────────────────────────────────────┐
│                    PUNTO DE ENTRADA                         │
│                     index.html                              │
│         Carga app.js con type="module" al navegador         │
└────────────────────────┬────────────────────────────────────┘
                         │ import
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                  LÓGICA PRINCIPAL                           │
│                  src/js/app.js                              │
│     Procesa eventos, detecta alertas, imprime reporte       │
└──────────────┬──────────────────────────┬───────────────────┘
               │ import                   │ import
               ▼                          ▼
┌──────────────────────────┐  ┌───────────────────────────────┐
│        MODELO            │  │          UTILIDADES           │
│   src/model/datos.js     │  │   src/utils/utilidades.js     │
│  Arreglos de recursos    │  │  Funciones auxiliares puras   │
│  y eventos de consumo    │  │  reutilizables sin efectos    │
└──────────────────────────┘  └───────────────────────────────┘
```

---

## 📁 Estructura de Carpetas

```
nexus-motor-logico/
│
├── index.html                  # Punto de entrada — solo carga el script
├── README.md
│
└── src/
    ├── model/
    │   └── datos.js            # Datos mock: recursosEstacion y eventosConsumo
    │
    ├── utils/
    │   └── utilidades.js       # Funciones auxiliares reutilizables
    │
    └── js/
        └── app.js              # Motor lógico principal — 3 pasos de procesamiento
```

---

## ⚙️ Lógica del Sistema

El motor lógico ejecuta **3 pasos** de forma secuencial y síncrona:

### Paso 1 — Procesar eventos de consumo
Para cada evento en `eventosConsumo`, el sistema busca el recurso correspondiente en `recursosEstacion`. Si el módulo tiene suficiente cantidad, se descuenta. Si no tiene suficiente, se calcula el déficit y se registra una **Alerta de Transferencia Requerida**.

### Paso 2 — Detectar módulos en peligro
Una vez actualizados todos los recursos, el sistema recorre `recursosEstacion` y detecta los módulos cuya cantidad quedó **por debajo o igual a su umbral crítico**.

### Paso 3 — Reporte de diagnóstico en consola
El sistema imprime en consola:
1. `console.table()` con el estado final de todos los recursos
2. Lista de módulos que quedaron en peligro
3. Lista de alertas de transferencia no cubiertas

---

## ✅ Restricciones Técnicas Cumplidas

| Restricción | Cómo se cumplió |
|---|---|
| **Sin manipulación del DOM** | Todo el output usa `console.log` y `console.table` |
| **Sin métodos nativos de arreglos** | Se usan ciclos `for` manuales con índices (`arreglo[i]`). Sin `push`, `map`, `filter`, `find`, etc. |
| **Sin clases ni constructores** | Solo se usan objetos literales `{ clave: valor }` |
| **Sin Node.js** | El proyecto corre en el navegador usando `index.html` |
| **100% síncrono** | Sin `async`, `await`, `Promise` ni `setTimeout` |
| **Mínimo 2 archivos JS con módulos ES6** | 3 archivos con `import` / `export`: `datos.js`, `utilidades.js`, `app.js` |

---

## 🚀 Instalación y Ejecución

### Prerrequisitos

- Navegador web moderno (**Google Chrome** recomendado)
- [Visual Studio Code](https://code.visualstudio.com/)
- Extensión **Live Server** para VS Code

> No se requiere Node.js, npm ni ninguna dependencia externa.

---

### Paso 1 — Obtener el proyecto

**Opción A — Clonar con Git:**
```bash
git clone https://github.com/tu-usuario/nexus-motor-logico.git
cd nexus-motor-logico
```

**Opción B — Descargar ZIP:**
1. En GitHub, hacer clic en **Code → Download ZIP**
2. Descomprimir en la carpeta de tu preferencia

---

### Paso 2 — Abrir en VS Code

```bash
code nexus-motor-logico
```

O desde VS Code: `File → Open Folder` y seleccionar la carpeta del proyecto.

---

### Paso 3 — Instalar Live Server

> Si ya tienes Live Server instalado, omite este paso.

1. Abrir extensiones: `Ctrl + Shift + X`
2. Buscar **Live Server** (autor: Ritwick Dey)
3. Clic en **Install**

---

### Paso 4 — Ejecutar el proyecto

1. Click derecho sobre `index.html`
2. Seleccionar **"Open with Live Server"**
3. El proyecto abrirá en:

```
http://127.0.0.1:5500
```

---

### Paso 5 — Ver el reporte en consola

1. Presionar **F12** en el navegador
2. Ir a la pestaña **Console**
3. Ver el reporte completo del sistema Nexus

> ⚠️ **Importante:** Siempre usar Live Server. Abrir `index.html` directamente con doble clic bloqueará los módulos ES6 por restricciones de CORS.

---

## 🌿 Flujo de Git

El desarrollo se realizó en una rama separada siguiendo buenas prácticas:

```
main
 └── develop   ← rama de desarrollo principal
```

Convención de commits utilizada:
- `feat:` — nueva funcionalidad
- `fix:` — corrección de errores
- `docs:` — cambios en documentación

---

## 👤 Autor

| Campo | Detalle |
|---|---|
| **Nombre** | Tu Nombre Aquí |
| **Rol** | Estudiante de Programación Web |
| **Proyecto** | Motor Lógico — Estación Orbital Nexus |
| **Año** | 2026 |

---

> 📝 *Proyecto desarrollado con fines académicos como ejercicio práctico de JavaScript con módulos ES6, lógica algorítmica y control de versiones con Git.*
