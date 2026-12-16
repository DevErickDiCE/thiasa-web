#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { rootDir, readJson, hasPending, parseCsv } from './seo-lib.mjs';

const requiredFiles = [
  'potencia-seo.client.json',
  'docs/seo/00-estado-sistema.md',
  'docs/seo/intake-cliente.md',
  'docs/seo/linea-base-mes-0.md',
  'docs/seo/estrategia-seo.md',
  'docs/seo/keywords.csv',
  'docs/seo/calendario-publicaciones.csv',
  'docs/seo/puerta-calidad-editorial.md',
  'docs/seo/flujo-publicacion.md',
  'docs/seo/resultados-mensuales.md'
];

let blocked = 0;
console.log('PotencIA SEO · Estado del cliente\n');

let profile;
try {
  profile = readJson('potencia-seo.client.json');
  console.log(`Cliente: ${profile.name}`);
  console.log(`Dominio: ${profile.domain}`);
  console.log(`Contenido: ${profile.content?.contentPath ?? 'sin configurar'}\n`);
} catch (error) {
  console.error(`[BLOQUEO] Perfil inválido: ${error.message}`);
  process.exit(1);
}

for (const relativePath of requiredFiles) {
  const fullPath = path.join(rootDir, relativePath);
  if (!fs.existsSync(fullPath)) {
    console.log(`[FALTA] ${relativePath}`);
    blocked += 1;
    continue;
  }
  const text = fs.readFileSync(fullPath, 'utf8');
  if (hasPending(text)) {
    console.log(`[INCOMPLETO] ${relativePath}`);
    blocked += 1;
  } else {
    console.log(`[OK] ${relativePath}`);
  }
}

const conversionsPath = path.join(rootDir, 'docs/seo/conversiones.csv');
if (fs.existsSync(conversionsPath)) {
  const conversions = parseCsv(fs.readFileSync(conversionsPath, 'utf8'));
  const untested = conversions.filter((item) => item.activa !== 'sí' || item.probada !== 'sí');
  if (untested.length) {
    console.log(`[BLOQUEO] ${untested.length} conversiones no están activas y probadas.`);
    blocked += 1;
  }
}

console.log(`\nResultado: ${blocked ? `SETUP EN CURSO · ${blocked} bloqueo(s)` : 'OPERATIVO'}`);
process.exit(blocked ? 2 : 0);
