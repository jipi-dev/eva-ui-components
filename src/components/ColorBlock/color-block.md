# Color Block Component

## Descripción

El Color Block es un componente visual de énfasis que introduce un fondo de color contrastante para destacar contenido relevante dentro de una pantalla. Funciona como un marcador de zona, ayudando a ordenar, jerarquizar y señalar información clave.
Se comporta como una "superficie secundaria" que convive con cards, textos e imágenes del módulo donde se inserta. El componente define un título, una descripción y un carousel horizontal de items; los items son definidos por el equipo consumidor y no tienen límite de cantidad.

**Tipo:** Molécula
**Categoría:** Color block
**Tags:** color block, carousel, surface, énfasis, highlight

## Cuándo Usar

- Para destacar secciones de contenido con alta prioridad visual (promociones, ofertas, recomendaciones).
- Cuando se necesita separar visualmente un bloque de cards dentro de una pantalla con fondo neutro.
- Para crear zonas de énfasis sin recurrir a imágenes de fondo.
- En contextos donde el scroll horizontal es natural y esperado (listados de cards, resultados relacionados).

## Mejores Prácticas

- Usar una sola variante de accent por pantalla para mantener jerarquía visual.
- Los `children` deben ser elementos de tamaño consistente (por ejemplo, cards de igual ancho) para que el carousel funcione correctamente.
- Evitar anidar Color Blocks.
- Preferir la variante `-contained` cuando el componente ocupa toda la pantalla o sección.
- Usar `-no-radius` solo cuando el componente está adosado a los bordes de la pantalla (sin márgenes laterales).

## Dependencias

- Clase base `eva-3-color-block`; modificadores: `-accent-1`, `-accent-2`, `-accent-3`, `-accent-4`, `-contained`, `-no-radius`.
- Sin dependencias de otros componentes EVA; los items del carousel son contenido custom.

## Estructura HTML

### Estructura Base

```html
<div class="eva-3-color-block -accent-1">
  <div class="color-block-header">
    <div class="color-block-title">Título del bloque</div>
    <div class="color-block-description">Descripción breve.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item"><!-- item 1 --></div>
    <div class="color-block-carousel-item"><!-- item 2 --></div>
  </div>
</div>
```

## Variantes

### Accent 1 (default) (`-accent-1`)
Fondo usando la variable `--accent-primary-500`.

**CSS Classes:**
- Base: `.eva-3-color-block`
- Modificador: `.-accent-1`

**HTML:**
```html
<div class="eva-3-color-block -accent-1">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item"><!-- card u otro contenido --></div>
  </div>
</div>
```

### Accent 2 (`-accent-2`)
Fondo usando la variable `--accent-secondary-500`.

**CSS Classes:**
- Base: `.eva-3-color-block`
- Modificador: `.-accent-2`

**HTML:**
```html
<div class="eva-3-color-block -accent-2">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item"><!-- contenido --></div>
  </div>
</div>
```

### Accent 3 (`-accent-3`)
Fondo usando la variable `--brand-tertiary-4`.

**CSS Classes:**
- Base: `.eva-3-color-block`
- Modificador: `.-accent-3`

**HTML:**
```html
<div class="eva-3-color-block -accent-3">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item"><!-- contenido --></div>
  </div>
</div>
```

### Accent 4 (`-accent-4`)
Fondo usando la variable `--brand-primary-4`.

**CSS Classes:**
- Base: `.eva-3-color-block`
- Modificador: `.-accent-4`

**HTML:**
```html
<div class="eva-3-color-block -accent-4">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item"><!-- contenido --></div>
  </div>
</div>
```

### Contained (`-contained`)
El fondo (pseudo-elemento `:before`) ocupa el 100% de la altura del componente en lugar del 70% por defecto.

**CSS Classes:**
- Base: `.eva-3-color-block`
- Modificador: `.-contained`

**HTML:**
```html
<div class="eva-3-color-block -accent-1 -contained">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item"><!-- contenido --></div>
  </div>
</div>
```

### Sin radio de borde (`-no-radius`)
Elimina el `border-radius` del fondo. Usar cuando el componente está adosado a los bordes de pantalla.

**CSS Classes:**
- Base: `.eva-3-color-block`
- Modificador: `.-no-radius`

**HTML:**
```html
<div class="eva-3-color-block -accent-1 -contained -no-radius">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item"><!-- contenido --></div>
  </div>
</div>
```

## CSS Classes

### Clase Principal
- **Base**: `.eva-3-color-block`

### Clases de Variante
- `.-accent-1` — Fondo `var(--accent-primary-500)` (default)
- `.-accent-2` — Fondo `var(--accent-secondary-500)`
- `.-accent-3` — Fondo `var(--brand-tertiary-4)`
- `.-accent-4` — Fondo `var(--brand-primary-4)`

### Clases de Modificador de Layout
- `.-contained` — El fondo ocupa el 100% de la altura (por defecto cubre el 70%)
- `.-no-radius` — Elimina el `border-radius` del fondo

### Clases de Elementos Internos
- `.color-block-header` — Contenedor del título y descripción, con padding y color blanco
- `.color-block-title` — Título del bloque (estilo `h3`)
- `.color-block-description` — Descripción del bloque (estilo `body-2`)
- `.color-block-carousel` — Contenedor de scroll horizontal con `scroll-snap`
- `.color-block-carousel-item` — Wrapper de cada item del carousel (ocupa el ancho disponible menos padding)

## Ejemplos Completos

### Color Block con múltiples items (accent-1)

```html
<div class="eva-3-color-block -accent-1">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item">
      <div class="eva-3-card">
        <p>Hotel Etoile Maillot</p>
        <p>Tokyo, Japón</p>
      </div>
    </div>
    <div class="color-block-carousel-item">
      <div class="eva-3-card">
        <p>Hotel Palace</p>
        <p>Madrid, España</p>
      </div>
    </div>
  </div>
</div>
```

### Color Block contained sin radio (pantalla completa)

```html
<div class="eva-3-color-block -accent-2 -contained -no-radius">
  <div class="color-block-header">
    <div class="color-block-title">Mejores precios</div>
    <div class="color-block-description">Solo por hoy.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item">
      <!-- contenido -->
    </div>
  </div>
</div>
```

## Best Practices

### Usage Guidelines

- Siempre combinar `-accent-{n}` con uno de los cuatro valores disponibles (`accent-1` a `accent-4`); el componente no tiene apariencia visual válida sin la clase de variante.
- Añadir `-contained` cuando el Color Block ocupa toda la sección y se necesita que el fondo alcance hasta el último item del carousel.
- Los items del carousel heredan el ancho del contenedor menos el padding (`$color-block-padding`); evitar items con anchos fijos en píxeles.
- El header (título y descripción) es opcional a nivel visual, pero siempre incluirlo por accesibilidad semántica.

## Accesibilidad

- **Rol semántico**: Usar `<section>` o `<div>` con `aria-label` descriptivo cuando el Color Block representa una sección de contenido identificable.
- **Scroll horizontal**: El carousel usa `scroll-snap`; asegurarse de que el contenido sea navegable por teclado si los items son interactivos.
- **Contraste**: El título y la descripción se renderizan en `var(--color-white)` sobre fondos de accent; verificar contraste mínimo 4.5:1 con las variables de color del brand.

Para más información sobre su correcta implementación, dirigirse a [Accesibilidad](https://eva.despegar.design/eva/docs/ui/accessibility/)
