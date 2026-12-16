# PotencIA SEO — Instrucciones del proyecto

Antes de trabajar en SEO:

1. Lee `potencia-seo.client.json`.
2. Lee `.agents/skills/potencia-seo-cliente/SKILL.md`.
3. Ejecuta `npm run seo:status`.
4. Consulta `docs/seo/estrategia-seo.md`, `keywords.csv`, `calendario-publicaciones.csv` e `indice-contenidos.md`.
5. No supongas que una plantilla está configurada porque exista.
6. No crees contenido sin intención, URL objetivo, aporte propio, fuentes y CTA definidos.
7. No cambies un contenido a `publicado` sin puerta de calidad y validación técnica. La revisión humana va antes o después de publicar según `editorialReview.model`; en `previa`, siempre antes.
8. En temas jurídicos, sanitarios, financieros, sociales sensibles o de actualidad, verifica fuentes primarias. La revisión humana es obligatoria, previa o posterior según el perfil.
9. Después de publicar, actualiza calendario, índice, enlaces internos y registro de decisiones.
10. No inventes métricas, experiencia, casos, precios, certificaciones, garantías ni resultados.
11. Firma solo una persona de `entity.people` con rol `autor`, o la organización. Nunca atribuyas una revisión: `reviewedBy` y `reviewedAt` se rellenan únicamente cuando la persona revisora ha revisado de verdad.
12. Escribe según `docs/seo/puerta-calidad-editorial.md`: respuesta al principio, aportación original, fuentes primarias enlazadas dentro del texto y longitud ajustada a la intención. En publicación automática, lo que falte se avisa y se anota; nunca bloquea la publicación.
13. En schema, las personas usan su `@id` canónico y la revisión se declara en la `WebPage` (`reviewedBy`, `lastReviewed`).
14. Con revisión posterior, lo publicado sin revisar aparece en `npm run seo:revision` hasta que se revise.

## Convivencia con los documentos SEO previos

La plantilla de PotencIA SEO se instaló el 16/12/2026 sin sobrescribir nada.

- Siguen mandando los documentos SEO que el repositorio ya tenía: `docs/seo/auditoria-seo-2026-07-25.md`, `docs/seo/auditoria-seo.md`, `docs/seo/brief-negocio.md`, `docs/seo/checklist-tecnico-seo.md`, `docs/seo/clusters-seo.md`, `docs/seo/contexto-negocio.md`, `docs/seo/enlaces-internos.md`, `docs/seo/guia-estilo-articulos.md`, `docs/seo/keyword-research-ubersuggest-2026-07-25.csv`, `docs/seo/oportunidades-seo.md`, `docs/seo/optimizacion-gsc-2026-07-31.md`, `docs/seo/recomendaciones-priorizadas.md`, `docs/seo/registro-publicaciones.csv` y `CLAUDE.md`. Si un fichero de la plantilla está a medias (`[PENDIENTE]`) o choca con ellos, manda el documento previo; los de la plantilla se completan a partir de él.
- La publicación diaria automática sigue el calendario `docs/seo/calendario-publicaciones.csv` y el flujo propio de este repositorio. Los avisos «SETUP EN CURSO» y los bloqueos de `npm run seo:status` son tareas de setup pendientes: no paran la publicación del calendario.
- Los comandos `seo:*` que ya existían conservan su script propio; la plantilla solo añadió los que faltaban.
