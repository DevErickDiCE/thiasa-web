#!/usr/bin/env node
// Cola de revisión posterior: lo publicado que la persona revisora aún no ha revisado.
// Solo lee; no marca nada como revisado.
import fs from 'node:fs';
import path from 'node:path';
import { rootDir, readJson, parseFrontmatter } from './seo-lib.mjs';

const profile = readJson('potencia-seo.client.json');
const revision = profile.editorialReview ?? {};
const plazo = Number(revision.targetDays ?? 7);
const revisor = (profile.entity?.people ?? []).find((persona) => persona.id === revision.reviewer);
const extension = profile.content?.articleExtension ?? '.md';
const contentRoot = path.resolve(rootDir, profile.content?.contentPath ?? '.');

function listar(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entrada) => {
    const ruta = path.join(dir, entrada.name);
    if (entrada.isDirectory()) return listar(ruta);
    return entrada.name.endsWith(extension) ? [ruta] : [];
  });
}

const hoy = new Date();
const pendientes = [];
for (const ruta of listar(contentRoot)) {
  const { data } = parseFrontmatter(fs.readFileSync(ruta, 'utf8'));
  if (data.draft !== 'false' || data.reviewedAt) continue;
  const fecha = new Date(data.date);
  const dias = Number.isNaN(fecha.getTime()) ? null : Math.floor((hoy - fecha) / 86_400_000);
  pendientes.push({ ruta: path.relative(rootDir, ruta), fecha: data.date ?? '', dias });
}

pendientes.sort((a, b) => (b.dias ?? -1) - (a.dias ?? -1));

console.log(`Modelo de revisión: ${revision.model ?? 'sin declarar'} · revisa: ${revisor?.name ?? 'sin asignar'} · plazo: ${plazo} días`);
if (!pendientes.length) {
  console.log('Sin piezas pendientes de revisión.');
  process.exit(0);
}
for (const pieza of pendientes) {
  const estado = pieza.dias === null ? 'SIN FECHA' : pieza.dias > plazo ? 'VENCIDA' : 'pendiente';
  console.log(`${estado.padEnd(9)} ${String(pieza.dias ?? '?').padStart(4)} d  ${pieza.fecha.padEnd(10)}  ${pieza.ruta}`);
}
console.log(`\n${pendientes.length} piezas publicadas sin revisar; ${pendientes.filter((p) => p.dias !== null && p.dias > plazo).length} fuera de plazo.`);
