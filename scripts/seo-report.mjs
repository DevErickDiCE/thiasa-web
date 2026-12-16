#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { rootDir, parseCsv } from './seo-lib.mjs';

const month = process.argv[2];
if (!/^\d{4}-\d{2}$/.test(month ?? '')) {
  console.error('Uso: npm run seo:report -- AAAA-MM');
  process.exit(1);
}
const metricsPath = path.join(rootDir, 'docs/seo/metricas-mensuales.csv');
const rows = parseCsv(fs.readFileSync(metricsPath, 'utf8'));
const row = rows.find((item) => item.mes === month);
if (!row) {
  console.error(`No existe el mes ${month} en metricas-mensuales.csv`);
  process.exit(2);
}
const value = (field) => row[field]?.trim() || '[PENDIENTE]';
const outputDir = path.join(rootDir, 'docs/seo/informes');
fs.mkdirSync(outputDir, { recursive: true });
const outputPath = path.join(outputDir, `resultados-${month}.md`);
const report = `# Informe SEO mensual — ${month}\n\n## Resultado para el negocio\n\n| Métrica | Valor |\n|---|---:|\n| Formularios | ${value('conversiones_formulario')} |\n| Llamadas | ${value('conversiones_llamada')} |\n| WhatsApp | ${value('conversiones_whatsapp')} |\n| Leads confirmados | ${value('leads_confirmados')} |\n\n## Visibilidad\n\n| Métrica | Valor |\n|---|---:|\n| Impresiones | ${value('impresiones')} |\n| Clics | ${value('clics')} |\n| CTR | ${value('ctr')} |\n| Posición media | ${value('posicion_media')} |\n| Keywords top 10 | ${value('keywords_top10')} |\n| Keywords top 3 | ${value('keywords_top3')} |\n| Páginas indexadas | ${value('paginas_indexadas')} |\n| Usuarios orgánicos | ${value('usuarios_organicos')} |\n\n## Actividad\n\n- Artículos publicados: ${value('articulos_publicados')}\n- Contenidos actualizados: ${value('contenidos_actualizados')}\n- Optimizaciones: ${value('optimizaciones')}\n\n## Lectura y decisiones\n\n[PENDIENTE: explicar qué indican los datos y cómo cambia el calendario]\n\n## Próximo mes\n\n1. [PENDIENTE: acción basada en datos]\n2. [PENDIENTE]\n3. [PENDIENTE]\n\n## Observaciones\n\n${value('observaciones')}\n`;
fs.writeFileSync(outputPath, report, 'utf8');
console.log(outputPath);
