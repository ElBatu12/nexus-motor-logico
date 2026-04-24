# 📖 Explicación Completa — Motor Lógico Estación Nexus

> Documento de apoyo para sustentación del ejercicio práctico de JavaScript con módulos ES6.

---

## 📑 Tabla de Contenidos

- [Estructura del Proyecto](#estructura-del-proyecto)
- [Archivo index.html](#archivo-indexhtml)
- [Archivo datos.js](#archivo-datosjs)
- [Archivo utilidades.js](#archivo-utilidadesjs)
- [Archivo app.js](#archivo-appjs)
- [Cómo se Conectan los Archivos](#cómo-se-conectan-los-archivos)
- [Restricciones y Cómo las Cumplimos](#restricciones-y-cómo-las-cumplimos)
- [Preguntas Frecuentes de Sustentación](#preguntas-frecuentes-de-sustentación)

---

## 📁 Estructura del Proyecto

```
nexus-motor-logico/
│
├── index.html                  # Punto de entrada
├── README.md                   # Documentación del proyecto
│
└── src/
    ├── model/
    │   └── datos.js            # Los datos mock
    ├── utils/
    │   └── utilidades.js       # Funciones auxiliares
    └── js/
        └── app.js              # Lógica principal
```

---

## 📄 Archivo `index.html`

```html
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>Estación Orbital Nexus — Motor Lógico</title>
</head>
<body>
  <script src="./src/js/app.js" type="module"></script>
</body>
</html>
```

### ¿Qué hace?
- Es el **único archivo HTML** del proyecto
- Su único trabajo es **cargar el script** `app.js` en el navegador
- No tiene ningún elemento visible (`<h1>`, `<div>`, etc.) porque el DOM está prohibido

### ¿Por qué `type="module"`?
Sin ese atributo, el navegador no entiende las instrucciones `import` y `export` de ES6. Es obligatorio para que los módulos funcionen en el navegador.

### ¿Por qué usar Live Server y no doble clic?
Los módulos ES6 requieren un servidor HTTP para funcionar. Si abres el archivo con doble clic, el navegador usa el protocolo `file:///` que bloquea los imports por seguridad (restricción CORS).

---

## 📄 Archivo `src/model/datos.js`

```js
export const recursosEstacion = [
  { modulo: "Habitacional",  recurso: "Oxigeno", cantidad: 1500, umbralCritico: 500  },
  { modulo: "Habitacional",  recurso: "Agua",    cantidad: 800,  umbralCritico: 200  },
  { modulo: "Laboratorio",   recurso: "Oxigeno", cantidad: 600,  umbralCritico: 300  },
  { modulo: "Laboratorio",   recurso: "Energia", cantidad: 1200, umbralCritico: 800  },
  { modulo: "Bahia Medica",  recurso: "Agua",    cantidad: 250,  umbralCritico: 300  },
  { modulo: "Bahia Medica",  recurso: "Oxigeno", cantidad: 400,  umbralCritico: 400  },
  { modulo: "Sala Maquinas", recurso: "Energia", cantidad: 5000, umbralCritico: 1000 }
];

export const eventosConsumo = [
  { modulo: "Laboratorio",  recurso: "Energia", cantidadConsumida: 500 },
  { modulo: "Bahia Medica", recurso: "Oxigeno", cantidadConsumida: 150 },
  { modulo: "Habitacional", recurso: "Agua",    cantidadConsumida: 100 },
  { modulo: "Laboratorio",  recurso: "Oxigeno", cantidadConsumida: 350 },
  { modulo: "Bahia Medica", recurso: "Agua",    cantidadConsumida: 100 }
];
```

### ¿Qué hace?
- Guarda los **dos arreglos de datos** que dio el profesor en el enunciado
- `recursosEstacion` → el estado actual de cada módulo. Cada objeto tiene:
  - `modulo` → nombre del sector de la estación
  - `recurso` → tipo de recurso (Oxigeno, Agua, Energia, Biomasa)
  - `cantidad` → cuánto tiene disponible actualmente
  - `umbralCritico` → el mínimo aceptable antes de emergencia
- `eventosConsumo` → lo que cada módulo va a consumir en esta hora

### ¿Por qué tiene `export`?
Para que `app.js` pueda importar estos datos con `import`. Sin `export`, los datos quedan encerrados en este archivo y nadie más los puede usar.

### ¿Por qué está en una carpeta separada?
Buena práctica: si los datos cambian, solo tocas este archivo sin afectar la lógica. Separa la **responsabilidad de los datos** de la **responsabilidad de procesarlos**.

---

## 📄 Archivo `src/utils/utilidades.js`

Este archivo tiene **4 funciones auxiliares** que `app.js` necesita para trabajar.

---

### Función 1: `buscarIndiceRecurso()`

```js
export function buscarIndiceRecurso(recursos, modulo, recurso) {
  for (let i = 0; i < recursos.length; i++) {
    if (recursos[i].modulo === modulo && recursos[i].recurso === recurso) {
      return i;
    }
  }
  return -1;
}
```

**¿Qué hace?**
Recorre el arreglo `recursosEstacion` con un `for` manual y busca la posición (índice) donde está un módulo+recurso específico.

**¿Por qué retorna el índice y no el objeto?**
Porque necesitamos **modificar** el dato original. Si retornáramos el objeto, al modificarlo no afectaríamos el arreglo original. Con el índice podemos hacer `recursos[indice].cantidad = nuevaValor` y sí se modifica el original.

**¿Qué significa retornar `-1`?**
Es una convención en programación: si no se encontró nada, se retorna `-1` porque ningún índice válido es negativo.

---

### Función 2: `agregarAlArreglo()`

```js
export function agregarAlArreglo(arreglo, elemento) {
  arreglo[arreglo.length] = elemento;
}
```

**¿Qué hace?**
Agrega un elemento al final de un arreglo **sin usar `push()`**.

**¿Por qué funciona `arreglo[arreglo.length]`?**
Si un arreglo tiene 3 elementos, sus índices son `0`, `1` y `2`. Su `length` es `3`. El índice `3` no existe todavía, entonces al asignarle un valor ahí, JavaScript lo crea automáticamente al final. Es exactamente lo que hace `push()` por dentro.

**¿Por qué no usar `push()`?**
Porque el enunciado lo prohíbe explícitamente. Solo se permiten arreglos básicos con acceso por índices.

---

### Función 3: `estaBajoUmbral()`

```js
export function estaBajoUmbral(recurso) {
  return recurso.cantidad < recurso.umbralCritico;
}
```

**¿Qué hace?**
Retorna `true` si la cantidad actual del recurso es **menor** al umbral crítico. Es decir, si está en zona de peligro.

---

### Función 4: `estaEnUmbral()`

```js
export function estaEnUmbral(recurso) {
  return recurso.cantidad === recurso.umbralCritico;
}
```

**¿Qué hace?**
Retorna `true` si la cantidad llegó **exactamente** al umbral crítico. También es peligroso porque cualquier consumo adicional lo llevaría a emergencia.

---

## 📄 Archivo `src/js/app.js`

Es el **cerebro del sistema**. Importa todo y ejecuta la lógica en 3 pasos.

### Importaciones

```js
import { recursosEstacion, eventosConsumo } from "../model/datos.js";
import { buscarIndiceRecurso, agregarAlArreglo, estaBajoUmbral, estaEnUmbral } from "../utils/utilidades.js";
```

**¿Qué significa `../`?**
`app.js` está dentro de `src/js/`. Para llegar a `src/model/` necesita:
- `../` → subir una carpeta (de `js/` a `src/`)
- `model/datos.js` → entrar a `model` y abrir `datos.js`

---

### Arreglos de resultados

```js
const modulosEnPeligro     = [];
const alertasTransferencia = [];
```

Empiezan vacíos. Se llenan manualmente durante el procesamiento usando `agregarAlArreglo()`.

---

### PASO 1 — Procesar eventos de consumo

```
Para cada evento en eventosConsumo:
  1. Buscar en recursosEstacion ese módulo + recurso → obtener índice
  2. Si índice === -1 → el recurso no existe, saltar al siguiente (continue)
  3. Comparar disponible con lo que necesita:
     - Si disponible >= necesita → restar normalmente ✅
     - Si disponible < necesita  → calcular déficit, dejar en 0, guardar alerta ❌
```

**Ejemplo real con el evento 3:**
- Módulo: `Habitacional` | Recurso: `Agua` | Necesita: `100`
- `recursosEstacion` dice que Habitacional tiene `800` de Agua
- ¿800 >= 100? ✅ Sí → `800 - 100 = 700` → se actualiza a `700`
- `700 > umbralCritico (200)` → está seguro

**Ejemplo real con el evento 4:**
- Módulo: `Laboratorio` | Recurso: `Oxigeno` | Necesita: `350`
- Laboratorio tiene `600` de Oxígeno
- ¿600 >= 350? ✅ Sí → `600 - 350 = 250` → se actualiza a `250`
- Pero `250 < umbralCritico (300)` → quedará en peligro en el paso 2

**Ejemplo real con el evento 5:**
- Módulo: `Bahia Medica` | Recurso: `Agua` | Necesita: `100`
- Bahia Medica tiene solo `250` de Agua y su `umbralCritico` es `300`
- Ya estaba en peligro antes del consumo
- ¿250 >= 100? ✅ Sí hay para cubrir → `250 - 100 = 150` → se actualiza a `150`
- `150 < 300` → quedará en peligro

---

### PASO 2 — Detectar módulos en peligro

```
Para cada recurso en recursosEstacion (ya actualizado):
  Si cantidad < umbralCritico  → guardar en modulosEnPeligro[]
  Si cantidad === umbralCritico → también guardar
```

---

### PASO 3 — Reporte en consola

```js
console.table(recursosEstacion);   // Tabla con estado final
// + for manual para modulosEnPeligro
// + for manual para alertasTransferencia
```

**¿Qué es `console.table()`?**
Es una función del navegador que imprime un arreglo de objetos como una tabla ordenada en la consola. Mucho más fácil de leer que `console.log()`.

---

## 🔗 Cómo se Conectan los Archivos

```
index.html
    │
    └── carga → app.js  (type="module")
                  │
                  ├── import → datos.js
                  │              └── exporta: recursosEstacion, eventosConsumo
                  │
                  └── import → utilidades.js
                                 └── exporta: buscarIndiceRecurso, agregarAlArreglo,
                                              estaBajoUmbral, estaEnUmbral
```

---

## ✅ Restricciones y Cómo las Cumplimos

### ❌ Prohibido: Métodos nativos de arreglos
**Lo que NO se puede usar:** `push`, `pop`, `map`, `filter`, `reduce`, `forEach`, `find`, `splice`, `includes`

**Lo que hicimos en cambio:**
```js
// En lugar de push():
arreglo[arreglo.length] = elemento;

// En lugar de find() o filter():
for (let i = 0; i < arreglo.length; i++) {
  if (arreglo[i].modulo === modulo) { return i; }
}

// En lugar de forEach():
for (let i = 0; i < arreglo.length; i++) {
  console.log(arreglo[i]);
}
```

---

### ❌ Prohibido: Manipulación del DOM
**Lo que NO se puede usar:** `document.getElementById()`, `innerHTML`, `querySelector()`, etc.

**Lo que hicimos en cambio:**
```js
console.log("mensaje");
console.table(arreglo);
```

---

### ❌ Prohibido: Clases y constructores
**Lo que NO se puede usar:** `class Recurso {}`, `new Object()`, `function Constructor()`

**Lo que hicimos en cambio:**
```js
// Solo objetos literales:
const alerta = {
  modulo:  evento.modulo,
  recurso: evento.recurso,
  deficit: deficit
};
```

---

### ❌ Prohibido: Asincronía
**Lo que NO se puede usar:** `async`, `await`, `Promise`, `fetch`, `setTimeout`

**Lo que hicimos:** Todo el código se ejecuta línea por línea, de arriba hacia abajo, sin ninguna espera.

---

### ✅ Obligatorio: Módulos ES6
**Lo que hicimos:** 3 archivos JS conectados con `import` y `export`

```js
// datos.js — exporta los datos
export const recursosEstacion = [...];

// utilidades.js — exporta las funciones
export function buscarIndiceRecurso() {...}

// app.js — importa todo
import { recursosEstacion } from "../model/datos.js";
import { buscarIndiceRecurso } from "../utils/utilidades.js";
```

---

## ❓ Preguntas Frecuentes de Sustentación

**¿Por qué usas `type="module"` en el HTML?**
> Para que el navegador habilite el sistema de módulos ES6 y pueda interpretar las instrucciones `import` y `export` en los archivos JavaScript.

**¿Por qué el `../` en los imports de `app.js`?**
> Porque `app.js` está en `src/js/` y necesita subir una carpeta con `../` para llegar a `src/`, y desde ahí entrar a `model/` o `utils/`.

**¿Por qué separar en 3 archivos si todo podría ir en uno?**
> Por el principio de separación de responsabilidades: `datos.js` solo se preocupa por los datos, `utilidades.js` solo por las funciones de apoyo, y `app.js` solo por la lógica principal. Si algo falla o cambia, sé exactamente en qué archivo buscar.

**¿Por qué `buscarIndiceRecurso()` retorna el índice y no el objeto directamente?**
> Porque necesitamos modificar el valor original en el arreglo. Con el índice podemos hacer `recursosEstacion[indice].cantidad = nuevoValor` y el cambio queda guardado en el arreglo original.

**¿Por qué usas Live Server y no abres el HTML con doble clic?**
> Los módulos ES6 requieren un servidor HTTP. Abrir con doble clic usa el protocolo `file:///` que bloquea los imports por restricciones de seguridad CORS del navegador.

**¿Cómo reemplazaste `push()` sin usarlo?**
> Con `arreglo[arreglo.length] = elemento`. El `length` siempre apunta al índice siguiente al último elemento, así que asignar ahí es idéntico a lo que hace `push()` internamente.

---

> 📝 *Documento de apoyo académico — Ejercicio Práctico JavaScript ES6 — Abril 2026*
