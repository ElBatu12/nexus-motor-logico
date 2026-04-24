// ============================================================
// js/app.js — Motor Lógico Principal de la Estación Nexus
// ============================================================

import { recursosEstacion, eventosConsumo } from "../model/datos.js";
import { buscarIndiceRecurso, agregarAlArreglo, estaBajoUmbral, estaEnUmbral } from "../utils/utilidades.js";

// Arreglos de resultados (se llenan manualmente, sin push)
const modulosEnPeligro     = [];
const alertasTransferencia = [];

// ============================================================
// PASO 1: Procesar cada evento de consumo
// ============================================================
console.log("═══════════════════════════════════════════════════");
console.log("   🚀 MOTOR LÓGICO — ESTACIÓN ORBITAL NEXUS");
console.log("═══════════════════════════════════════════════════");
console.log("\n📡 Procesando eventos de consumo...\n");

for (let i = 0; i < eventosConsumo.length; i++) {
  const evento = eventosConsumo[i];
  const indice = buscarIndiceRecurso(recursosEstacion, evento.modulo, evento.recurso);

  console.log(`▶ Evento [${i + 1}]: ${evento.modulo} necesita ${evento.cantidadConsumida} de ${evento.recurso}`);

  // Si el recurso no existe en ese módulo
  if (indice === -1) {
    console.log(`   ⚠️  Recurso "${evento.recurso}" no encontrado en módulo "${evento.modulo}".`);
    continue;
  }

  const disponible = recursosEstacion[indice].cantidad;
  const necesita   = evento.cantidadConsumida;

  if (disponible >= necesita) {
    // Hay suficiente: restar el consumo
    recursosEstacion[indice].cantidad = disponible - necesita;
    console.log(`   ✅ Cubierto. Antes: ${disponible} → Ahora: ${recursosEstacion[indice].cantidad}`);

  } else {
    // No hay suficiente: registrar déficit
    const deficit = necesita - disponible;
    recursosEstacion[indice].cantidad = 0;

    console.log(`   ❌ Insuficiente. Disponible: ${disponible} | Déficit: ${deficit}`);

    agregarAlArreglo(alertasTransferencia, {
      modulo:  evento.modulo,
      recurso: evento.recurso,
      deficit: deficit
    });
  }
}

// ============================================================
// PASO 2: Detectar módulos bajo umbral crítico
// ============================================================
for (let i = 0; i < recursosEstacion.length; i++) {
  const r = recursosEstacion[i];
  if (estaBajoUmbral(r) || estaEnUmbral(r)) {
    agregarAlArreglo(modulosEnPeligro, {
      modulo:        r.modulo,
      recurso:       r.recurso,
      cantidadFinal: r.cantidad,
      umbralCritico: r.umbralCritico
    });
  }
}

// ============================================================
// PASO 3: Reporte final en consola
// ============================================================
console.log("\n═══════════════════════════════════════════════════");
console.log("   📋 REPORTE GENERAL DE DIAGNÓSTICO");
console.log("═══════════════════════════════════════════════════");

// 3.1 Estado final de recursos
console.log("\n📦 ESTADO FINAL DE RECURSOS:\n");
console.table(recursosEstacion);

// 3.2 Módulos en peligro
console.log("\n🔴 MÓDULOS BAJO UMBRAL CRÍTICO:\n");
if (modulosEnPeligro.length === 0) {
  console.log("   ✅ Todos los módulos están en parámetros seguros.");
} else {
  for (let i = 0; i < modulosEnPeligro.length; i++) {
    const m = modulosEnPeligro[i];
    console.log(`   ⚠️  ${m.modulo} | ${m.recurso} → Nivel: ${m.cantidadFinal} (Umbral: ${m.umbralCritico})`);
  }
}

// 3.3 Alertas de transferencia
console.log("\n🚨 ALERTAS DE TRANSFERENCIA REQUERIDA:\n");
if (alertasTransferencia.length === 0) {
  console.log("   ✅ No se requirieron transferencias externas.");
} else {
  for (let i = 0; i < alertasTransferencia.length; i++) {
    const a = alertasTransferencia[i];
    console.log(`   🔄 ${a.modulo} | ${a.recurso} | Déficit: ${a.deficit} unidades`);
  }
}

console.log("\n═══════════════════════════════════════════════════");
console.log("   ✔ Diagnóstico completado — Sistema Nexus v1.0");
console.log("═══════════════════════════════════════════════════\n");
