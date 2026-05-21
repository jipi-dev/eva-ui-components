# Color Block (React)

## Descripción

Componente React de énfasis visual que introduce una superficie secundaria con fondo de color contrastante. Define un header con título y descripción, y un carousel horizontal de items custom. Los items son provistos como `children` y envueltos automáticamente en `.color-block-carousel-item`.

**Tipo:** Molécula
**Categoría:** Color block
**Tags:** react, color block, carousel, surface, énfasis, highlight

## Cuándo Usar

- Para destacar secciones de contenido con alta prioridad visual (promociones, ofertas, recomendaciones).
- Cuando se necesita separar visualmente un bloque de cards dentro de una pantalla con fondo neutro.
- En contextos donde el scroll horizontal es natural y esperado.

## Mejores Prácticas

- Usar una sola variante de accent por pantalla para mantener jerarquía visual.
- Los `children` deben ser elementos de tamaño consistente para que el carousel funcione correctamente.
- Evitar anidar Color Blocks.
- Preferir la prop `contained` cuando el componente ocupa toda la pantalla o sección.
- Usar `noRadius` solo cuando el componente está adosado a los bordes de la pantalla (sin márgenes laterales).

## Dependencias

- Sin dependencias de otros componentes EVA; los items del carousel son contenido custom como `children`.
- Clase base: `eva-3-color-block`.

**Import obligatorio:**

```jsx
import { ColorBlock } from "@despegar/eva-react-components";
```

---

## Estructura del componente

```jsx
<ColorBlock
  variant="accent-1"
  title="Título del bloque"
  description="Descripción breve."
  contained={false}
  noRadius={false}
>
  {/* Cada child directo se convierte en un item del carousel */}
  <MiCard />
  <MiCard />
</ColorBlock>
```

---

## Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | `'accent-1' \| 'accent-2' \| 'accent-3' \| 'accent-4'` | **requerido** | Variante de color del fondo. Aplica la variable CSS correspondiente. |
| `title` | `string` | `''` | Título del header. Se renderiza con estilo `h3`. |
| `description` | `string \| ReactNode` | `''` | Descripción del header. Acepta texto o nodos React. |
| `noRadius` | `boolean` | `false` | Elimina el `border-radius` del fondo (útil para layouts full-bleed). |
| `contained` | `boolean` | `false` | El fondo ocupa el 100% de la altura en lugar del 70% por defecto. |
| `className` | `string` | `''` | Clases CSS adicionales para el contenedor raíz. |
| `children` | `ReactNode` | — | Items del carousel. Cada child se envuelve en `.color-block-carousel-item`. |

---

## Ejemplos

### Uso básico (accent-1)

```jsx
<ColorBlock
  variant="accent-1"
  title="Promociones destacadas"
  description="Deslizá para ver más opciones."
>
  <Card className="-revamp">
    <p>Hotel Etoile Maillot</p>
    <p>Tokyo, Japón</p>
  </Card>
  <Card className="-revamp">
    <p>Hotel Palace</p>
    <p>Madrid, España</p>
  </Card>
</ColorBlock>
```

### Variante accent-2

```jsx
<ColorBlock
  variant="accent-2"
  title="Mejores precios"
  description="Solo por hoy."
>
  <Card className="-revamp">
    <p>Vuelo Buenos Aires → Miami</p>
  </Card>
</ColorBlock>
```

### Variante accent-3

```jsx
<ColorBlock
  variant="accent-3"
  title="Recomendados para vos"
  description="Basado en tus búsquedas."
>
  <Card className="-revamp">
    <p>Paquete Caribe</p>
  </Card>
</ColorBlock>
```

### Variante accent-4

```jsx
<ColorBlock
  variant="accent-4"
  title="Últimas disponibilidades"
  description="Quedan pocos lugares."
>
  <Card className="-revamp">
    <p>Hotel Boutique Palermo</p>
  </Card>
</ColorBlock>
```

### Contained (fondo al 100% de la altura)

```jsx
<ColorBlock
  variant="accent-1"
  contained
  title="Promociones destacadas"
  description="Deslizá para ver más opciones."
>
  <Card className="-revamp">
    <p>Hotel Etoile Maillot</p>
  </Card>
  <Card className="-revamp">
    <p>Hotel Palace</p>
  </Card>
  <Card className="-revamp">
    <p>Hotel Boutique</p>
  </Card>
</ColorBlock>
```

### Sin radio de borde (full-bleed)

```jsx
<ColorBlock
  variant="accent-1"
  contained
  noRadius
  title="Promociones destacadas"
  description="Deslizá para ver más opciones."
>
  <Card className="-revamp">
    <p>Hotel Etoile Maillot</p>
  </Card>
</ColorBlock>
```

### Description con ReactNode

```jsx
<ColorBlock
  variant="accent-2"
  title="Ofertas exclusivas"
  description={<span>Solo para <strong>miembros Despegar</strong></span>}
>
  <Card className="-revamp">
    <p>Paquete Especial Socios</p>
  </Card>
</ColorBlock>
```

---
