# Puerta de calidad editorial

Un contenido no se publica por estar terminado. Debe superar todos los bloqueos y aportar valor diferencial.

## Aporte obligatorio

Marcar al menos uno y documentar dónde aparece:

- [ ] Experiencia o proceso real del cliente.
- [ ] Caso, dato, imagen o ejemplo propio.
- [ ] Criterio profesional explicado y atribuido.
- [ ] Respuesta concreta mejor estructurada que las alternativas revisadas.
- [ ] Síntesis original de fuentes primarias con utilidad práctica.

## Revisión SEO y comercial

- [ ] Intención de búsqueda inequívoca.
- [ ] URL objetivo y página comercial asociada.
- [ ] Sin canibalización con contenido existente.
- [ ] Respuesta principal visible al comienzo.
- [ ] Title, description, slug y headings específicos.
- [ ] Enlaces internos útiles y CTA coherente.
- [ ] No hay relleno ni repetición artificial de keywords.

## GEO y E-E-A-T

En publicación automática estos puntos se revisan y se avisan, pero no retienen la pieza: lo que falte se anota para la revisión posterior.

- [ ] Cada bloque que responde empieza con la respuesta en una o dos frases.
- [ ] Subpreguntas relevantes del fan-out cubiertas como H2/H3 o FAQ real.
- [ ] Fuentes primarias enlazadas dentro del texto, junto a la afirmación.
- [ ] Estadísticas y citas textuales atribuidas con fuente y fecha.
- [ ] Longitud ajustada a la intención; sin texto troceado ni sinónimos repetidos «para la IA».
- [ ] Firma una persona de `entity.people` con rol `autor` o la organización.
- [ ] Fechas visibles; `dateModified` solo si hay cambio sustancial.

## Evidencia y riesgo

- [ ] Claims verificados o claramente atribuidos.
- [ ] Fuentes primarias para hechos sensibles o cambiantes.
- [ ] Sin experiencia ficticia, cifras inventadas o garantías implícitas.
- [ ] Revisión humana obligatoria completada cuando corresponde.

## Señales de descarte o reescritura

- Texto intercambiable con cualquier empresa.
- Página local clonada cambiando solo la ciudad.
- Introducción larga que no responde.
- Contenido creado sin necesidad demostrada.
- Fuentes secundarias débiles para afirmaciones importantes.
- Artículo sin aporte propio ni ruta hacia conversión.
- Contenido que compite con una URL comercial existente.

## Aprobación

- Modelo de revisión (`editorialReview.model`):
- Persona revisora (`reviewedBy`, solo tras revisar):
- Fecha de revisión (`reviewedAt`):
- Resultado: `aprobado / reescribir / descartar`
- Motivo:
