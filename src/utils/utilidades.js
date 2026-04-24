// ============================================================
// utils/utilidades.js — Funciones auxiliares del Motor Nexus
// ============================================================

// Busca un recurso por módulo y tipo dentro del arreglo.
// Retorna el índice donde se encontró, o -1 si no existe.
export function buscarIndiceRecurso(recursos, modulo, recurso) {
  for (let i = 0; i < recursos.length; i++) {
    if (recursos[i].modulo === modulo && recursos[i].recurso === recurso) {
      return i;
    }
  }
  return -1;
}

// Agrega un elemento al final de un arreglo sin usar push.
export function agregarAlArreglo(arreglo, elemento) {
  arreglo[arreglo.length] = elemento;
}

// Retorna true si el recurso está por debajo de su umbral crítico.
export function estaBajoUmbral(recurso) {
  return recurso.cantidad < recurso.umbralCritico;
}

// Retorna true si el recurso está exactamente en su umbral crítico.
export function estaEnUmbral(recurso) {
  return recurso.cantidad === recurso.umbralCritico;
}
