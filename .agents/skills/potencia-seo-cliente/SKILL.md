---
name: potencia-seo-cliente
description: "Opera el SEO editorial y técnico dentro del repositorio de un cliente de PotencIA: estado, selección de contenido, redacción, validación, publicación, medición y actualización de registros."
---

# PotencIA SEO · Cliente de código

## Inicio obligatorio

1. Leer `potencia-seo.client.json` y `AGENTS.md`.
2. Ejecutar `npm run seo:status`.
3. Si existen bloqueos, resolverlos o explicar exactamente qué dato falta.
4. Leer estrategia, keywords, calendario, índice y guía de estilo antes de modificar contenido.

## Comandos operativos

### `SEO STATUS`

Ejecutar `npm run seo:status` y resumir bloqueos, fase y siguiente acción.

### `SEO SIGUIENTE`

Ejecutar `npm run seo:next`. Solo seleccionar filas `pendiente` que tengan completos: keyword, intención, cluster, URL objetivo, aporte propio, fuentes y CTA.

### `SEO ARTÍCULO ID <id>`

Localizar la fila por ID, comprobar canibalización y preparar un brief antes de redactar.

### `SEO VALIDAR <ruta>`

Ejecutar `npm run seo:validate -- <ruta>`. Después ejecutar lint, typecheck y build configurados en el proyecto.

### `SEO PUBLICAR <ruta>`

Publicar únicamente cuando:

- La puerta de calidad esté aprobada.
- La revisión cumpla `editorialReview`: en `previa`, `reviewedBy` y `reviewedAt` informados; en `posterior`, se publica y queda en la cola de revisión.
- No existan campos `[PENDIENTE]`.
- La validación y el build terminen correctamente.
- El responsable indicado haya aprobado cuando corresponda.

Actualizar calendario, índice de contenidos, enlaces internos y registro de decisiones.

### `SEO REVISIÓN`

Ejecutar `npm run seo:revision` y listar lo publicado sin revisar y lo que supera el plazo. Marcar una pieza como revisada (`reviewedBy`, `reviewedAt`) solo cuando la persona revisora confirme que la ha revisado.

### `SEO INFORME <AAAA-MM>`

Ejecutar `npm run seo:report -- <AAAA-MM>`. Liderar con conversiones y resultados; separar actividad realizada de impacto observado.

## Puerta de calidad

No publicar contenido genérico creado solo para cubrir una keyword. Cada pieza debe aportar al menos uno de estos elementos verificables:

- Experiencia o proceso real del cliente.
- Datos, casos, imágenes o ejemplos propios.
- Criterio profesional explícito.
- Respuesta concreta mejor estructurada que lo ya publicado.
- Síntesis original de fuentes primarias con utilidad práctica.

Reescribir o descartar cuando haya relleno, repeticiones, afirmaciones sin fuente, falsa experiencia, páginas locales clonadas, intención ambigua o ausencia de ruta hacia conversión.

Para la visibilidad en IA, además: respuesta al principio de cada bloque, fuentes primarias enlazadas dentro del texto, estadísticas y citas atribuidas, y firma de una persona real o de la organización. Lista completa en `docs/seo/puerta-calidad-editorial.md`.
