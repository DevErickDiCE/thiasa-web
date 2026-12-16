#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { rootDir, readJson, hasPending, parseFrontmatter } from './seo-lib.mjs';

const articleArg = process.argv[2];
if (!articleArg) {
  console.error('Uso: npm run seo:validate -- ruta/al/articulo.md');
  process.exit(1);
}
const articlePath = path.resolve(process.cwd(), articleArg);
if (!fs.existsSync(articlePath)) {
  console.error(`No existe: ${articlePath}`);
  process.exit(1);
}

const profile = readJson('potencia-seo.client.json');
const text = fs.readFileSync(articlePath, 'utf8');
const errors = [];
const warnings = [];

const { data, body } = parseFrontmatter(text);
const required = profile.content?.requiredFrontmatter ?? ['title', 'description', 'slug', 'date', 'author', 'draft'];
for (const field of required) {
  if (!Object.hasOwn(data, field) || data[field] === '') errors.push(`Falta frontmatter: ${field}`);
}

const h1Count = (body.match(/^#\s+/gm) ?? []).length;
if (h1Count !== 1) errors.push(`Debe existir exactamente un H1; encontrados: ${h1Count}`);
if (hasPending(text)) errors.push('El contenido conserva campos [PENDIENTE].');

// Autoría y revisión. Regla de continuidad: nada de esto impide publicar salvo una revisión
// previa declarada expresamente; el resto avisa para corregirlo después.
const personas = profile.entity?.people ?? [];
const autores = personas.filter((persona) => persona.roles?.includes('autor')).map((persona) => persona.name);
if (data.author && autores.length && ![...autores, profile.name].includes(data.author)) {
  warnings.push(`author (${data.author}) no es una persona autora del perfil ni la organización.`);
}

if (Boolean(data.reviewedBy) !== Boolean(data.reviewedAt)) {
  warnings.push('reviewedBy y reviewedAt van juntos: completar o quitar la revisión.');
}
if (data.reviewedBy) {
  const revisor = personas.find((persona) => persona.id === data.reviewedBy);
  if (!revisor) warnings.push(`reviewedBy (${data.reviewedBy}) no es una persona de entity.people: quitarlo.`);
  else if (!revisor.roles?.includes('revisor')) warnings.push(`${revisor.name} no tiene el rol revisor: quitarlo.`);
}

const legado = data.reviewed === 'true';
if (legado && !data.reviewedBy) warnings.push('Campo reviewed heredado: sustituirlo por reviewedBy y reviewedAt.');

const modelo = profile.editorialReview?.model ?? 'sin-definir';
const exigePrevia = modelo === 'previa' || (modelo === 'mixta' && data.reviewRequired === 'true');
const revisado = Boolean(data.reviewedBy && data.reviewedAt) || legado;
if (data.draft === 'false' && !revisado) {
  if (exigePrevia) errors.push(`Revisión ${modelo}: no puede publicarse sin reviewedBy y reviewedAt.`);
  else if (modelo === 'sin-definir') warnings.push('Publicado sin revisar y sin modelo de revisión en editorialReview.');
  else warnings.push('Publicado sin revisar: queda en la cola de revisión posterior (npm run seo:revision).');
}

const internalLinks = body.match(/\[[^\]]+\]\(\/(?!\/)[^)]+\)/g) ?? [];
const minInternalLinks = Number(profile.content?.minInternalLinks ?? 2);
if (internalLinks.length < minInternalLinks) warnings.push(`Enlaces internos: ${internalLinks.length}; mínimo configurado: ${minInternalLinks}.`);

const externalLinks = body.match(/\[[^\]]+\]\(https?:\/\/[^)]+\)/g) ?? [];
if (!externalLinks.length) warnings.push('Sin fuentes enlazadas dentro del texto.');

const contentRoot = path.resolve(rootDir, profile.content?.contentPath ?? '.');
if (!articlePath.startsWith(contentRoot + path.sep) && articlePath !== contentRoot) {
  warnings.push(`El artículo no está dentro de la ruta configurada: ${profile.content?.contentPath}.`);
}

if (errors.length) {
  console.log('VALIDACIÓN FALLIDA');
  for (const error of errors) console.log(`[ERROR] ${error}`);
} else {
  console.log('VALIDACIÓN ESTRUCTURAL SUPERADA');
}
for (const warning of warnings) console.log(`[AVISO] ${warning}`);
process.exit(errors.length ? 1 : 0);
