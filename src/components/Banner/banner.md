# Banner Component

## Descripción

Los banners son componentes de comunicación visual de alto impacto. Pueden incluir imágenes o ilustraciones y se utilizan para transmitir mensajes inspiracionales, institucionales, promocionales, crosselling de productos o de asistencia.

El componente viene estructurado para contener un overline, un title, un description, un button (CTA) y un disclaimer. No es necesario utilizar todos los elementos; se pueden usar solo los que se necesiten.

**Tipo:** Molécula  
**Categoría:** Banners  
**Tags:** banner, promocional, ilustración, imagen, cta, accent

## Cuándo Usar
- Comunicar mensajes de alto impacto visual: ofertas, cupones, beneficios.
- Mostrar contenido promocional, institucional o de onboarding.
- Destacar productos cruzados (crosselling) de forma visual.
- Transmitir mensajes de asistencia con ilustración.

## Mejores Prácticas
- Usar las variantes accent para mantener consistencia con la paleta de marca.
- En layout horizontal, el banner ocupa el 100% del ancho disponible.
- No incluir todos los elementos de contenido si no son relevantes para el mensaje.
- Para banners con imagen de fondo externa, asegurar contraste suficiente con el texto.
- Usar la variante `-full-image` solo con imágenes de alta calidad y centrado visual adecuado.

## Dependencias
- Clase base `eva-3-banner`; modificadores de variante `-accent-1` a `-accent-6` y `-full-image`, layout `-horizontal|-right|-no-radius|-cover-image`.
- Botón CTA con clase `eva-3-button-ghost`.
- Ilustraciones opcionales con componente [Illustrations](illustrations.md).

## Estructura HTML

### Estructura Base

```html
<div class="eva-3-banner [variante] [modificadores]">
  <!-- Bloque de imagen/ilustración (no se incluye en full-image) -->
  <div class="banner-image">
    <img src="[url-ilustración]" alt="" class="banner-image-illustration" />
  </div>
  <!-- Contenido -->
  <div class="banner-content">
    <div class="banner-content-overline">[overline]</div>
    <div class="banner-content-title">[título]</div>
    <div class="banner-content-description">[descripción]</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">[texto CTA]</a>
    <div class="banner-content-disclaimer">[disclaimer]</div>
  </div>
</div>
```

### Elementos internos

| Elemento | Clase | Descripción |
|----------|-------|-------------|
| Imagen | `.banner-image` | Área de ilustración o imagen cover |
| Ilustración | `.banner-image-illustration` | `<img>` dentro del bloque imagen |
| Contenido | `.banner-content` | Contenedor del texto y CTA |
| Overline | `.banner-content-overline` | Texto pequeño sobre el título |
| Título | `.banner-content-title` | Título principal (estilo `h4`) |
| Descripción | `.banner-content-description` | Párrafo descriptivo (estilo `caption`) |
| Botón CTA | `.banner-content-button` | Botón de acción (ghost button) |
| Disclaimer | `.banner-content-disclaimer` | Texto legal o aclaratorio (estilo `caption`) |

## Variantes

### accent-1 (-accent-1)
Fondo `--accent-primary-500`. Variante por defecto.

**CSS Classes:**
- Base: `.eva-3-banner`
- Modificador: `.-accent-1`

**HTML:**
```html
<div class="eva-3-banner -accent-1">
  <div class="banner-image">
    <img src="[url-ilustración]" alt="" class="banner-image-illustration" />
  </div>
  <div class="banner-content">
    <div class="banner-content-overline">Descuento exclusivo</div>
    <div class="banner-content-title">Tenés un cupón de $80.000 disponible</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Usar cupón DESP324</a>
    <div class="banner-content-disclaimer">Cupón válido hasta el 12/12/25</div>
  </div>
</div>
```

### accent-2 (-accent-2)
Fondo `--accent-secondary-500`.

**HTML:**
```html
<div class="eva-3-banner -accent-2">
  <div class="banner-image">
    <img src="[url-ilustración]" alt="" class="banner-image-illustration" />
  </div>
  <div class="banner-content">
    <div class="banner-content-title">Título del banner</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Ver oferta</a>
  </div>
</div>
```

### accent-3 (-accent-3)
Fondo `--brand-tertiary-4`.

### accent-4 (-accent-4)
Fondo `--brand-primary-4`.

### accent-5 (-accent-5)
Fondo `--brand-secondary-2`. El texto es de color oscuro (`--brand-primary-3`). El botón CTA **no** lleva la clase `-lighten`.

**HTML:**
```html
<div class="eva-3-banner -accent-5">
  <div class="banner-image">
    <img src="[url-ilustración]" alt="" class="banner-image-illustration" />
  </div>
  <div class="banner-content">
    <div class="banner-content-title">Título del banner</div>
    <a href="#" class="eva-3-button-ghost -md banner-content-button">Ver oferta</a>
  </div>
</div>
```

### accent-6 (-accent-6)
Fondo `--accent-tertiary-100`. El texto es de color oscuro. El botón CTA **no** lleva la clase `-lighten`.

### full-image (-full-image)
Imagen externa como fondo de todo el banner. No incluir `.banner-image`. Se define la imagen con `background-image` en el elemento raíz.

**HTML:**
```html
<div class="eva-3-banner -full-image"
     style="background-image: url('https://media.staticontent.com/media/pictures/4ff164eb-905e-44d4-95f6-48fb52e9b3a7');">
  <div class="banner-content">
    <div class="banner-content-overline">Oferta especial</div>
    <div class="banner-content-title">¡Hasta 50% off en hoteles!</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Ver oferta</a>
    <div class="banner-content-disclaimer">* Válido hasta agotar stock</div>
  </div>
</div>
```

> La variante full-image aplica un gradiente + blur frosted glass en la zona inferior para asegurar legibilidad del texto.

## Layout

### Horizontal (-horizontal)
La imagen queda a la izquierda y el contenido a la derecha. El banner ocupa el 100% del ancho disponible.

**CSS Class:** `.-horizontal`

```html
<div class="eva-3-banner -accent-1 -horizontal">
  <div class="banner-image">
    <img src="[url-ilustración]" alt="" class="banner-image-illustration" />
  </div>
  <div class="banner-content">
    <div class="banner-content-title">Banner horizontal</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Ver más</a>
  </div>
</div>
```

### Horizontal imagen a la derecha (-right)
Combinar con `-horizontal`.

**CSS Class:** `.-right`

```html
<div class="eva-3-banner -accent-2 -horizontal -right">
  <div class="banner-image">
    <img src="[url-ilustración]" alt="" class="banner-image-illustration" />
  </div>
  <div class="banner-content">
    <div class="banner-content-title">Imagen a la derecha</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Ver más</a>
  </div>
</div>
```

### Sin border radius (-no-radius)
Elimina el `border-radius` del banner y del bloque `.banner-image`.

**CSS Class:** `.-no-radius`

```html
<div class="eva-3-banner -accent-3 -horizontal -no-radius">
  <div class="banner-image">
    <img src="[url-ilustración]" alt="" class="banner-image-illustration" />
  </div>
  <div class="banner-content">
    <div class="banner-content-title">Banner sin radius</div>
  </div>
</div>
```

### Cover image (-cover-image)
Usa una imagen externa como fondo del bloque `.banner-image` (en lugar de una ilustración). Se agrega la clase `-cover-image` al banner y `background-image` en `.banner-image`.

**CSS Class:** `.-cover-image`

```html
<div class="eva-3-banner -accent-1 -cover-image">
  <div class="banner-image"
       style="background-image: url('https://media.staticontent.com/media/pictures/4ff164eb-905e-44d4-95f6-48fb52e9b3a7');">
  </div>
  <div class="banner-content">
    <div class="banner-content-title">Banner con cover image</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Ver más</a>
  </div>
</div>
```

## CSS Classes

### Clase Principal

- **Base**: `.eva-3-banner`

### Clases de Variante

- `.-accent-1` — Fondo accent primario (por defecto)
- `.-accent-2` — Fondo accent secundario
- `.-accent-3` — Fondo brand tertiary
- `.-accent-4` — Fondo brand primary
- `.-accent-5` — Fondo brand secondary (texto oscuro, sin `-lighten` en CTA)
- `.-accent-6` — Fondo accent tertiary (texto oscuro, sin `-lighten` en CTA)
- `.-full-image` — Imagen como fondo de todo el banner

### Clases de Layout

- `.-horizontal` — Layout horizontal (imagen izquierda, contenido derecha)
- `.-right` — Imagen a la derecha (combinar con `-horizontal`)
- `.-no-radius` — Sin border-radius
- `.-cover-image` — Imagen como fondo de `.banner-image`

### Clases de Elementos Internos

- `.banner-image` — Bloque de imagen/ilustración
- `.banner-image-illustration` — `<img>` de la ilustración
- `.banner-content` — Bloque de texto y CTA
- `.banner-content-overline` — Texto sobre el título
- `.banner-content-title` — Título principal
- `.banner-content-description` — Descripción
- `.banner-content-button` — Botón CTA
- `.banner-content-disclaimer` — Texto de disclaimer

## Ejemplos Completos

### Banner vertical con cupón

```html
<div class="eva-3-banner -accent-1">
  <div class="banner-image">
    <img
      src="https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/money-change.svg"
      alt=""
      class="banner-image-illustration"
    />
  </div>
  <div class="banner-content">
    <div class="banner-content-overline">Descuento exclusivo</div>
    <div class="banner-content-title">Tenés un cupón de $80.000 disponible</div>
    <div class="banner-content-description">Usalo en tu próxima compra</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Usar cupón DESP324</a>
    <div class="banner-content-disclaimer">Cupón válido hasta el 12/12/25</div>
  </div>
</div>
```

### Banner horizontal full-width

```html
<div class="eva-3-banner -accent-2 -horizontal -no-radius">
  <div class="banner-image">
    <img
      src="https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/airplane.svg"
      alt=""
      class="banner-image-illustration"
    />
  </div>
  <div class="banner-content">
    <div class="banner-content-title">Volá a donde quieras</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Ver vuelos</a>
  </div>
</div>
```

### Banner full image

```html
<div class="eva-3-banner -full-image"
     style="background-image: url('https://media.staticontent.com/media/pictures/4ff164eb-905e-44d4-95f6-48fb52e9b3a7');">
  <div class="banner-content">
    <div class="banner-content-overline">Oferta especial</div>
    <div class="banner-content-title">¡Hasta 50% off en hoteles!</div>
    <a href="#" class="eva-3-button-ghost -md -lighten banner-content-button">Ver oferta</a>
    <div class="banner-content-disclaimer">* Aplican términos</div>
  </div>
</div>
```

## Best Practices

### Usage Guidelines

- Usar variantes accent-1 y accent-2 para banners de mayor impacto.
- Usar accent-5 y accent-6 cuando se necesita un fondo claro con texto oscuro.
- Limitar a un CTA por banner; el texto debe ser descriptivo y accionable.
- En horizontal, el banner ocupa el 100% del contenedor; usar `-no-radius` si es edge-to-edge.
- No omitir `alt=""` en ilustraciones decorativas.

## Accesibilidad

- **alt en ilustraciones**: Si la ilustración es decorativa, usar `alt=""`. Si transmite información relevante, describirla.
- **Botón CTA**: Incluir texto descriptivo que comunique la acción; evitar textos genéricos como "click aquí".
- **Full-image**: El gradiente frosted glass garantiza contraste del texto sobre la imagen.
- **aria-label**: Usar en el banner raíz si el contexto no queda claro por el texto interno.

Para más información sobre su correcta implementación, dirigirse a [Accesibilidad](https://eva.despegar.design/eva/docs/ui/accessibility/)
