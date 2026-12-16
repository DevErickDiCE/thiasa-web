#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { rootDir, parseCsv, writeCsv, hasPending } from './seo-lib.mjs';

const calendarPath = path.join(rootDir, 'docs/seo/calendario-publicaciones.csv');
const claim = process.argv.includes('--claim');
if (!fs.existsSync(calendarPath)) {
  console.error('Falta docs/seo/calendario-publicaciones.csv');
  process.exit(1);
}

// El calendario de la plantilla llama `pagina_pilar` a la página objetivo; se acepta también `pagina_objetivo`.
const rows = parseCsv(fs.readFileSync(calendarPath, 'utf8')).map((row) =>
  row.pagina_objetivo === undefined && row.pagina_pilar !== undefined
    ? { ...row, pagina_objetivo: row.pagina_pilar }
    : row,
);
const required = ['id', 'status', 'titulo', 'keyword_principal', 'intencion', 'cluster', 'pagina_objetivo', 'aporte_propio', 'fuentes', 'cta'];
const missingColumns = required.filter((column) => !Object.hasOwn(rows[0] ?? {}, column));
if (missingColumns.length) {
  console.error(`Faltan columnas: ${missingColumns.join(', ')}`);
  process.exit(1);
}

const eligible = rows
  .filter((row) => row.status === 'pendiente')
  .filter((row) => required.slice(2).every((field) => row[field]?.trim() && !hasPending(row[field])))
  .sort((a, b) => `${a.fecha || '9999-12-31'}-${a.id}`.localeCompare(`${b.fecha || '9999-12-31'}-${b.id}`));

if (!eligible.length) {
  console.error('No hay contenidos elegibles. Completa intención, cluster, URL objetivo, aporte propio, fuentes y CTA.');
  process.exit(2);
}

const task = eligible[0];
console.log('SIGUIENTE CONTENIDO ELEGIBLE');
for (const field of Object.keys(task)) {
  if (task[field]) console.log(`${field}: ${task[field]}`);
}

if (claim) {
  // Se escribe sin el alias para no añadir una columna al calendario.
  const updated = rows.map(({ pagina_objetivo, ...row }) =>
    row.pagina_pilar === undefined ? { ...row, pagina_objetivo } : row,
  ).map((row) => row.id === task.id ? { ...row, status: 'seleccionado' } : row);
  writeCsv(calendarPath, updated);
  console.log('\nEstado actualizado a seleccionado.');
}
