# Banner (React)

## Descripción

Componente React de comunicación visual de alto impacto. Soporta ilustraciones EVA, imágenes externas como cover o fondo completo, variantes de color (accent-1 a accent-6 y full-image), layouts vertical/horizontal y botón CTA. Internamente usa `ButtonGhost` e `Illustrations`.

**Tipo:** Molécula  
**Categoría:** Banners  
**Tags:** react, banner, promocional, ilustración, imagen, cta, accent

## Cuándo Usar
- Comunicar mensajes de alto impacto: ofertas, cupones, beneficios, onboarding.
- Destacar contenido promocional o institucional con imagen o ilustración.
- Crosselling de productos con imagen y CTA.

## Mejores Prácticas
- Usar siempre una `variant` explícita.
- En accent-5 y accent-6, el componente omite `-lighten` en el ButtonGhost interno automáticamente.
- Aprovechar `illustrationName` para usar ilustraciones del sistema sin pasar URLs externas.
- En layout horizontal usar en contenedores de 100% de ancho.
- Si el botón ejecuta lógica de navegación, pasar `href`; si ejecuta lógica de app, usar `onButtonClick`.

## Dependencias
- `ButtonGhost` interno — botón CTA con size `md`, variant `lighten` (vacío en accent-5/6).
- `Illustrations` interno — renderiza el ícono ilustrado por nombre desde la librería EVA.
- Clase base: `eva-3-banner`.

**Import obligatorio:**

```jsx
import { Banner } from "@despegar/eva-react-components";
```

---

## Estructura del componente

```jsx
<Banner
  variant="accent-1"
  overline=""
  title=""
  description=""
  button=""
  onButtonClick={handleClick}
  disclaimer=""
  horizontal={false}
  horizontalRight={false}
  noRadius={false}
  coverImage={false}
  imageUrl=""
  illustrationName="money-change"
>
  {/* children opcionales al final del banner-content */}
</Banner>
```

---

## Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | `'accent-1' \| 'accent-2' \| 'accent-3' \| 'accent-4' \| 'accent-5' \| 'accent-6' \| 'full-image'` | **requerido** | Variante de color del banner. |
| `overline` | `string` | `''` | Texto pequeño sobre el título. |
| `title` | `string` | `''` | Título principal. |
| `description` | `string \| ReactNode` | `''` | Descripción del banner. |
| `button` | `string` | `''` | Texto del botón CTA; si está vacío no se renderiza. |
| `onButtonClick` | `function` | `undefined` | Handler de click del botón CTA. |
| `disclaimer` | `string \| ReactNode` | `''` | Texto de disclaimer o legal. |
| `children` | `ReactNode` | `null` | Contenido extra al final de `banner-content`. |
| `horizontal` | `boolean` | `false` | Layout horizontal. |
| `horizontalRight` | `boolean` | `false` | Imagen a la derecha en layout horizontal. |
| `noRadius` | `boolean` | `false` | Elimina el border-radius. |
| `coverImage` | `boolean` | `false` | Usa `imageUrl` como fondo cover en `.banner-image`. |
| `imageUrl` | `string` | `''` | URL de imagen para `coverImage` o `full-image`. |
| `illustrationImageUrl` | `string` | `''` | URL de imagen externa que reemplaza la ilustración EVA. |
| `illustrationName` | `string` | `'money-change'` | Nombre del ícono de Illustrations EVA. |
| `className` | `string` | `''` | Clases CSS adicionales. |

---

## Ejemplos

### Banner básico accent-1

```jsx
<Banner
  variant="accent-1"
  overline="Descuento exclusivo"
  title="Tenés un cupón de $80.000 disponible"
  button="Usar cupón DESP324"
  disclaimer="Cupón válido hasta el 12/12/25"
/>
```

### Variantes de color

```jsx
<Banner variant="accent-2" title="Título accent-2" button="Ver más" />
```

```jsx
<Banner variant="accent-5" title="Título accent-5 (texto oscuro)" button="Ver más" />
```

### Horizontal

```jsx
<Banner
  variant="accent-1"
  horizontal
  overline="Overline"
  title="Banner horizontal"
  description="Descripción del contenido"
  button="Ver oferta"
  disclaimer="* Aplican condiciones"
/>
```

### Horizontal con imagen a la derecha

```jsx
<Banner
  variant="accent-2"
  horizontal
  horizontalRight
  title="Imagen a la derecha"
  button="Ver más"
/>
```

### Sin border radius

```jsx
<Banner
  variant="accent-3"
  horizontal
  noRadius
  title="Banner full-width sin radius"
  button="Ver más"
/>
```

### Con ilustración personalizada

```jsx
<Banner
  variant="accent-1"
  title="Reservá tu vuelo"
  button="Ver vuelos"
  illustrationName="airplane"
/>
```

### Con imagen cover

```jsx
<Banner
  variant="accent-1"
  coverImage
  imageUrl="https://media.staticontent.com/media/pictures/4ff164eb-905e-44d4-95f6-48fb52e9b3a7"
  title="Destinos increíbles"
  button="Explorar"
/>
```

### Full image

```jsx
<Banner
  variant="full-image"
  imageUrl="https://media.staticontent.com/media/pictures/4ff164eb-905e-44d4-95f6-48fb52e9b3a7"
  overline="Oferta especial"
  title="¡Hasta 50% off en hoteles!"
  button="Ver oferta"
  disclaimer="* Válido hasta agotar stock"
/>
```

### Con handler en el CTA

```jsx
<Banner
  variant="accent-4"
  title="Tu próximo viaje"
  button="Reservar ahora"
  onButtonClick={() => console.log('CTA clickeado')}
/>
```

### Con children personalizados

```jsx
<Banner
  variant="accent-2"
  title="Oferta limitada"
  button="Ver más"
>
  <span style={{ fontSize: '12px', opacity: 0.8 }}>
    Más de 10.000 destinos disponibles
  </span>
</Banner>
```

---
