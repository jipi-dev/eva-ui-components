# EVA UI — MCP Code Instructions

## Global Setup
```html
<link rel="stylesheet" href="/eva/eva-core.min.css" />
<link rel="stylesheet" href="/eva/eva.min.css" />
```
React: `import { ComponentName } from "@despegar/eva-react-components"`
HTML base class pattern: `eva-3-{component-kebab-name}`

---

## Avatar

### HTML

#### Descripción
Muestra la representación del usuario en forma de imagen, inicial o ícono. Útil para reviews, perfiles o listados de usuarios.

#### Estructura HTML

```html
<div class="eva-3-avatar -[tipo] -[tamaño] [clases-adicionales]">
  <img class="avatar-image" src="[url]" alt="Avatar Usuario" />
  <!-- o -->
  <span class="avatar-letter">[Inicial]</span>
  <!-- o -->
  <span class="avatar-icon">
    <i class="eva-3-icon-user"></i>
  </span>
</div>
```

#### Variantes (tipo)

##### Imagen (-image)
Muestra una foto de usuario.

```html
<div class="eva-3-avatar -image">
  <img class="avatar-image" src="/path/to/avatar.jpg" alt="Avatar Usuario" />
</div>
```

##### Letra (-letter)
Muestra una inicial cuando no hay imagen.

```html
<div class="eva-3-avatar -letter">
  <span class="avatar-letter">J</span>
</div>
```

##### Ícono (-icon)
Muestra un ícono (por defecto `user`).

```html
<div class="eva-3-avatar -icon">
  <span class="avatar-icon">
    <i class="eva-3-icon-user"></i>
  </span>
</div>
```

#### Tamaños

- Default: sin modificador (tamaño base)
- Mediano: `-md`

```html
<div class="eva-3-avatar -image -md">
  <img class="avatar-image" src="/path/to/avatar.jpg" alt="Avatar Usuario" />
</div>
```

##### Dimensiones (referencia de estilos)

- Base: 42x42px, texto 24px, borde circular (50%).
- `-md`: 30x30px, texto 16px.

#### Estados y notas

- Si usas `-image`, el contenido interno es `<img>` con `src` y `alt`.
- Para `-letter` o `-icon`, el contenido es texto o ícono dentro del `<span>` correspondiente.
- Usa clases adicionales en el contenedor si necesitas alineación o espaciados (p. ej. utilidades EVA UI).
- Colores de fondo: `-icon` y `-letter` usan `var(--brand-primary-3)` de fondo; `-icon` pinta el ícono con `var(--brand-primary-1)` y `-letter` el texto en `var(--color-white)`.

#### Ejemplos rápidos

**Avatar con foto**
```html
<div class="eva-3-avatar -image">
  <img class="avatar-image" src="/ui/inc/images/demo/ada-avatar.jpg" alt="Avatar Usuario" />
</div>
```

**Avatar con letra**
```html
<div class="eva-3-avatar -letter">
  <span class="avatar-letter">J</span>
</div>
```

**Avatar con ícono (-md)**
```html
<div class="eva-3-avatar -icon -md">
  <span class="avatar-icon">
    <i class="eva-3-icon-user"></i>
  </span>
</div>
```

### React

#### Descripción
Componente React para mostrar avatar como imagen, inicial o ícono. Usa las clases EVA UI (`eva-3-avatar`) y se puede combinar con utilidades a través de `className`.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `type` | `'image' \| 'letter' \| 'icon'` | `'icon'` | Variante visual. |
| `size` | `'' \| 'md'` | `''` | Tamaño del avatar. `''` (base) o `md`. |
| `className` | `string` | `''` | Clases adicionales para el contenedor. |
| `imageSrc` | `string` | `undefined` | URL de la imagen (solo para `type="image"`). |
| `letter` | `string` | `'L'` | Texto a mostrar en `type="letter"`. |
| `icon` | `string` | `'user'` | Ícono a mostrar en `type="icon"`. |

#### Estructura renderizada

```jsx
<div className={`eva-3-avatar -${type} -${size} ${className}`}>
  {type === 'image' ? (
    <img className="avatar-image" src={imageSrc} alt="Avatar Usuario" />
  ) : (
    <span className={`avatar-${type}`}>
      {type === 'icon' ? <Icon icon={icon} /> : letter}
    </span>
  )}
</div>
```

#### Ejemplos

##### Avatar con foto
```jsx
<Avatar type="image" imageSrc="/ui/inc/images/demo/ada-avatar.jpg" />
```

##### Avatar con letra
```jsx
<Avatar type="letter" letter="J" />
```

##### Avatar con ícono (preview tamaño -md)
```jsx
<Avatar type="icon" icon="edit" size="md" />
```

#### Notas

- La clase base es `eva-3-avatar`; los modificadores se aplican como `-image`, `-letter`, `-icon` y el tamaño `-md`.
- Para `type="image"`, se espera `imageSrc`. Si no está presente, el `<img>` quedará sin fuente.
- Para `type="letter"`, usa `letter` como contenido.
- Para `type="icon"`, se renderiza `Icon` con el nombre provisto en `icon` (por defecto `user`).
- Dimensiones aproximadas: base 42x42px (font-size 24px), `-md` 30x30px (font-size 16px). `-icon` y `-letter` usan fondo `var(--brand-primary-3)`; el ícono se colorea con `var(--brand-primary-1)` y la letra con `var(--color-white)`.

---

## Breadcrumb

### HTML

#### Descripción
Sistema de navegación auxiliar que muestra el camino recorrido. Incluye atributos de SEO (`itemscope`, `itemtype`, `itemprop`) recomendados para buscadores.

#### Estructura HTML

```html
<div class="eva-3-breadcrumb">
  <ul class="breadcrumb-container" itemscope="itemscope" itemtype="http://schema.org/BreadcrumbList">
    <li class="breadcrumb-item" itemprop="itemListElement" itemscope="itemscope" itemtype="http://schema.org/ListItem">
      <a class="breadcrumb-text eva-3-link" href="/" itemprop="item">
        <span itemprop="name">Despegar.com</span>
      </a>
      <meta itemprop="position" content="1" />
    </li>
    <li class="breadcrumb-item" itemprop="itemListElement" itemscope="itemscope" itemtype="http://schema.org/ListItem">
      <a class="breadcrumb-text eva-3-link" href="/vuelos" itemprop="item">
        <span itemprop="name">Vuelos</span>
      </a>
      <meta itemprop="position" content="2" />
    </li>
    <li class="breadcrumb-item" itemprop="itemListElement" itemscope="itemscope" itemtype="http://schema.org/ListItem">
      <span class="breadcrumb-text" itemprop="name">Vuelos en oferta</span>
      <meta itemprop="position" content="3" />
    </li>
  </ul>
</div>
```

##### Notas SEO

- `itemscope` + `itemtype="http://schema.org/BreadcrumbList"` en `<ul>`.
- Cada `<li>` usa `itemprop="itemListElement"`, `itemscope`, `itemtype="http://schema.org/ListItem"`.
- El enlace usa `itemprop="item"` y el texto `itemprop="name"`.
- Incluir `<meta itemprop="position" content="N" />` en cada `<li>`.

#### Variantes

El último ítem no es enlace; los anteriores sí (con clase `eva-3-link`).

#### Ejemplos

**Breadcrumb simple (3 niveles)**
```html
<div class="eva-3-breadcrumb">
  <ul class="breadcrumb-container" itemscope="itemscope" itemtype="http://schema.org/BreadcrumbList">
    <li class="breadcrumb-item" itemprop="itemListElement" itemscope="itemscope" itemtype="http://schema.org/ListItem">
      <a class="breadcrumb-text eva-3-link" href="/" itemprop="item">
        <span itemprop="name">Despegar</span>
      </a>
      <meta itemprop="position" content="1" />
    </li>
    <li class="breadcrumb-item" itemprop="itemListElement" itemscope="itemscope" itemtype="http://schema.org/ListItem">
      <a class="breadcrumb-text eva-3-link" href="/vuelos" itemprop="item">
        <span itemprop="name">Vuelos</span>
      </a>
      <meta itemprop="position" content="2" />
    </li>
    <li class="breadcrumb-item" itemprop="itemListElement" itemscope="itemscope" itemtype="http://schema.org/ListItem">
      <span class="breadcrumb-text" itemprop="name">Miami</span>
      <meta itemprop="position" content="3" />
    </li>
  </ul>
</div>
```

**Notas de estilo (referencia)**
- Clase base: `eva-3-breadcrumb`.
- Contenedor de lista: `breadcrumb-container`.
- Ítems: `breadcrumb-item`.
- Texto/enlace: `breadcrumb-text` (usa `eva-3-link` cuando es enlace).
- Separadores visuales: pseudoelemento `:before` en cada `breadcrumb-item` (excepto el primero) con ícono fuente `eva-font` (chevron), margen-right 8px; color de ítems con enlace `var(--brand-primary-3)`. El último ítem usa color `var(--color-neutral-800)`.
- Espaciado/typo del contenedor: padding vertical 8px, font-size 14px, line-height 20px.

### React

#### Descripción
Componente React para migas de pan con soporte de atributos SEO (`itemscope`, `itemtype`, `itemprop`). La librería incluye `<Breadcrumb>` y `<Breadcrumb.Item>`.

#### Uso básico

```jsx
<Breadcrumb itemScope="itemscope">
  <Breadcrumb.Item href="/" itemProp="itemListElement">Despegar</Breadcrumb.Item>
  <Breadcrumb.Item href="/vuelos" itemProp="name">Vuelos</Breadcrumb.Item>
  <Breadcrumb.Item>Miami</Breadcrumb.Item>
</Breadcrumb>
```

#### Props

##### Breadcrumb

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | `ReactNode[]` (Breadcrumb.Item) | requerido | Lista de items. |
| `className` | `string` | `''` | Clases extra en el contenedor. |
| `itemScope` | `string` | `'itemscope'` | Se inyecta en `ul` para SEO. |

##### Breadcrumb.Item

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | `string` | `'Despegar'` | Texto del ítem. |
| `href` | `string` | `'#'` | URL; si está presente y no es el último ítem, renderiza como link. |
| `itemProp` | `'itemListElement' \| 'item' \| 'name' \| 'position'` | `undefined` | Atributo SEO para schema.org. |
| `itemType` | `string` | `undefined` | Atributo SEO opcional. |
| `itemScope` | `string` | `itemscope` | Atributo SEO opcional. |

> Nota: El último `Breadcrumb.Item` se renderiza como `<span>` (no link); los anteriores usan `Heading` variante `link` internamente.

#### Ejemplos

##### Breadcrumb con 3 niveles y SEO
```jsx
<Breadcrumb itemScope="itemscope">
  <Breadcrumb.Item href="/" itemProp="itemListElement">
    Despegar
  </Breadcrumb.Item>
  <Breadcrumb.Item href="/vuelos" itemProp="name">
    Vuelos
  </Breadcrumb.Item>
  <Breadcrumb.Item itemProp="name">
    Miami
  </Breadcrumb.Item>
</Breadcrumb>
```

#### Notas SEO

- `Breadcrumb` aplica `itemScope` (default `itemscope`) y `itemType="http://schema.org/BreadcrumbList"` en el `<ul>`.
- Cada `Breadcrumb.Item` clona props para asignar `itemProp` y `position` (`<meta itemProp="position" content={index} />`).
- El último ítem no se renderiza como enlace.
- Íconos de separación: pseudoelemento en `breadcrumb-item` con ícono de `eva-font` (chevron), no se muestra en el primero; margen-right 8px. Color de links `var(--brand-primary-3)`, último ítem `var(--color-neutral-800)`. Contenedor: padding vertical 8px, font-size 14px, line-height 20px.

---

## Button Component

### HTML

#### Descripción
Nuestro sistema contempla botones con diferencias en el uso de color, tamaño y forma. Cada uno de ellos tiene un uso particular. Los botones son utilizados para acciones principales y secundarias en la interfaz.

#### Estructura HTML

> **`{text}`** representa el texto del button container — el contenido literal escrito entre las etiquetas `<button>…</button>`. No es un placeholder fijo: se reemplaza dinámicamente por lo que cada instancia del botón contenga (`"Comprar"`, `"Cancelar"`, `"Ver detalle"`, etc.).

##### Estructura Base

```html
<button class="eva-3-btn [tamaño] [variante] [estados] [clases-adicionales]">
  <!-- Ícono opcional al inicio -->
  <i class="[clase-icono] btn-icon"></i>
  <!-- Texto del botón: viene del contenido del container -->
  <em class="btn-text">{text}</em>
  <!-- Ícono siguiente opcional -->
  <i class="eva-3-icon-chevron-right btn-icon"></i>
  <!-- Estado de carga opcional -->
  <span class="btn-status">Cargando</span>
</button>
```

##### Estructura Botón Circular (iconOnly)

```html
<button class="eva-3-btn [tamaño] [variante] -circle">
  <i class="[clase-icono] btn-icon"></i>
</button>
```

#### Variantes

##### Primary (-primary)
Botón principal utilizado para acciones primarias con color de marca primario.

**CSS Classes:**
- Base: `.eva-3-btn`
- Modificador: `.-primary`
- Tamaño: `.-lg` o `.-md` (opcional, por defecto es `md`)

**HTML:**
```html
<button class="eva-3-btn -lg -primary">
  <em class="btn-text">{text}</em>
</button>
```

##### Secondary (-secondary)
Botón secundario para acciones alternativas con color de marca secundario.

**CSS Classes:**
- Base: `.eva-3-btn`
- Modificador: `.-secondary`

**HTML:**
```html
<button class="eva-3-btn -lg -secondary">
  <em class="btn-text">{text}</em>
</button>
```

##### Link (-link)
Botón estilo enlace, sin fondo. Se usa para acciones que no requieren énfasis visual.

**CSS Classes:**
- Base: `.eva-3-btn`
- Modificador: `.-link`

**HTML:**
```html
<button class="eva-3-btn -lg -link">
  <em class="btn-text">{text}</em>
</button>
```

##### White (-white)
Botón blanco, usado sobre fondos oscuros.

**CSS Classes:**
- Base: `.eva-3-btn`
- Modificador: `.-white`

**HTML:**
```html
<button class="eva-3-btn -lg -white">
  <em class="btn-text">{text}</em>
</button>
```

##### Dark (-dark)
Botón dark, solo para contexto Loyalty. Esta variante está diseñada específicamente para el contexto de Loyalty.

**CSS Classes:**
- Base: `.eva-3-btn`
- Modificador: `.-dark`

**HTML:**
```html
<button class="eva-3-btn -lg -dark">
  <em class="btn-text">{text}</em>
</button>
```

#### Tamaños

##### Medium (-md)
Tamaño mediano (opcional, es el valor por defecto).

**CSS Class:** `.-md`

```html
<button class="eva-3-btn -md -primary">
  <em class="btn-text">{text}</em>
</button>
```

**Sin especificar tamaño (default a md):**
```html
<button class="eva-3-btn -primary">
  <em class="btn-text">{text}</em>
</button>
```

##### Large (-lg)
Tamaño grande (opcional).

**CSS Class:** `.-lg`

```html
<button class="eva-3-btn -lg -primary">
  <em class="btn-text">{text}</em>
</button>
```

**Nota**: El tamaño es opcional. Si no se especifica, el botón tomará el tamaño `md` por defecto. Solo se soportan los tamaños `md` y `lg`.

#### Estados

##### Default
Estado normal interactivo.

```html
<button class="eva-3-btn -lg -primary">
  <em class="btn-text">{text}</em>
</button>
```

##### Disabled (-disable)
Botón deshabilitado (usa atributo `disabled` de HTML).

**CSS Class:** `.-disable`
**HTML Attribute:** `disabled`

```html
<button class="eva-3-btn -lg -primary -disable" disabled>
  <em class="btn-text">{text}</em>
</button>
```

##### Loading (-loading)
Estado de carga, muestra `btn-status` y oculta `btn-text`. Los botones poseen un estado que nos informan al momento del click, que el navegador se encuentra procesando información.

**CSS Class:** `.-loading`

```html
<button class="eva-3-btn -lg -primary -loading">
  <span class="btn-status">Cargando</span>
</button>
```

**Nota**: Cuando el botón está en estado loading, el texto (`btn-text`) se oculta y solo se muestra `btn-status`.

#### Características Especiales

##### Botón con Ícono
El ícono puede estar al inicio del texto.

**CSS Class:** `.btn-icon`

```html
<button class="eva-3-btn -lg -primary">
  <i class="eva-3-icon-edit btn-icon"></i>
  <em class="btn-text">{text}</em>
</button>
```

##### Botón con Ícono Siguiente (next)
Ícono chevron-right al final del texto.

```html
<button class="eva-3-btn -lg -primary">
  <em class="btn-text">{text}</em>
  <i class="eva-3-icon-chevron-right btn-icon"></i>
</button>
```

##### Icon Only (-circle)
Botón circular con solo un ícono. Nueva variante botón circular: Se agregó la posibilidad de utilizar los botones de EVA UI circulares, con un solo icono.

Es importante recordar que el botón solo debe contener un ícono dentro.

Es compatible con las versiones `-primary` y `-secondary`.

**CSS Class:** `.-circle`

```html
<button class="eva-3-btn -lg -primary -circle">
  <i class="eva-3-icon-search btn-icon"></i>
</button>
```

```html
<button class="eva-3-btn -lg -secondary -circle">
  <i class="eva-3-icon-edit btn-icon"></i>
</button>
```

##### Botón como Enlace (href)
El botón puede renderizarse como un elemento `<a>` si se proporciona un `href` en lugar de un `onClick`.

```html
<a href="/ruta" class="eva-3-btn -lg -primary">
  <em class="btn-text">{text}</em>
</a>
```

#### CSS Classes

##### Clases Principales

- **Base**: `.eva-3-btn` - Clase principal del botón

##### Clases de Tamaño

- `.-md` - Tamaño mediano (por defecto si no se especifica)
- `.-lg` - Tamaño grande

##### Clases de Variante

- `.-primary` - Variante primaria
- `.-secondary` - Variante secundaria
- `.-link` - Variante link
- `.-white` - Variante white
- `.-dark` - Variante dark (solo Loyalty)

##### Clases de Estado

- `.-disable` - Estado deshabilitado
- `.-loading` - Estado de carga
- `.-circle` - Botón circular (iconOnly)

##### Clases de Elementos

- `.btn-text` - Texto del botón
- `.btn-icon` - Ícono del botón
- `.btn-status` - Estado de carga del botón

#### Atributos HTML

El botón acepta todos los atributos HTML estándar:

- `disabled`: Deshabilitar el botón
- `type`: Tipo de botón (button, submit, reset)
- `onClick`: Event handler (solo en React, no aplica en HTML puro)
- `href`: Si se proporciona, el botón se renderiza como `<a>` en lugar de `<button>`

#### Ejemplos Completos

##### Botón Primary con Ícono

```html
<button class="eva-3-btn -lg -primary">
  <i class="eva-3-icon-save btn-icon"></i>
  <em class="btn-text">{text}</em>
</button>
```

##### Botón Secondary Deshabilitado

```html
<button class="eva-3-btn -lg -secondary -disable" disabled>
  <em class="btn-text">{text}</em>
</button>
```

##### Botón en Estado de Carga

```html
<button class="eva-3-btn -lg -primary -loading">
  <span class="btn-status">Cargando</span>
</button>
```

##### Botón Circular con Ícono

```html
<button class="eva-3-btn -lg -primary -circle" aria-label="Buscar">
  <i class="eva-3-icon-search btn-icon"></i>
</button>
```

##### Botón con Ícono Siguiente

```html
<button class="eva-3-btn -lg -primary">
  <em class="btn-text">{text}</em>
  <i class="eva-3-icon-chevron-right btn-icon"></i>
</button>
```

##### Botón como Enlace

```html
<a href="/productos" class="eva-3-btn -lg -primary">
  <em class="btn-text">{text}</em>
</a>
```

#### Best Practices

##### Usage Guidelines

- Usar botones Primary para acciones principales (Guardar, Enviar, Continuar)
- Usar botones Secondary para acciones alternativas (Cancelar, Volver, Reset)
- Limitar a un botón Primary por vista/sección
- Agrupar acciones relacionadas juntas
- Usar tamaños consistentes dentro del mismo contexto
- Usar botones Link para acciones menos importantes
- Usar botones White sobre fondos oscuros
- Usar botones Dark solo en contexto Loyalty

#### Accesibilidad

Para este componente es recomendable utilizar las siguientes etiquetas:

- **aria-role**: Definir el rol del botón
- **aria-disabled**: Indicar si el botón está deshabilitado
- **aria-hidden**: Ocultar elementos decorativos de los lectores de pantalla
- **aria-label** o **TITLE**: Proporcionar etiquetas descriptivas, especialmente para botones con solo ícono

##### Accessibility Guidelines

- Siempre incluir texto significativo en el elemento `btn-text`
- Usar `aria-label` apropiado para botones con solo ícono
- Asegurar suficiente contraste de color
- Soporte para navegación por teclado
- Usar `aria-disabled` cuando el botón esté deshabilitado
- Proporcionar `title` o `aria-label` para botones circulares

Para más información sobre su correcta implementación, dirigirse a [Accesibilidad](https://eva.despegar.design/eva/docs/ui/accessibility/)

### React

#### Descripción
Componente React para botones EVA UI. Internamente delega en `ButtonBase` y expone props para tamaño, variante, estado y comportamiento.

#### Estructura del componente

`Button` es un wrapper de `ButtonBase` que normaliza props y delega el render.

```jsx
<Button
  size="lg"
  variant="primary"
  disabled={false}
  loading={false}
  iconOnly={false}
  icon={false}
  next={false}
  onClick={handleClick}
>
  {children}
</Button>
```

---

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'md' \| 'lg'` | **requerido** | Tamaño del botón. |
| `variant` | `'primary' \| 'secondary' \| 'link' \| 'white' \| 'dark'` | **requerido** | Variante visual del botón. |
| `disabled` | `boolean` | `false` | Estado deshabilitado. |
| `loading` | `boolean` | `false` | Estado de carga. |
| `next` | `boolean` | `false` | Muestra ícono de “siguiente”. |
| `icon` | `string \| boolean` | `false` | Ícono junto al texto. |
| `iconOnly` | `boolean` | `false` | Botón circular solo con ícono. |
| `className` | `string` | `''` | Clase adicional para el botón. |
| `children` | `string \| ReactNode` | **requerido** | Texto/contenido del botón. |
| `onClick` | `function` | `undefined` | Handler de click. |
| `btnType` | `'default' \| 'social' \| 'ghost'` | `'default'` | Tipo base de botón. |
| `href` | `string` | `undefined` | Si existe y no hay `onClick`, renderiza `<a>`. |
| `loadingText` | `string` | `'Cargando'` | Texto del estado de carga. |

> **Nota:** `Button` hereda comportamiento de `ButtonBase`. Props como `btnType`, `href` y `loadingText` son soportadas por `ButtonBase` y pueden pasarse a `Button` mediante `...rest`.

> **Defaults internos de `ButtonBase`:** `size='lg'`, `variant='primary'`, `loadingText='Cargando'`, `btnType='default'`.

> **`children` es obligatorio.** El componente no renderiza ningún texto por defecto — siempre debés pasar el contenido entre las etiquetas del componente.

---

#### Ejemplos

##### Botones comunes

```jsx
<Button size="lg" variant="primary">
  {children}
</Button>
```

```jsx
<Button size="lg" variant="secondary">
  {children}
</Button>
```

##### Botón deshabilitado

```jsx
<Button size="lg" variant="primary" disabled>
  {children}
</Button>
```

##### Botón Dark (solo para Loyalty)

```jsx
<Button size="lg" variant="dark">
  {children}
</Button>
```

##### Botón Link

```jsx
<Button size="lg" variant="link">
  {children}
</Button>
```

##### Botón White

```jsx
<Button size="lg" variant="white">
  {children}
</Button>
```

##### Estado de carga

```jsx
<Button size="lg" variant="primary" loading>
  {children}
</Button>
```

##### Botón con ícono

```jsx
<Button size="lg" variant="primary" icon="edit">
  {children}
</Button>
```

##### Botón con ícono a la derecha (next)

```jsx
<Button size="lg" variant="primary" next>
  {children}
</Button>
```

##### Ícono solo (iconOnly)

```jsx
<Button size="lg" variant="primary" icon="search" iconOnly />
```

```jsx
<Button size="lg" variant="secondary" icon="edit" iconOnly />
```

---

---

## Button Ghost Component

### HTML

#### Descripción
Ghost buttons son botones transparentes con solo borde y texto, utilizados para acciones secundarias o terciarias. Proporcionan un peso visual más ligero en comparación con los botones sólidos.

#### Estructura HTML

##### Estructura Base

```html
<button class="eva-3-btn-ghost [tamaño] [variante] [estados]">
  <!-- Ícono opcional al inicio -->
  <i class="[clase-icono] btn-icon"></i>
  <!-- Texto del botón -->
  <em class="btn-text">[texto]</em>
</button>
```

#### Variantes

##### Primary (-primary)
Ghost button primario con borde de color de marca primario.

**CSS Classes:**
- Base: `.eva-3-btn-ghost`
- Modificador: `.-primary`
- Tamaño: `.-lg` o `.-md` (opcional, por defecto es `md`)

**HTML:**
```html
<button class="eva-3-btn-ghost -lg -primary">
  <em class="btn-text">Button Primary</em>
</button>
```

##### Secondary (-secondary)
Ghost button secundario con borde de color neutral.

**CSS Classes:**
- Base: `.eva-3-btn-ghost`
- Modificador: `.-secondary`

**HTML:**
```html
<button class="eva-3-btn-ghost -lg -secondary">
  <em class="btn-text">Button Secondary</em>
</button>
```

#### Tamaños

##### Medium (-md)
Tamaño mediano (opcional, es el valor por defecto).

**CSS Class:** `.-md`

**Especificaciones:**
- Height: 40px
- Padding: 12px 20px
- Font Size: 16px

```html
<button class="eva-3-btn-ghost -md -primary">
  <em class="btn-text">Medium</em>
</button>
```

**Sin especificar tamaño (default a md):**
```html
<button class="eva-3-btn-ghost -primary">
  <em class="btn-text">Medium (por defecto)</em>
</button>
```

##### Large (-lg)
Tamaño grande (opcional).

**CSS Class:** `.-lg`

**Especificaciones:**
- Height: 48px
- Padding: 16px 24px
- Font Size: 16px

```html
<button class="eva-3-btn-ghost -lg -primary">
  <em class="btn-text">Large</em>
</button>
```

**Nota**: El tamaño es opcional. Si no se especifica, el botón tomará el tamaño `md` por defecto. Solo se soportan los tamaños `md` y `lg`.

#### Estados

##### Default
Estado normal con fondo transparente y borde de color.

```html
<button class="eva-3-btn-ghost -lg -primary">
  <em class="btn-text">Default State</em>
</button>
```

##### Hover
Al hacer hover, el fondo se llena con el mismo color y el texto se vuelve blanco.

**Comportamiento:**
- Background: Color del borde
- Text Color: #ffffff
- Transform: translateY(-1px)
- Shadow: 0 4px 12px rgba(color, 0.2)

##### Disabled (-disabled)
Botón deshabilitado con opacidad reducida.

**CSS Class:** `.-disabled`
**HTML Attribute:** `disabled`

```html
<button class="eva-3-btn-ghost -lg -primary -disabled" disabled>
  <em class="btn-text">Disabled</em>
</button>
```

#### Características Especiales

##### Botón con Ícono
El ícono puede estar al inicio del texto.

**CSS Class:** `.btn-icon`

```html
<button class="eva-3-btn-ghost -lg -primary">
  <i class="eva-3-icon-edit btn-icon"></i>
  <em class="btn-text">Edit</em>
</button>
```

##### Botón con Ícono al Final

```html
<button class="eva-3-btn-ghost -lg -primary">
  <em class="btn-text">Continuar</em>
  <i class="eva-3-icon-chevron-right btn-icon"></i>
</button>
```

#### CSS Classes

##### Clases Principales

- **Base**: `.eva-3-btn-ghost` - Clase principal del botón ghost

##### Clases de Tamaño

- `.-sm` - Tamaño pequeño
- `.-md` - Tamaño mediano (por defecto si no se especifica)
- `.-lg` - Tamaño grande

##### Clases de Variante

- `.-primary` - Variante primaria
- `.-secondary` - Variante secundaria

##### Clases de Estado

- `.-disabled` - Estado deshabilitado

##### Clases de Elementos
##### Clases de Tamaño

- `.-md` - Tamaño mediano (por defecto si no se especifica)
- `.-lg` - Tamaño grande

##### Clases de Variante

**Primary:**
- `.btn-text` - Texto del botón
- `.btn-icon` - Ícono del botón

#### Atributos HTML con Ícono

```html
<button class="eva-3-btn-ghost -lg -primary">
  <i class="eva-3-icon-save btn-icon"></i>
  <em class="btn-text">Guardar borrador</em>
</button>
```

##### Ghost Secondary Deshabilitado

```html
<button class="eva-3-btn-ghost -md -secondary -disabled" disabled>
  <em class="btn-text">No disponible</em>
</button>
```

##### Ghost Small con Ícono

```html
<button class="eva-3-btn-ghost -sm -primary">
  <i class="eva-3-icon-edit btn-icon"></i>
  <em class="btn-text">Editar</em>
</button>
```

##### Ghost Secondary Deshabilitado

```html
<button class="eva-3-btn-ghost -md -secondary -disabled" disabled>
  <em class="btn-text">No disponible</em>
</button>
```

##### Ghost en Card Headera un peso visual más ligero
- Ideal para botones de cancelar, reset o acciones alternativas
- No usar como llamado a la acción principal (CTA)
- Funciona bien en headers de cards o toolbars
- Usar cuando se quiere mantener el diseño limpio y minimalista
- Combinar con botones sólidos para establecer jerarquía visual

##### Cuándo NO usar Ghost Buttons

- Como botón principal en formularios importantes
- En fondos donde el borde no tenga suficiente contraste
- Para acciones críticas que requieren máxima visibilidad
- En contextos donde se necesita máxima atención del usuario

#### Accesibilidad

Para este componente es recomendable utilizar las siguientes etiquetas:

- **aria-role**: Definir el rol del botón
- **aria-disabled**: Indicar si el botón está deshabilitado
- **aria-label**: Proporcionar etiquetas descriptivas para botones con solo ícono

##### Accessibility Guidelines

- Siempre incluir texto significativo en el elemento `btn-text`
- Asegurar suficiente contraste entre el borde y el fondo (mínimo 3:1 para WCAG AA)
- Asegurar suficiente contraste de texto (mínimo 4.5:1 para WCAG AA)
- Soporte para navegación por teclado
- El estado hover debe ser visible incluso sin color
- Usar `aria-disabled` cuando el botón esté deshabilitado
- Proporcionar `aria-label` para botones con solo ícono

#### Diferencias con Button Regular

| Característica | Button Regular | Button Ghost |
|----------------|----------------|--------------|
| Fondo | Sólido de color | Transparente |
| Borde | Sin borde visible | Borde de 1px |
| Peso visual | Alto | Bajo |
| Uso principal | Acciones primarias | Acciones secundarias/terciarias |
| Hover | Darkening del fondo | Relleno con color |
| Jerarquía | Alta | Media-Baja |

### React

#### Descripción
Componente React para botón ghost de EVA UI.

#### Estructura del componente

```jsx
<ButtonGhost
  size="lg"
  variant="darken"
  disabled={false}
  loading={false}
  onClick={handleClick}
>
  Texto del botón
</ButtonGhost>
```

---

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'md' \| 'lg'` | **requerido** | Tamaño del botón ghost. |
| `variant` | `'' \| 'darken' \| 'lighten' \| 'white-loyalty'` | **requerido** | Variante visual del ghost. |
| `disabled` | `boolean` | `false` | Estado deshabilitado. |
| `loading` | `boolean` | `false` | Estado de carga. |
| `className` | `string` | `''` | Clase adicional. |
| `children` | `string` | `'Ver Detalle'` | Texto del botón. |
| `onClick` | `function` | `undefined` | Handler de click. |
| `next` | `boolean` | `false` | Muestra ícono “siguiente”. |
| `icon` | `string \| boolean` | `false` | Ícono junto al texto. |
| `iconOnly` | `boolean` | `false` | Botón circular solo con ícono. |
| `href` | `string` | `undefined` | Si existe y no hay `onClick`, renderiza `<a>`. |
| `inputId` | `string` | `undefined` | ID del input dentro de DottedArea (si aplica). |

> **Hereda de `ButtonBase`:** soporta props como `href` y `loadingText` vía `...rest`.

> **Defaults internos de `ButtonBase`:** `size='lg'`, `variant='primary'`, `loadingText='Cargando'`, `btnType='default'`.

---

#### Ejemplos

##### Tamaños

Estos son los tamaños disponibles para los buttons ghost. Con solo aplicar alguna de las props `size="md"` o `size="lg"`.

```jsx
<ButtonGhost size="lg">
  Botón Large
</ButtonGhost>
```

```jsx
<ButtonGhost size="md">
  Botón Medium
</ButtonGhost>
```

---

##### Variantes de color

Los botones ghost aplican principalmente sobre color aunque también se pueden usar sobre gris o blanco como un tercer nivel de lectura. Se usa la variable “Light” o “Dark” para garantizar la legibilidad/contraste con relación a background.

```jsx
<ButtonGhost size="lg" variant="lighten">
  Botón claro
</ButtonGhost>
```

```jsx
<ButtonGhost size="lg" variant="darken">
  Botón oscuro
</ButtonGhost>
```

```jsx
<ButtonGhost size="lg" variant="white-loyalty">
  Botón blanco de loyalty
</ButtonGhost>
```

---

##### Variante deshabilitada

Los botones ghost también pueden deshabilitarse usando `disabled`.

```jsx
<ButtonGhost size="lg" disabled>
  Botón deshabilitado
</ButtonGhost>
```

---

##### Variante cargando

Los botones ghost también pueden estar en estado cargando usando `loading`.

```jsx
<ButtonGhost size="lg" loading>
  Botón cargando
</ButtonGhost>
```

---

##### Botones con ícono

Al incorporar un ícono al botón, se generan variaciones en el padding para ajustar visualmente el elemento.

```jsx
<ButtonGhost size="lg" icon="favorite">
  Botón con icono
</ButtonGhost>
```

```jsx
<ButtonGhost next size="lg">
  Botón con icono
</ButtonGhost>
```

---

##### Ícono solo (iconOnly)

Nueva variante botón circular: se agregó la posibilidad de utilizar botones ghost circulares con un solo ícono.

```jsx
<ButtonGhost size="md" iconOnly variant="darken" icon="search" />
```

```jsx
<ButtonGhost size="md" iconOnly variant="darken" icon="edit" />
```

---

## Button Social

### HTML

#### Descripción
Botón para acciones sociales (login/share) con variantes por marca (Google, Facebook, Twitter/X). Usa clases `eva-3-btn` con modificadores.

#### Estructura HTML

```html
<button class="eva-3-btn -lg -google">
  <i class="eva-3-icon-social-google btn-icon"></i>
  <em class="btn-text">Ingresa con Google</em>
</button>
```

- `-lg` o `-md` para tamaño.
- `-google`, `-facebook`, `-twitter`/`-x` para variante.
- `-disable` para deshabilitado (también usar atributo `disabled`).
- `-loading` para estado de carga (oculta texto y muestra `btn-status`).

#### Variantes (marca)

```html
<button class="eva-3-btn -lg -facebook">
  <i class="eva-3-icon-social-facebook btn-icon"></i>
  <em class="btn-text">Ingresa con Facebook</em>
</button>

<button class="eva-3-btn -lg -twitter">
  <i class="eva-3-icon-social-twitter btn-icon"></i>
  <em class="btn-text">Ingresa con Twitter</em>
</button>

<button class="eva-3-btn -lg -google">
  <i class="eva-3-icon-social-google btn-icon"></i>
  <em class="btn-text">Ingresa con Google</em>
</button>
```

> Íconos: `eva-3-icon-social-facebook`, `...-google`, `...-twitter`.

#### Tamaños

- `-lg` (grande)
- `-md` (mediano)

```html
<button class="eva-3-btn -lg -google">
  <em class="btn-text">Botón Large</em>
</button>

<button class="eva-3-btn -md -google">
  <em class="btn-text">Botón Medium</em>
</button>
```

#### Estados

- **Loading**: `-loading` (texto oculto, `btn-status` visible si se incluye).
- **Disabled**: `-disable` + `disabled`.

```html
<button class="eva-3-btn -lg -google -loading" disabled>
  <span class="btn-status">Cargando</span>
</button>

<button class="eva-3-btn -lg -google -disable" disabled>
  <em class="btn-text">Botón Medium</em>
</button>
```

#### Notas de estilo (referencia SCSS)

- Base social (`-facebook`, `-gmail/-google`, `-twitter/-x`):
  - Borde 1px `var(--color-neutral-800)`, fondo transparente, texto `var(--color-neutral-800)`.
  - Hover/active: fondo `var(--color-neutral-100)`.
  - Loading/disable: borde `var(--color-neutral-400)`, ícono/texto `var(--color-neutral-400)`.
- Íconos por marca:
  - Facebook: `#337FFF`.
  - Google: `#E94335`.
  - Twitter/X: `var(--color-neutral-800)`.

#### Accesibilidad

- Usa `aria-disabled` cuando corresponda, y `aria-label`/`title` si el texto no es suficientemente descriptivo.
- Mantén contraste adecuado para variantes disabled/loading.

### React

#### Descripción
Botón para autenticación/acciones sociales. Variantes por marca y tamaños `md`/`lg`. Se expone como `ButtonSocial` y usa la clase pública `eva-3-btn` de EVA UI.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'md' \| 'lg'` | `'lg'` | Tamaño del botón. |
| `variant` | `'google' \| 'facebook' \| 'x' \| 'twitter'` | `'google'` | Variante social. `facebook` usa ícono `facebook-filled`. |
| `disabled` | `boolean` | `false` | Estado deshabilitado (`-disable` + `disabled`). |
| `loading` | `boolean` | `false` | Estado de carga (`-loading`). |
| `className` | `string` | `''` | Clases adicionales. |
| `onClick` | `function` | `undefined` | Handler de click. |
| `children` | `ReactNode` | `Ingresa con {capitalize(variant)}` | Texto del botón. |

#### Estructura renderizada

```jsx
<ButtonSocial
  className={`${className} ${disabled ? '-disable' : ''}`}
  size={size}
  variant={variant}
  disabled={disabled}
  loading={loading}
  icon={`social-${variant === 'facebook' ? 'facebook-filled' : variant}`}
  {...rest}
>
  {children || `Ingresa con ${capitalize(variant)}`}
</ButtonSocial>
```

#### Ejemplos

##### Variantes sociales
```jsx
<ButtonSocial size="lg" variant="facebook">Iniciar sesión con facebook</ButtonSocial>
<ButtonSocial size="lg" variant="twitter">Iniciar sesión con twitter</ButtonSocial>
<ButtonSocial size="lg" variant="google">Iniciar sesión con google</ButtonSocial>
```

##### Tamaños
```jsx
<ButtonSocial size="lg" variant="google">Botón Large</ButtonSocial>
<ButtonSocial size="md" variant="google">Botón Medium</ButtonSocial>
```

##### Loading
```jsx
<ButtonSocial size="lg" variant="google" loading>
  Botón Medium
</ButtonSocial>
```

##### Disabled
```jsx
<ButtonSocial size="lg" variant="google" disabled>
  Botón Medium
</ButtonSocial>
```

#### Notas de estilo (referencia SCSS)

- Base social (`-facebook`, `-google`, `-twitter`/`-x`): borde 1px y texto `var(--color-neutral-800)`, fondo transparente.
- Hover/active: fondo `var(--color-neutral-100)`.
- Loading/disable: borde `var(--color-neutral-400)`, ícono/texto `var(--color-neutral-400)`.
- Íconos: facebook `#337FFF`, google `#E94335`, twitter/x `var(--color-neutral-800)`.

#### Accesibilidad

- Usa `aria-disabled` cuando corresponda.
- Define `aria-label`/`title` si el texto cambia o es dinámico.
- Mantén foco visible; el `ButtonBase` gestiona estados `disabled`/`loading`.

---

## Card

### HTML

#### Descripción
Módulo rectangular con esquinas redondeadas para presentar información de forma modular. Puede incluir sombras (utility `shadow`) y padding (utility `positioning`).

#### Estructura HTML

```html
<div class="eva-3-card [clases-adicionales]" tabindex="0">
  <!-- contenido heterogéneo -->
  Contenido
</div>
```

- Clase base: `eva-3-card`.
- Opcional: utilidades de sombra (`shadow`) y padding (`positioning`).
- `tabindex="0"` permite foco y `focus-visible` aplica outline accesible.

#### Sombras (usa utilidad shadow)

- `-shadow-line` (line): estado default.
- `-shadow-line-hover`: muestra sombra en hover.
- `-shadow-static`: para elementos por encima de otros.
- `-shadow-static-hover`: sombra en hover.

Ejemplos:
```html
<div class="eva-3-card -shadow-line -eva-3-p-md">Card con line shadow</div>
<div class="eva-3-card -shadow-line-hover -eva-3-p-md">Card con line-hover shadow</div>
<div class="eva-3-card -shadow-static -eva-3-p-md">Card con static shadow</div>
<div class="eva-3-card -shadow-static-hover -eva-3-p-md">Card con static-hover shadow</div>
```

#### Padding (usa utilidad positioning)

Agrega padding con clases de posicionamiento, por ejemplo:
```html
<div class="eva-3-card -eva-3-p-md">Contenido con padding md</div>
```

#### Notas de estilo (referencia SCSS)

- `box-sizing: border-box`, `border-radius: $spacing-2`, `background: var(--color-white)`.
- `:focus-visible` aplica mixin `eva-focus` (outline accesible).

#### Ejemplos rápidos

```html
<div class="eva-3-card -shadow-line -eva-3-p-md">Ejemplo de Card</div>
```

### React

#### Descripción
Contenedor rectangular con esquinas redondeadas. Soporta utilidades de sombra (`shadow`) y padding (`positioning`) a través de clases. Expone `className` y `children`.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | `string` | `''` | Clases adicionales (incluye sombras/padding utilitarios). |
| `children` | `ReactNode` | `<p style={{ lineHeight:'300px', width:'290px', textAlign:'center' }}>Contenido</p>` | Contenido a renderizar. |

#### Estructura renderizada

```jsx
<div className={`eva-3-card ${className}`} tabIndex="0">
  {children}
</div>
```

#### Ejemplos

##### Con shadow line y padding md
```jsx
<Card className="-shadow-line -eva-3-p-md">
  Ejemplo de Card con line shadow
</Card>
```

##### Con shadow lineHover
```jsx
<Card className="-shadow-line-hover -eva-3-p-md">
  Ejemplo de Card con line-hover shadow
</Card>
```

##### Con shadow static
```jsx
<Card className="-shadow-static -eva-3-p-md">
  Ejemplo de Card con static shadow
</Card>
```

##### Con shadow staticHover
```jsx
<Card className="-shadow-static-hover -eva-3-p-md">
  Ejemplo de Card con static-hover shadow
</Card>
```

#### Notas de estilo (referencia)

- Clase base `eva-3-card`: `box-sizing: border-box`, `border-radius: $spacing-2`, `background: var(--color-white)`.
- `:focus-visible` aplica outline accesible (`eva-focus`).
- Las sombras y paddings se aplican vía utilidades (`shadow`, `positioning`).

#### Accesibilidad

- Lleva `tabIndex="0"` para foco navegable; `focus-visible` aplica outline.
- Si el contenido es interactivo, asegurar orden de tab correcto dentro de la card.

---

## Checkbox

### HTML

#### Descripción
Casilla de selección binaria con soporte para estado inválido, deshabilitado, variante clara (`-lighten`) y estado parcial/indeterminado. Integra opcionalmente un `label-form` de EVA.

#### Estructura HTML

```html
<span class="eva-3-checkbox [-lg|-md] [-invalid] [-lighten] [-no-border] [clases-adicionales]">
  <label class="checkbox-label [eva-3-label-form]" for="checkbox-id">
    <input
      id="checkbox-id"
      class="checkbox-tag"
      type="checkbox"
      disabled
      aria-checked="false"  <!-- true / mixed -->
    />
    <i class="checkbox-check"></i>
    Texto del label
  </label>
</span>
```

- Clase base: `eva-3-checkbox`.
- Modificadores: `-md` (default), `-lg`, `-invalid`, `-lighten`, `-no-border` (skin sin borde).
- `checkbox-tag` es el `<input type="checkbox">` oculto visualmente (opacity 0) pero accesible.
- `checkbox-check` pinta el contenedor del ícono de marca.
- Para usar `label-form`, agrega `eva-3-label-form` al `label`.

#### Tamaños

- Default: `-md` (si no se especifica `size`).
- Opción: `-lg`.

```html
<span class="eva-3-checkbox -md">
  <label class="checkbox-label" for="cb-md">
    <input id="cb-md" class="checkbox-tag" type="checkbox" />
    <i class="checkbox-check"></i>
    Mediano (default)
  </label>
</span>

<span class="eva-3-checkbox -lg">
  <label class="checkbox-label" for="cb-lg">
    <input id="cb-lg" class="checkbox-tag" type="checkbox" />
    <i class="checkbox-check"></i>
    Grande
  </label>
</span>
```

#### Estados

- **Default**: sin modificadores.
- **Disabled**: atributo `disabled` en el `input`.
- **Invalid**: clase `-invalid` en el contenedor.
- **Lighten**: clase `-lighten` para fondos brand primary (borde y foco claros).
- **Parcial / Indeterminado**: aplicar propiedad `indeterminate=true` al `input` vía JS y usar ícono "minus".

```html
<!-- Disabled -->
<span class="eva-3-checkbox">
  <label class="checkbox-label" for="cb-disabled">
    <input id="cb-disabled" class="checkbox-tag" type="checkbox" disabled />
    <i class="checkbox-check"></i>
    Deshabilitado
  </label>
</span>

<!-- Invalid -->
<span class="eva-3-checkbox -invalid">
  <label class="checkbox-label" for="cb-invalid">
    <input id="cb-invalid" class="checkbox-tag" type="checkbox" />
    <i class="checkbox-check"></i>
    Inválido
  </label>
</span>

<!-- Lighten -->
<span class="eva-3-checkbox -lighten">
  <label class="checkbox-label" for="cb-lighten">
    <input id="cb-lighten" class="checkbox-tag" type="checkbox" />
    <i class="checkbox-check"></i>
    Lighten
  </label>
</span>

<!-- Parcial / indeterminate -->
<span class="eva-3-checkbox">
  <label class="checkbox-label" for="cb-partial">
    <input id="cb-partial" class="checkbox-tag" type="checkbox" />
    <i class="checkbox-check"></i>
    Parcial
  </label>
</span>
<script>
  const cb = document.getElementById('cb-partial');
  cb.indeterminate = true; // estado parcial
</script>
```

#### Uso con Label Form

Para integrar un `label-form` de EVA, agrega la clase `eva-3-label-form` al `label` y mantén el atributo `for` apuntando al `id` del input.

```html
<span class="eva-3-checkbox">
  <label class="checkbox-label eva-3-label-form" for="cb-label-form">
    <input id="cb-label-form" class="checkbox-tag" type="checkbox" />
    <i class="checkbox-check"></i>
    Checkbox con label form
  </label>
</span>
```

#### Notas de estilo (SCSS)

- `checkbox-check`: borde `1px` neutral, fondo blanco; ícono cambia a brand primary en `:checked`.
- `:focus-visible` aplica mixin `eva-focus` en el contenedor del check.
- `-lighten`: bordes transparentes y foco claro; en `checked` usa fondo blanco e ícono brand.
- `-invalid`: borde/error color; en `-lighten.-invalid` mantiene fondo blanco.
- `-no-border`: elimina borde del `checkbox-check`.
- `-md`: reduce tamaño del check a `16px` y tipografía a `10px`.

#### Accesibilidad

- Usa `id` en el `input` y `for` en el `label` (asociación clic/lectores de pantalla).
- `tabindex` lo gestiona el propio `input`; `:focus-visible` muestra outline accesible.
- Para estado parcial, establece `input.indeterminate = true` y `aria-checked="mixed"`.

#### Ejemplo rápido

```html
<span class="eva-3-checkbox -lg -lighten">
  <label class="checkbox-label" for="cb-ejemplo">
    <input id="cb-ejemplo" class="checkbox-tag" type="checkbox" />
    <i class="checkbox-check"></i>
    Acepto términos
  </label>
</span>
```

### React

#### Descripción
Casilla de verificación controlada/no controlada con estados de error, deshabilitado, variante clara (`lighten`) y soporte visual para estado parcial/indeterminado. Acepta integrar `label-form` de EVA.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `id` | `string` | — | **Requerido.** `id` para asociar el `label` y manipular el estado `indeterminate`. |
| `label` | `string` | `''` | Texto a mostrar junto al check. |
| `labelForm` | `bool` | `false` | Si es `true`, agrega clase `eva-3-label-form` al label. |
| `size` | `'md' \| 'lg'` | `'md'` | Tamaño del check. `md` es el default; `lg` agranda el check. |
| `invalid` | `bool` | `false` | Muestra estado de error con borde color error. |
| `disabled` | `bool` | `false` | Deshabilita la interacción. |
| `partial` | `bool` | `false` | Muestra ícono de estado parcial (usa icono `minus`). No setea `indeterminate` automáticamente. |
| `indeterminate` | `bool` | `undefined` | Alterna el ícono a parcial. Para el estado real, setear `input.indeterminate = true` vía JS. |
| `lighten` | `bool` | `false` | Variante para fondos brand primary (bordes claros / foco claro). |
| `className` | `string` | `''` | Clases adicionales (p.ej. `-invalid`, `-lighten`). |
| `checked` | `bool` | — | Controlado. Requiere `onChange`. |
| `defaultChecked` | `bool` | — | No controlado inicial. |
| `onChange`, `onBlur`, `onClick`, `onMouseDown` | `func` | — | Listeners del `input` nativo. |

#### Estructura renderizada

```jsx
<span className={`eva-3-checkbox ${classes} ${className}`}>
  <label className={`checkbox-label ${labelForm ? 'eva-3-label-form' : ''}`} htmlFor={id}>
    <input id={id} className="checkbox-tag" type="checkbox" {...rest} />
    <Icon icon={(partial || indeterminate) ? 'minus' : 'checkmark'} className="checkbox-check" marginRight="md" />
    {label}
  </label>
</span>
```

- `classes` incluye `-md` o `-lg`, `-invalid`, `-lighten` según props.
- El `input` controla foco y accesibilidad; el ícono cambia entre `checkmark` y `minus`.

#### Ejemplos

##### Default (md)
```jsx
<Checkbox id="cb-default" label="Default" />
```

##### Tamaño grande
```jsx
<Checkbox id="cb-lg" size="lg" label="Grande" />
```

##### Inválido
```jsx
<Checkbox id="cb-invalid" invalid label="Inválido" />
```

##### Lighten (sobre fondo brand)
```jsx
<div style={{ background: 'var(--brand-primary-3)', padding: 16 }}>
  <Checkbox id="cb-lighten" size="lg" lighten label="Lighten" />
</div>
```

##### Disabled checked
```jsx
<Checkbox id="cb-disabled" size="lg" disabled checked label="Deshabilitado y checkeado" />
```

##### Parcial / indeterminate (visual + propiedad)
```jsx
import { useEffect } from 'react';

function CheckboxIndeterminate() {
  useEffect(() => {
    const input = document.getElementById('cb-indeterminate');
    if (input) {
      input.indeterminate = true;
      input.setAttribute('aria-checked', 'mixed');
    }
  }, []);

  return (
    <Checkbox
      id="cb-indeterminate"
      partial
      label="Estado parcial"
      defaultChecked
    />
  );
}
```

##### Con label-form
```jsx
<Checkbox id="cb-label-form" labelForm label="Checkbox con label form" />
```

#### Accesibilidad

- `id` es obligatorio y debe coincidir con `htmlFor` del label.
- El `input` conserva navegación por teclado (`Space`/`Enter`); `:focus-visible` aplica outline accesible.
- Para estado parcial real, setear `input.indeterminate = true` y `aria-checked="mixed"`.
- Usa `disabled` nativo para estados deshabilitados.

---

## Code Validation

### HTML

#### Descripción
Molécula para ingresar códigos de verificación en 6 celdas. Usa `Input` y `ValidationInline` para presentar inputs de un carácter, mensajes de error y estado deshabilitado.

#### Estructura HTML

```html
<div class="eva-3-code-validation [-invalid] [clases-adicionales]">
  <div class="eva-3-validation-inline [-invalid]">
    <div class="code-validation-input">
      <div class="code-validation-cell">
        <div class="eva-3-input -lg">
          <input id="cv-1" class="input-tag" type="text" maxlength="1" placeholder="A" aria-label="Código 1" />
        </div>
      </div>
      <!-- repetir 6 celdas en total -->
    </div>
    <p class="validation-msg">Descripcion del error</p>
  </div>
</div>
```

- Clase base: `eva-3-code-validation`.
- Interno: `code-validation-input` (contenedor flex) y `code-validation-cell` (wrapper de cada `Input`).
- Cada celda usa `Input` (clase `eva-3-input`) con `maxLength="1"`, placeholder autogenerado (`A`, `B`, `C`, `1`, `2`, `3` si no se provee).
- Mensaje de error se muestra dentro de `ValidationInline` (`validation-msg`).

#### Tamaños

El tamaño se define en el contenedor y se propaga a cada `Input`.

- Default: `-lg` (si no se pasa tamaño).
- Opción: `-md`.

```html
<!-- Tamaño md -->
<div class="eva-3-code-validation">
  <div class="code-validation-input">
    <div class="code-validation-cell">
      <div class="eva-3-input -md">
        <input id="cv-md-1" class="input-tag" type="text" maxlength="1" placeholder="A" />
      </div>
    </div>
    <!-- ... 5 celdas más ... -->
  </div>
</div>
```

#### Estados

- **Inválido**: agregar `-invalid` al contenedor (y a `eva-3-validation-inline`), muestra mensaje y bordes de error.
- **Deshabilitado**: `disabled` en cada `input-tag` (prop `disabled` en `CodeValidation`).

```html
<!-- Inválido con mensaje -->
<div class="eva-3-code-validation -invalid">
  <div class="eva-3-validation-inline -invalid">
    <div class="code-validation-input">
      <!-- 6 celdas -->
    </div>
    <p class="validation-msg">Custom error text</p>
  </div>
</div>

<!-- Deshabilitado -->
<div class="eva-3-code-validation">
  <div class="code-validation-input">
    <div class="code-validation-cell">
      <div class="eva-3-input -lg">
        <input id="cv-disabled-1" class="input-tag" type="text" maxlength="1" placeholder="A" disabled />
      </div>
    </div>
    <!-- ... 5 celdas más ... -->
  </div>
</div>
```

#### Notas de estilo (SCSS)

- `code-validation-input` usa `display: flex`.
- Cada `code-validation-cell` tiene ancho fijo (`40px` mobile, `48px` >= medium) y separación por `margin-left`.
- Se sobrescriben estilos de `Input` para centrar texto y remover padding horizontal en `input-tag`.

#### Accesibilidad

- Usa `id` único por celda; `maxLength=1` limita la entrada a un carácter.
- El mensaje de error queda asociado visualmente; combinar con `aria-live` si se necesita anuncio de errores (via `ValidationInline`).
- El atributo `disabled` en los inputs bloquea foco/interacción.

#### Ejemplo rápido

```html
<div class="eva-3-code-validation -invalid">
  <div class="eva-3-validation-inline -invalid">
    <div class="code-validation-input">
      <div class="code-validation-cell"><div class="eva-3-input -lg"><input id="cv1" class="input-tag" type="text" maxlength="1" placeholder="A" /></div></div>
      <div class="code-validation-cell"><div class="eva-3-input -lg"><input id="cv2" class="input-tag" type="text" maxlength="1" placeholder="B" /></div></div>
      <div class="code-validation-cell"><div class="eva-3-input -lg"><input id="cv3" class="input-tag" type="text" maxlength="1" placeholder="C" /></div></div>
      <div class="code-validation-cell"><div class="eva-3-input -lg"><input id="cv4" class="input-tag" type="text" maxlength="1" placeholder="1" /></div></div>
      <div class="code-validation-cell"><div class="eva-3-input -lg"><input id="cv5" class="input-tag" type="text" maxlength="1" placeholder="2" /></div></div>
      <div class="code-validation-cell"><div class="eva-3-input -lg"><input id="cv6" class="input-tag" type="text" maxlength="1" placeholder="3" /></div></div>
    </div>
    <p class="validation-msg">Código inválido</p>
  </div>
</div>
```

### React

#### Descripción
Molécula de 6 celdas para ingresar códigos de verificación. Usa `Input` (un carácter por celda) y muestra mensajes de error vía `ValidationInline`. Soporta tamaño `md/lg`, estado inválido y deshabilitado.

#### Props (CodeValidation)

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | `string` | `''` | Clases adicionales para el contenedor `eva-3-code-validation`. |
| `size` | `'lg' \| 'md'` | `'lg'` | Tamaño propagado a cada `Input` interno. |
| `invalid` | `bool` | `false` | Muestra estado de error en contenedor e `InlineValidation`. |
| `disabled` | `bool` | `false` | Deshabilita todos los inputs. |
| `errorText` | `string` | `'Descripcion del error'` | Texto a mostrar en `ValidationInline`. |
| `children` | `CodeValidation.Cell[]` (6) | 6 celdas autogeneradas | Deben ser exactamente 6 elementos `<CodeValidation.Cell />`. Si no se proveen, se generan 6 con placeholders `A B C 1 2 3`. |

#### Props (CodeValidation.Cell)

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `inputId` | `string` | — | **Requerido.** `id` del input interno. |
| `placeholder` | `string` | `A/B/C/1/2/3` secuencial | Placeholder de la celda (un carácter). |
| `disabled` | `bool` | `false` | Se sobreescribe si el contenedor pasa `disabled`. |
| `onChange` | `func` | — | Handler del `input` nativo. |
| `...rest` | — | — | Se propaga al `Input` (ej. `value`, `onBlur`, `onFocus`). |

#### Estructura renderizada

```jsx
<div className={`eva-3-code-validation ${className} ${classes}`}>
  <ValidationInline invalid={invalid} message={errorText}>
    <div className="code-validation-input">
      {children.map((child, i) => React.cloneElement(child, {
        ...child.props,
        size,
        disabled,
        key: placeHolders[i],
        placeholder: child.props.placeholder || placeHolders[i],
      }))}
    </div>
  </ValidationInline>
</div>
```

- `classes` agrega `-invalid` cuando `invalid=true`.
- `placeHolders`: `['A','B','C','1','2','3']`.
- Cada celda renderiza un `Input` con `maxLength={1}` y texto centrado.

#### Ejemplos

##### Básico (tamaño lg por defecto)
```jsx
<CodeValidation>
  <CodeValidation.Cell inputId="cv-1" />
  <CodeValidation.Cell inputId="cv-2" />
  <CodeValidation.Cell inputId="cv-3" />
  <CodeValidation.Cell inputId="cv-4" />
  <CodeValidation.Cell inputId="cv-5" />
  <CodeValidation.Cell inputId="cv-6" />
</CodeValidation>
```

##### Tamaño md
```jsx
<CodeValidation size="md">
  <CodeValidation.Cell inputId="cv-md-1" />
  <CodeValidation.Cell inputId="cv-md-2" />
  <CodeValidation.Cell inputId="cv-md-3" />
  <CodeValidation.Cell inputId="cv-md-4" />
  <CodeValidation.Cell inputId="cv-md-5" />
  <CodeValidation.Cell inputId="cv-md-6" />
</CodeValidation>
```

##### Inválido con mensaje custom
```jsx
<CodeValidation invalid errorText="Código inválido">
  <CodeValidation.Cell inputId="cv-inv-1" />
  <CodeValidation.Cell inputId="cv-inv-2" />
  <CodeValidation.Cell inputId="cv-inv-3" />
  <CodeValidation.Cell inputId="cv-inv-4" />
  <CodeValidation.Cell inputId="cv-inv-5" />
  <CodeValidation.Cell inputId="cv-inv-6" />
</CodeValidation>
```

##### Deshabilitado
```jsx
<CodeValidation disabled>
  <CodeValidation.Cell inputId="cv-dis-1" />
  <CodeValidation.Cell inputId="cv-dis-2" />
  <CodeValidation.Cell inputId="cv-dis-3" />
  <CodeValidation.Cell inputId="cv-dis-4" />
  <CodeValidation.Cell inputId="cv-dis-5" />
  <CodeValidation.Cell inputId="cv-dis-6" />
</CodeValidation>
```

##### Con placeholders y handlers personalizados
```jsx
<CodeValidation size="md" onChange={() => {}}>
  <CodeValidation.Cell inputId="cv-p-1" placeholder="X" />
  <CodeValidation.Cell inputId="cv-p-2" onChange={(e) => console.log(e.target.value)} />
  <CodeValidation.Cell inputId="cv-p-3" placeholder="Z" />
  <CodeValidation.Cell inputId="cv-p-4" />
  <CodeValidation.Cell inputId="cv-p-5" />
  <CodeValidation.Cell inputId="cv-p-6" />
</CodeValidation>
```

#### Accesibilidad

- Cada celda requiere `id` único; `Input` maneja asociación con label interno (label vacío por defecto).
- `maxLength={1}` limita a un carácter; considerar manejo de focus/auto-advance en la lógica de negocio si se desea.
- `ValidationInline` puede anunciar errores; use `aria-live` en su implementación si se necesita feedback audible.
- `disabled` nativo bloquea foco e interacción.

---

## Color Block

### HTML

#### Descripción
El Color Block es un componente visual de énfasis que introduce un fondo de color contrastante para destacar contenido relevante dentro de una pantalla. Funciona como una "superficie secundaria" que convive con cards, textos e imágenes. Define un header con título y descripción, y un carousel horizontal de items custom; los items son provistos por el equipo consumidor.

#### Estructura HTML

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

#### Variantes de color (`-accent-1` a `-accent-4`)

| Clase | Variable CSS | Descripción |
|-------|-------------|-------------|
| `-accent-1` | `var(--accent-primary-500)` | Variante por defecto |
| `-accent-2` | `var(--accent-secondary-500)` | Acento secundario |
| `-accent-3` | `var(--brand-tertiary-4)` | Acento terciario de marca |
| `-accent-4` | `var(--brand-primary-4)` | Acento primario de marca |

```html
<!-- accent-1 -->
<div class="eva-3-color-block -accent-1">
  <div class="color-block-header">
    <div class="color-block-title">Promociones destacadas</div>
    <div class="color-block-description">Deslizá para ver más opciones.</div>
  </div>
  <div class="color-block-carousel">
    <div class="color-block-carousel-item">
      <div class="eva-3-card">Hotel Etoile Maillot — Tokyo, Japón</div>
    </div>
  </div>
</div>

<!-- accent-2 -->
<div class="eva-3-color-block -accent-2">...</div>

<!-- accent-3 -->
<div class="eva-3-color-block -accent-3">...</div>

<!-- accent-4 -->
<div class="eva-3-color-block -accent-4">...</div>
```

#### Variante contained (`-contained`)
El pseudo-elemento `:before` (fondo) ocupa el 100% de la altura en lugar del 70% por defecto.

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

#### Sin radio de borde (`-no-radius`)
Elimina el `border-radius` del fondo. Usar cuando el componente está adosado a los bordes de la pantalla.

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

#### Clases de elementos internos

| Clase | Descripción |
|-------|-------------|
| `.color-block-header` | Contenedor del título y descripción (padding, color blanco) |
| `.color-block-title` | Título del bloque (estilo `h3`, color blanco) |
| `.color-block-description` | Descripción del bloque (estilo `body-2`) |
| `.color-block-carousel` | Scroll horizontal con `scroll-snap` |
| `.color-block-carousel-item` | Wrapper de cada item (ocupa el ancho disponible menos padding) |

---

### React

#### Descripción
Componente React de énfasis visual. Envuelve automáticamente cada `children` en `.color-block-carousel-item`, generando el carousel. La prop `description` acepta texto plano o nodos React.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | `'accent-1' \| 'accent-2' \| 'accent-3' \| 'accent-4'` | **requerido** | Variante de color del fondo |
| `title` | `string` | `''` | Título del header |
| `description` | `string \| ReactNode` | `''` | Descripción del header |
| `noRadius` | `boolean` | `false` | Elimina el `border-radius` del fondo |
| `contained` | `boolean` | `false` | El fondo ocupa el 100% de la altura |
| `className` | `string` | `''` | Clases CSS adicionales |
| `children` | `ReactNode` | — | Items del carousel (uno por child directo) |

#### Import

```jsx
import { ColorBlock } from "@despegar/eva-react-components";
```

#### Ejemplos

**Uso básico**
```jsx
<ColorBlock
  variant="accent-1"
  title="Promociones destacadas"
  description="Deslizá para ver más opciones."
>
  <Card className="-revamp">Hotel Etoile Maillot</Card>
  <Card className="-revamp">Hotel Palace</Card>
</ColorBlock>
```

**Contained**
```jsx
<ColorBlock variant="accent-1" contained title="Promociones" description="Deslizá para ver más.">
  <Card className="-revamp">Hotel 1</Card>
  <Card className="-revamp">Hotel 2</Card>
  <Card className="-revamp">Hotel 3</Card>
</ColorBlock>
```

**Sin radio (full-bleed)**
```jsx
<ColorBlock variant="accent-2" contained noRadius title="Ofertas" description="Solo por hoy.">
  <Card className="-revamp">Vuelo a Miami</Card>
</ColorBlock>
```

**Description como ReactNode**
```jsx
<ColorBlock
  variant="accent-3"
  title="Ofertas exclusivas"
  description={<span>Solo para <strong>miembros Despegar</strong></span>}
>
  <Card className="-revamp">Paquete Especial Socios</Card>
</ColorBlock>
```

---

## Colours Component

### HTML

#### Descripción
La paleta de colores del design system EVA UI se encuentra disponible en variables de CSS3. Los colores están organizados en diferentes categorías para facilitar su uso y mantener la consistencia visual en todas las aplicaciones.

#### Categorías de Colores

Los colores que utilizamos son:

- **Colores corporativos** (Brand)
- **Colores de estado** (Info, Success, Warning, Error)
- **Colores neutrales** (Grises, Black, White)
- **Gradientes** (solo para fondos)

#### Variables CSS

##### Colores Corporativos (Brand)

Estos son 3: **primary**, **secondary** y **tertiary**; y sus variantes de tono (1-4).

###### Primary

```css
--brand-primary-1: #EBE5F5  /* Tono más claro */
--brand-primary-2: #A780FF
--brand-primary-3: #4300D2  /* Tono principal */
--brand-primary-4: #270570  /* Tono más oscuro */
```

**Ejemplo de uso:**
```css
.my-component {
  background-color: var(--brand-primary-3);
}
```

```css
.my-text {
  color: var(--brand-primary-3);
}
```

###### Secondary

```css
--brand-secondary-1: #FCE8E6  /* Tono más claro */
--brand-secondary-2: #F6AEA7
--brand-secondary-3: #E61A06  /* Tono principal */
--brand-secondary-4: #8A1004  /* Tono más oscuro */
```

**Ejemplo de uso:**
```css
.my-component {
  background-color: var(--brand-secondary-3);
}
```

###### Tertiary

```css
--brand-tertiary-1: #ECFDF9  /* Tono más claro */
--brand-tertiary-2: #CBF6EC
--brand-tertiary-3: #ADEDDD
--brand-tertiary-4: #62C1A3  /* Tono más oscuro */
```

**Ejemplo de uso:**
```css
.my-component {
  background-color: var(--brand-tertiary-4);
}
```

##### Colores de Estado

Estos son 4: **info**, **success**, **warning** y **error**; y sus variantes de tono (100, 300, 500, 900).

###### Info

```css
--color-info-100: #ECF4FE  /* Tono más claro */
--color-info-300: #C5DFFD
--color-info-500: #2D77CF  /* Tono principal */
--color-info-900: #19406E  /* Tono más oscuro */
```

**Ejemplo de uso:**
```css
.info-message {
  background-color: var(--color-info-100);
  color: var(--color-info-900);
}
```

###### Success

```css
--color-success-100: #E6FBFB  /* Tono más claro */
--color-success-300: #C9F0ED
--color-success-500: #028574  /* Tono principal */
--color-success-900: #01423A  /* Tono más oscuro */
```

**Ejemplo de uso:**
```css
.success-message {
  background-color: var(--color-success-100);
  color: var(--color-success-900);
}
```

###### Warning

```css
--color-warning-100: #FEF4E6  /* Tono más claro */
--color-warning-300: #FDDDB4
--color-warning-500: #AE6504  /* Tono principal */
--color-warning-900: #643902  /* Tono más oscuro */
```

**Ejemplo de uso:**
```css
.warning-message {
  background-color: var(--color-warning-100);
  color: var(--color-warning-900);
}
```

###### Error

```css
--color-error-100: #FEEDEC  /* Tono más claro */
--color-error-300: #FDCAC5
--color-error-500: #CB4032  /* Tono principal */
--color-error-900: #6E2119  /* Tono más oscuro */
```

**Ejemplo de uso:**
```css
.error-message {
  background-color: var(--color-error-100);
  color: var(--color-error-900);
}
```

##### Colores Neutrales (Grises)

Estos son: **black**, **white** y **neutrals** con sus variantes de tono (100-800).

```css
--color-black: #000000
--color-neutral-800: #323439  /* Más oscuro */
--color-neutral-700: #565A60
--color-neutral-600: #72777F
--color-neutral-400: #C0C4CC
--color-neutral-300: #DDE1E8
--color-neutral-200: #E9ECF1
--color-neutral-100: #F2F4F5  /* Más claro */
--color-white: #FFFFFF
```

**Ejemplo de uso:**
```css
.my-component {
  background-color: var(--color-neutral-100);
  color: var(--color-neutral-800);
  border: 1px solid var(--color-neutral-300);
}
```

##### Gradientes

Actualmente disponible: **gradient-primary-500-300**. La nomenclatura indica el color de inicio y final del gradiente.

**Importante:** Solo debe usarse para fondos.

```css
--gradient-primary-500-300: linear-gradient(335deg, var(--brand-primary-2) 18%, var(--brand-primary-3) 107%);
```

**Ejemplo de uso:**
```css
.my-component {
  background-image: var(--gradient-primary-500-300);
}
```

**Nota:** Es necesario utilizar `background-image` ya que se utiliza la propiedad `linear-gradient`.

#### Paleta Completa de Variables

##### Todas las Variables CSS3

```css
:root {
  /* Brand Colors */
  --brand-primary-1: #EBE5F5;
  --brand-primary-2: #A780FF;
  --brand-primary-3: #4300D2;
  --brand-primary-4: #270570;
  --brand-secondary-1: #FCE8E6;
  --brand-secondary-2: #F6AEA7;
  --brand-secondary-3: #E61A06;
  --brand-secondary-4: #8A1004;
  --brand-tertiary-1: #ECFDF9;
  --brand-tertiary-2: #CBF6EC;
  --brand-tertiary-3: #ADEDDD;
  --brand-tertiary-4: #62C1A3;
  
  /* Neutral Colors */
  --color-black: #000000;
  --color-neutral-100: #F2F4F5;
  --color-neutral-200: #E9ECF1;
  --color-neutral-300: #DDE1E8;
  --color-neutral-400: #C0C4CC;
  --color-neutral-600: #72777F;
  --color-neutral-700: #565A60;
  --color-neutral-800: #323439;
  --color-white: #FFFFFF;
  
  /* State Colors - Info */
  --color-info-100: #ECF4FE;
  --color-info-300: #C5DFFD;
  --color-info-500: #2D77CF;
  --color-info-900: #19406E;
  
  /* State Colors - Success */
  --color-success-100: #E6FBFB;
  --color-success-300: #C9F0ED;
  --color-success-500: #028574;
  --color-success-900: #01423A;
  
  /* State Colors - Warning */
  --color-warning-100: #FEF4E6;
  --color-warning-300: #FDDDB4;
  --color-warning-500: #AE6504;
  --color-warning-900: #643902;
  
  /* State Colors - Error */
  --color-error-100: #FEEDEC;
  --color-error-300: #FDCAC5;
  --color-error-500: #CB4032;
  --color-error-900: #6E2119;
  
  /* Gradients */
  --gradient-primary-500-300: linear-gradient(335deg, var(--brand-primary-2) 18%, var(--brand-primary-3) 107%);
}
```

#### Ejemplos de Uso

##### Componente con Brand Colors

```css
.hero-section {
  background-color: var(--brand-primary-3);
  color: var(--color-white);
}

.cta-button {
  background-color: var(--brand-secondary-3);
  color: var(--color-white);
}
```

##### Mensajes de Estado

```css
.alert-info {
  background-color: var(--color-info-100);
  border-left: 4px solid var(--color-info-500);
  color: var(--color-info-900);
}

.alert-success {
  background-color: var(--color-success-100);
  border-left: 4px solid var(--color-success-500);
  color: var(--color-success-900);
}

.alert-warning {
  background-color: var(--color-warning-100);
  border-left: 4px solid var(--color-warning-500);
  color: var(--color-warning-900);
}

.alert-error {
  background-color: var(--color-error-100);
  border-left: 4px solid var(--color-error-500);
  color: var(--color-error-900);
}
```

##### Uso de Neutrales

```css
.card {
  background-color: var(--color-white);
  border: 1px solid var(--color-neutral-300);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.text-primary {
  color: var(--color-neutral-800);
}

.text-secondary {
  color: var(--color-neutral-600);
}

.divider {
  border-bottom: 1px solid var(--color-neutral-200);
}
```

##### Uso de Gradiente

```css
.hero-banner {
  background-image: var(--gradient-primary-500-300);
  color: var(--color-white);
  padding: 60px 20px;
}
```

#### Best Practices

##### Usage Guidelines

- **Usar variables CSS3**: Siempre utilizar las variables de CSS3 en lugar de valores hardcodeados
- **Brand Colors**: Usar para elementos de marca, CTAs principales, headers
- **State Colors**: Usar para feedback visual (alertas, mensajes, validaciones)
- **Neutrales**: Usar para texto, fondos, bordes, separadores
- **Gradientes**: Solo para fondos, no para texto o bordes
- **Consistencia**: Mantener el uso consistente de colores según su propósito

##### Tonalidades

- **Tono 1 o 100**: Fondos suaves, estados hover ligeros
- **Tono 2 o 300**: Elementos secundarios, bordes suaves
- **Tono 3 o 500**: Color principal de la categoría
- **Tono 4 o 900**: Textos sobre fondos claros, elementos con más peso

##### Contraste y Accesibilidad

- Asegurar contraste mínimo de 4.5:1 para texto normal
- Asegurar contraste mínimo de 3:1 para texto grande (18px+ o 14px+ bold)
- Usar tonos más oscuros (900, 4) para texto sobre fondos claros
- Usar tonos más claros (100, 1) para fondos sobre los que va texto oscuro
- Probar con herramientas de contraste (WCAG AA/AAA)

#### Clases Utilitarias (Deprecadas)

⚠️ **Deprecation Warning**

Las clases utilitarias de colores se mantienen por motivos de retro-compatibilidad, **desaconsejamos su uso** ya que no se le dará mantenimiento a futuro.

**Recomendamos usar las variables de CSS3** para utilizar los colores del Design System.

##### Clases de Fondo (Background Color)

**Brand Colors:**
```css
.-eva-3-bc-brand-primary-1 → #EBE5F5
.-eva-3-bc-brand-primary-2 → #A780FF
.-eva-3-bc-brand-primary-3 → #4300D2
.-eva-3-bc-brand-primary-4 → #270570

.-eva-3-bc-brand-secondary-1 → #FCE8E6
.-eva-3-bc-brand-secondary-2 → #F6AEA7
.-eva-3-bc-brand-secondary-3 → #E61A06
.-eva-3-bc-brand-secondary-4 → #8A1004

.-eva-3-bc-brand-tertiary-1 → #ECFDF9
.-eva-3-bc-brand-tertiary-2 → #CBF6EC
.-eva-3-bc-brand-tertiary-3 → #ADEDDD
.-eva-3-bc-brand-tertiary-4 → #62C1A3
```

**State Colors:**
```css
.-eva-3-bc-green-1 → #E6FBFB (success-100)
.-eva-3-bc-green-2 → #C9F0ED (success-300)
.-eva-3-bc-green-3 → #028574 (success-500)
.-eva-3-bc-green-4 → #01423A (success-900)

.-eva-3-bc-orange-1 → #FEF4E6 (warning-100)
.-eva-3-bc-orange-2 → #FDDDB4 (warning-300)
.-eva-3-bc-orange-3 → #AE6504 (warning-500)
.-eva-3-bc-orange-4 → #643902 (warning-900)

.-eva-3-bc-red-1 → #FEEDEC (error-100)
.-eva-3-bc-red-2 → #FDCAC5 (error-300)
.-eva-3-bc-red-3 → #CB4032 (error-500)
.-eva-3-bc-red-4 → #6E2119 (error-900)
```

**Neutrals:**
```css
.-eva-3-bc-black → #000000
.-eva-3-bc-gray-4 → #323439
.-eva-3-bc-gray-3 → #565A60
.-eva-3-bc-gray-2 → #72777F
.-eva-3-bc-gray-1 → #DDE1E8
.-eva-3-bc-gray-0 → #F2F4F5
.-eva-3-bc-white → #FFFFFF
```

##### Clases de Texto (Text Color)

**Brand Colors:**
```css
.-eva-3-tc-brand-primary-1 → #EBE5F5
.-eva-3-tc-brand-primary-2 → #A780FF
.-eva-3-tc-brand-primary-3 → #4300D2
.-eva-3-tc-brand-primary-4 → #270570
```

(Similar pattern para secondary, tertiary, state colors y neutrals, reemplazando `-bc-` por `-tc-`)

#### Migración de Clases a Variables

Si estás usando clases deprecadas, aquí está la guía de migración:

**Antes (deprecado):**
```html
<div class="-eva-3-bc-brand-primary-3">
  <span class="-eva-3-tc-white">Texto</span>
</div>
```

**Después (recomendado):**
```html
<div style="background-color: var(--brand-primary-3); color: var(--color-white)">
  Texto
</div>
```

O mejor aún, usando clases propias:
```css
.my-component {
  background-color: var(--brand-primary-3);
  color: var(--color-white);
}
```

```html
<div class="my-component">
  Texto
</div>
```

---

## Colours Loyalty (Pasaporte)

### HTML

#### Descripción
Paleta adicional exclusiva para el programa de Loyalty (Pasaporte). Expone variables CSS personalizadas para fondos y textos vinculados al programa. No existe componente React asociado; si se necesitan estos colores, deben incluirse explícitamente en el manifest.

#### Alcance y uso

- **Scope**: solo para piezas del programa de Loyalty/Pasaporte. No usar en experiencias fuera del programa.
- **Manifest**: agregar el componente/utility al manifest para disponer de las variables en el build.
- **Sin React**: es una utilidad de variables CSS, no un componente visual.

#### Variables CSS

```css
:root {
  --eva-loyalty-primary-700: #F04A51;
  --eva-loyalty-primary-500: #FF5C63;
  --eva-loyalty-primary-300: #FF7A80;
  --eva-loyalty-primary-200: #FFBDC0;
  --eva-loyalty-primary-100: #FFF1F2;

  --eva-loyalty-secondary-500: #FAE74B;
  --eva-loyalty-secondary-300: #FFF288;
  --eva-loyalty-secondary-200: #FFF5AB;
  --eva-loyalty-secondary-100: #FFFBDB;

  --eva-loyalty-tertiary-900: #12101C;
  --eva-loyalty-tertiary-800: #1B182B;
  --eva-loyalty-tertiary-600: #353645;
  --eva-loyalty-tertiary-400: #535466;

  --eva-loyalty-quaternary-800: #897940;
  --eva-loyalty-quaternary-500: #E0CB82;
  --eva-loyalty-quaternary-300: #ECE0B4;
  --eva-loyalty-quaternary-100: #F9F5E6;
}
```

#### Ejemplos de uso

##### Fondo
```css
.my-component {
  background-color: var(--eva-loyalty-primary-500);
}
```

##### Texto
```css
.my-component {
  color: var(--eva-loyalty-primary-500);
}
```

---

## Colours Unbeatable (Imbatibles)

### HTML

#### Descripción
Paleta adicional exclusiva para la submarca Imbatibles de Despegar. Provee variables CSS personalizadas para fondos y textos vinculados a la marca. No existe componente React asociado; si se necesitan estos colores, deben incluirse explícitamente en el manifest.

#### Alcance y uso

- **Scope**: solo para componentes y experiencias de la submarca Imbatibles. No usar fuera de este contexto.
- **Manifest**: agregar el componente/utility al manifest para disponer de las variables en el build.
- **Sin React**: es una utilidad de variables CSS, no un componente visual.
- **Variables `:root`**: al incluir este átomo como dependencia, las variables se integran en `eva.min.css` bajo `:root`.

#### Variables CSS

```css
:root {
  --eva-unbeatable-primary-500: #EFE02C;

  --eva-unbeatable-secondary-800: #410062;
}
```

#### Paletas

##### Primaria

- **Color**: `#EFE02C`
- **Variable**: `--eva-unbeatable-primary-500`
- **Uso**: amarillo brillante característico de Imbatibles.

**Ejemplo de uso en CSS:**
```css
.my-component {
  background-color: var(--eva-unbeatable-primary-500);
}
```

##### Secundaria

- **Color**: `#410062`
- **Variable**: `--eva-unbeatable-secondary-800`
- **Uso**: morado oscuro para contraste y elementos secundarios.

**Ejemplo de uso en CSS:**
```css
.my-component {
  color: var(--eva-unbeatable-secondary-800);
}
```

#### Ejemplos de uso

##### Fondo con primario
```css
.unbeatable-banner {
  background-color: var(--eva-unbeatable-primary-500);
  color: var(--eva-unbeatable-secondary-800);
}
```

##### Texto con secundario
```css
.unbeatable-title {
  color: var(--eva-unbeatable-secondary-800);
}
```

##### Borde con primario
```css
.unbeatable-card {
  border: 2px solid var(--eva-unbeatable-primary-500);
}
```

---

## Comment

### HTML

#### Descripción
Molécula para mostrar comentarios de usuarios con calificación, nacionalidad, texto positivo/negativo y botón de traducción opcional. Presenta header con datos de usuario, ítems de comentario con expansión "leer más/menos" y estado de carga.

#### Estructura HTML

```html
<div class="eva-3-comment [-loading] [clases-adicionales]">
  <!-- Header -->
  <div class="comment-header">
    <div class="comment-flag-container">
      <div class="eva-3-flag comment-flag"><!-- Bandera --></div>
    </div>
    <div class="comment-header-text">
      <span class="comment-name">Nombre del Usuario</span>
      <span class="comment-info">
        <span class="comment-filter">Viajo en Familia</span>
        <span class="comment-date"> - Febrero 2020</span>
      </span>
    </div>
    <div class="comment-rating">
      <span class="comment-rating-number">
        <div class="eva-3-rating -md -good">9,3</div>
      </span>
      <span class="comment-rating-text">Huésped verificado por Despegar.com</span>
    </div>
  </div>

  <!-- Items (comentarios) -->
  <div class="comment-items">
    <!-- Positivo -->
    <div class="comment-item -pos [-read-more]">
      <i class="eva-3-icon-checkmark comment-icon"></i>
      <div class="comment-text-container">
        <div class="comment-text-subcontainer">
          <p class="comment-text">
            Comentario positivo...
            <span role="presentation" class="comment-text-less">Ver menos</span>
          </p>
        </div>
        <span class="comment-text-more-dots">
          ...
          <span role="presentation" class="comment-text-more">Ver más</span>
        </span>
      </div>
    </div>
    <!-- Negativo -->
    <div class="comment-item -neg [-read-more]">
      <i class="eva-3-icon-cross comment-icon"></i>
      <div class="comment-text-container">
        <div class="comment-text-subcontainer">
          <p class="comment-text">
            Comentario negativo...
            <span role="presentation" class="comment-text-less">Ver menos</span>
          </p>
        </div>
        <span class="comment-text-more-dots">
          ...
          <span role="presentation" class="comment-text-more">Ver mas</span>
        </span>
      </div>
    </div>
    <!-- Overlay de carga -->
    <div class="comment-items-overlay -eva-3-bc-light">
      <div class="eva-3-loader comment-items-loader"></div>
    </div>
  </div>

  <!-- Botón traducir (opcional) -->
  <div class="comment-btn">
    <button class="eva-3-btn-ghost -darken -md">Traducir Comentario</button>
  </div>
</div>
```

- Clase base: `eva-3-comment`.
- Modificador `-loading`: muestra overlay con loader sobre `comment-items`.
- `comment-header`: bandera (Flags), nombre, info (categoría + fecha) y rating.
- `comment-items`: contenedor de positivo (`-pos`) y negativo (`-neg`), cada uno con ícono y texto expandible.
- `comment-btn`: botón opcional para traducir (ButtonGhost).

#### Elementos

##### Header

```html
<div class="comment-header">
  <div class="comment-flag-container">
    <div class="eva-3-flag comment-flag"><!-- bandera --></div>
  </div>
  <div class="comment-header-text">
    <span class="comment-name">Roberto Souviron</span>
    <span class="comment-info">
      <span class="comment-filter">Viajo con amigos</span>
      <span class="comment-date"> - 29/09/2020</span>
    </span>
  </div>
  <div class="comment-rating">
    <span class="comment-rating-number">
      <div class="eva-3-rating -md -good">9.8</div>
    </span>
    <span class="comment-rating-text">Huésped verificado por Despegar.com</span>
  </div>
</div>
```

##### Items (comentarios)

```html
<div class="comment-items">
  <div class="comment-item -pos">
    <i class="eva-3-icon-checkmark comment-icon"></i>
    <div class="comment-text-container">
      <div class="comment-text-subcontainer">
        <p class="comment-text">Comentario positivo...</p>
      </div>
      <span class="comment-text-more-dots">... <span class="comment-text-more">Ver más</span></span>
    </div>
  </div>
  <div class="comment-item -neg">
    <i class="eva-3-icon-cross comment-icon"></i>
    <div class="comment-text-container">
      <div class="comment-text-subcontainer">
        <p class="comment-text">Comentario negativo...</p>
      </div>
      <span class="comment-text-more-dots">... <span class="comment-text-more">Ver más</span></span>
    </div>
  </div>
</div>
```

#### Estados

##### Default

Comentarios truncados a `max-height: 36px` con "Ver más" visible.

##### Read More (`-read-more`)

Agrega `-read-more` al `.comment-item` para expandir texto completo, oculta `comment-text-more-dots` y muestra `comment-text-less`.

```html
<div class="comment-item -pos -read-more">
  <!-- texto expandido -->
</div>
```

##### Loading (`-loading`)

Agrega `-loading` al contenedor principal; muestra overlay con loader sobre `comment-items`.

```html
<div class="eva-3-comment -loading">
  <!-- ... -->
</div>
```

#### Notas de estilo (SCSS)

- `comment-header`: posicionamiento absoluto de bandera (izq) y rating (der); responsive flex en mobile.
- `comment-item`: íconos checkmark (positivo/success-500) y cross (negativo/error-500).
- `comment-text-container`: truncado con float hack; `max-height: 36px` y gradiente para "Ver más".
- `-read-more`: remueve max-height, oculta dots, muestra "Ver menos".
- `comment-items-overlay`: opacity 0/invisible por defecto; visible con `-loading`.
- Responsive: mobile convierte header a flex, oculta rating-text, ajusta padding.

#### Accesibilidad

- `comment-text-more` / `comment-text-less` usan `role="presentation"` y `onClick`; considerar botones `<button>` para mejores prácticas (teclado/lectores).
- Rating interno usa componente `Rating` con score semántico (`good`, `regular`, `bad`).
- Bandera usa componente `Flags` con atributo `country`.

#### Ejemplo rápido

```html
<div class="eva-3-comment">
  <div class="comment-header">
    <div class="comment-flag-container"><div class="eva-3-flag comment-flag">AR</div></div>
    <div class="comment-header-text">
      <span class="comment-name">Roberto Souviron</span>
      <span class="comment-info"><span class="comment-filter">Viajo con amigos</span><span class="comment-date"> - 29/09/2020</span></span>
    </div>
    <div class="comment-rating">
      <span class="comment-rating-number"><div class="eva-3-rating -md -good">9.8</div></span>
      <span class="comment-rating-text">Huésped verificado por Despegar.com</span>
    </div>
  </div>
  <div class="comment-items">
    <div class="comment-item -pos">
      <i class="eva-3-icon-checkmark comment-icon"></i>
      <div class="comment-text-container">
        <div class="comment-text-subcontainer"><p class="comment-text">Excelente...</p></div>
        <span class="comment-text-more-dots">... <span class="comment-text-more">Ver más</span></span>
      </div>
    </div>
    <div class="comment-item -neg">
      <i class="eva-3-icon-cross comment-icon"></i>
      <div class="comment-text-container">
        <div class="comment-text-subcontainer"><p class="comment-text">Nada</p></div>
      </div>
    </div>
  </div>
  <div class="comment-btn">
    <button class="eva-3-btn-ghost -darken -md">Traducir Comentario</button>
  </div>
</div>
```

### React

#### Descripción
Molécula para presentar comentarios de usuarios con calificación (Rating), nacionalidad (Flags), textos positivo/negativo expandibles ("Ver más/menos") y botón de traducción opcional. Soporta estado de carga con overlay y loader.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | `string` | `''` | Clases adicionales para el contenedor `eva-3-comment`. |
| `country` | `string` | `'ar'` | Código de país para el componente `Flags` (ej. `'ar'`, `'la'`, `'br'`). |
| `name` | `string` | `'Nombre del Usuario'` | Nombre del usuario que comenta. |
| `travelCategory` | `string` | `'Viajo en Familia'` | Categoría del viaje (ej. "Viajo con amigos", "Viajo solo"). |
| `date` | `string` | `'Febrero 2020'` | Fecha del comentario. |
| `ratingPoints` | `string \| number` | `'9,3'` | Puntaje numérico a mostrar en el `Rating`. |
| `ratingScore` | `'good' \| 'regular' \| 'bad'` | `'good'` | Score semántico para el `Rating` (color/estilo). |
| `commentGood` | `string` | `'Lorem ipsum...'` | Texto del comentario positivo. |
| `commentBad` | `string` | `'Nada'` | Texto del comentario negativo. |
| `translateBtn` | `bool` | `false` | Muestra el botón "Traducir Comentario". |
| `onClickTranslate` | `func` | `() => {}` | Handler al hacer clic en el botón de traducir. |
| `loading` | `bool` | `false` | Activa overlay con loader sobre los comentarios. |

#### Estructura renderizada

```jsx
<div className={`eva-3-comment ${className} ${classes}`}>
  <div className="comment-header">
    <div className="comment-flag-container">
      <Flags className="comment-flag" country={country || ''} />
    </div>
    <div className="comment-header-text">
      <span className="comment-name">{name}</span>
      <span className="comment-info">
        <span className="comment-filter">{travelCategory}</span>
        <span className="comment-date">{` - ${date}`}</span>
      </span>
    </div>
    <div className="comment-rating">
      <span className="comment-rating-number">
        <Rating score={ratingScore} size="md">{ratingPoints}</Rating>
      </span>
      <span className="comment-rating-text">Huésped verificado por Despegar.com</span>
    </div>
  </div>
  <div className="comment-items">
    <div className={`comment-item -pos ${viewMoreGood ? '-read-more' : ''}`}>
      <Icon icon="checkmark" className="comment-icon" />
      <div className="comment-text-container">
        <div className="comment-text-subcontainer">
          <p className="comment-text">
            {commentGood}
            <span role="presentation" className="comment-text-less" onClick={() => setViewMoreGood(false)}>Ver menos</span>
          </p>
        </div>
        <span className="comment-text-more-dots">
          ...
          <span role="presentation" className="comment-text-more" onClick={() => setViewMoreGood(true)}>Ver mas</span>
        </span>
      </div>
    </div>
    <div className={`comment-item -neg ${viewMoreBad ? '-read-more' : ''}`}>
      <Icon icon="cross" className="comment-icon" />
      <div className="comment-text-container">
        <div className="comment-text-subcontainer">
          <p className="comment-text">
            {commentBad}
            <span role="presentation" className="comment-text-less" onClick={() => setViewMoreBad(false)}>Ver menos</span>
          </p>
        </div>
        <span className="comment-text-more-dots">
          ...
          <span role="presentation" className="comment-text-more" onClick={() => setViewMoreBad(true)}>Ver más</span>
        </span>
      </div>
    </div>
    <div className={`comment-items-overlay -eva-3-bc-light`}>
      <Loader size="" className="comment-items-loader" stop={!loading} />
    </div>
  </div>
  {translateBtn && (
    <div className="comment-btn">
      <ButtonGhost variant="darken" size="md" onClick={onClickTranslate}>
        Traducir Comentario
      </ButtonGhost>
    </div>
  )}
</div>
```

- `classes` agrega `-loading` cuando `loading=true`.
- `viewMoreGood` / `viewMoreBad` controlan clase `-read-more` en cada `comment-item`.
- Overlay con `Loader` visible solo cuando `loading=true`.

#### Ejemplos

##### Básico
```jsx
<Comment
  country="ar"
  name="Roberto Souviron"
  travelCategory="Viajo con amigos"
  date="29/09/2020"
  ratingPoints="9.8"
  ratingScore="good"
  commentGood="Excelente ubicación y servicio."
  commentBad="Nada"
/>
```

##### Con comentario largo (expansión automática)
```jsx
<Comment
  country="la"
  name="Roberto Souviron"
  travelCategory="Viajo con amigos"
  date="29/09/2020"
  ratingPoints="9.8"
  ratingScore="good"
  commentGood="Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt..."
  commentBad="Nada"
/>
```

##### Con botón de traducción
```jsx
<Comment
  country="br"
  name="Roberto Souviron"
  travelCategory="Viajo con amigos"
  date="29/09/2020"
  ratingPoints="9.8"
  ratingScore="good"
  commentGood="Ótima localização."
  commentBad="Nada"
  translateBtn
  onClickTranslate={() => console.log('Traducir')}
/>
```

##### En estado de carga
```jsx
<Comment
  country="ar"
  name="Roberto Souviron"
  travelCategory="Viajo con amigos"
  date="29/09/2020"
  ratingPoints="9.8"
  ratingScore="good"
  commentGood="Cargando traducción..."
  commentBad="Nada"
  loading
  translateBtn
/>
```

#### Accesibilidad

- `comment-text-more` / `comment-text-less` usan `role="presentation"` y `onClick`; idealmente deberían ser botones `<button>` para navegación por teclado y lectores de pantalla (mejora futura).
- `Rating` interno usa prop `score` semántico (`good`, `regular`, `bad`) con colores/estilos accesibles.
- `Flags` usa código `country` para renderizar bandera correspondiente.
- Overlay de carga usa `Loader` con prop `stop` para controlar animación.

---

## Dotted Area

### HTML

#### Descripción
Área punteada para carga de archivos mediante clic o drag & drop. Presenta borde dashed, ícono de upload, mensaje personalizable e input file oculto. Soporta estados hover y dragging (con clase `-dragging` externa).

#### Estructura HTML

```html
<label
  class="eva-3-dotted-area [-dragging] [clases-adicionales]"
  for="uploader-input"
  ondragenter="handleDragEnter"
  ondragleave="handleDragLeave"
  ondragover="handleDragOver"
  ondrop="handleDrop"
>
  <div class="message">
    <div class="message-icon">
      <i class="eva-3-icon-upload"></i>
    </div>
    <p>
      <span class="eva-3-heading -link">Cargá los documentos</span>
      o arrastralos a esta sección.
    </p>
    <p>Hasta 5 MB y en formato pdf, bmp, jpeg, jpg o png.</p>
  </div>
  <input
    class="-eva-3-hide"
    type="file"
    id="uploader-input"
    accept=".bmp,.pdf,.jpeg,.jpg,.png"
  />
</label>
```

- Clase base: `eva-3-dotted-area`.
- Modificador `-dragging`: aplica estilos de hover (borde/fondo brand) cuando se arrastra archivo sobre el área. Debe agregarse vía JS.
- `message`: contenedor del ícono y texto.
- `message-icon`: círculo con ícono upload centrado.
- Input file oculto con clase `-eva-3-hide` (HideContent utility).
- `accept`: formatos permitidos (ej. `".jpg,.png,.pdf"`).

#### Estados

##### Default

Borde dashed neutral, fondo neutral-100, ícono upload brand-primary.

```html
<label class="eva-3-dotted-area" for="uploader-input">
  <div class="message">
    <div class="message-icon">
      <i class="eva-3-icon-upload"></i>
    </div>
    <p>Arrastrá los archivos acá o <span class="eva-3-heading -link">buscalos</span> en tu computadora.</p>
  </div>
  <input class="-eva-3-hide" type="file" id="uploader-input" accept=".png,.jpg" />
</label>
```

##### Hover / Dragging (`-dragging`)

Borde brand-primary, fondo brand-primary-1. Clase `-dragging` se agrega cuando el usuario arrastra archivo sobre el área.

```html
<label class="eva-3-dotted-area -dragging" for="uploader-input">
  <!-- ... -->
</label>
```

#### Notas de estilo (SCSS)

- `display: flex`, `align-items: center`, `justify-content: center`, `min-height: 100px`.
- `border: 1px dashed neutral-300`, `border-radius: $border-radius-4`, `background: neutral-100`.
- `:hover` y `.-dragging`: cambia borde a brand-primary-3 y fondo a brand-primary-1.
- `message-icon`: círculo blanco con ícono upload brand-primary, `border-radius: 50%`.
- `message`: max-width `370px`, texto centrado, color neutral-600.
- Input file oculto con `-eva-3-hide`.

#### Drag & Drop

El comportamiento drag & drop no está incluido en el componente HTML/CSS. Debe implementarse vía JS:

```js
const label = document.querySelector('.eva-3-dotted-area');

label.addEventListener('dragenter', (e) => {
  e.preventDefault();
  label.classList.add('-dragging');
});

label.addEventListener('dragleave', (e) => {
  e.preventDefault();
  label.classList.remove('-dragging');
});

label.addEventListener('dragover', (e) => {
  e.preventDefault();
});

label.addEventListener('drop', (e) => {
  e.preventDefault();
  label.classList.remove('-dragging');
  const files = e.dataTransfer.files;
  // procesar archivos
});
```

#### Accesibilidad

- Usa `<label>` con `for` apuntando al `id` del input; permite clic en toda el área.
- Input file oculto mantiene accesibilidad para lectores de pantalla y teclado.
- Ícono y texto descriptivos facilitan comprensión del propósito.

#### Ejemplo rápido

```html
<label class="eva-3-dotted-area" for="file-upload">
  <div class="message">
    <div class="message-icon">
      <i class="eva-3-icon-upload"></i>
    </div>
    <p>Arrastrá los archivos acá o <span class="eva-3-heading -link">buscalos</span> en tu computadora o celular.</p>
    <p>El tamaño máximo debe ser 5 MB.</p>
  </div>
  <input class="-eva-3-hide" type="file" id="file-upload" accept=".png,.jpg,.sketch" />
</label>
```

### React

#### Descripción
Área punteada para carga de archivos mediante clic o drag & drop. Renderiza un `<label>` con ícono upload, mensaje personalizable e input file oculto. Soporta ref forwarding para acceso al input, formatos aceptados custom y handlers drag & drop.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | `string` | `''` | Clases adicionales para el contenedor `eva-3-dotted-area`. |
| `children` | `ReactNode` | 2 párrafos default | Contenido a mostrar dentro de `.message` (texto/links). |
| `acceptedFormats` | `string[]` | `['bmp','pdf','jpeg','jpg','png']` | Array de extensiones de archivo aceptadas. |
| `onChange` | `func` | `() => {}` | Handler disparado al cambiar el input file (selección de archivos). Recibe `ChangeEvent`. |
| `onDragEnter` | `func` | `(e) => e.preventDefault()` | Handler al entrar drag sobre el área. |
| `onDragLeave` | `func` | `(e) => e.preventDefault()` | Handler al salir drag del área. |
| `onDragOver` | `func` | `(e) => e.preventDefault()` | Handler durante drag sobre el área. |
| `onDrop` | `func` | `(e) => e.preventDefault()` | Handler al soltar archivos en el área. |
| `inputId` | `string` | `'uploader-input'` | `id` del input file interno (asociado al `htmlFor` del label). |
| `dragging` | `bool` | `false` | **DEPRECADO.** No aplica clase `-dragging`; manejar externamente vía `className`. |
| `dragAndDropText` | `string` | — | **DEPRECADO.** No usado. |
| `ref` | `Ref` | — | Ref forwarding: accede al input file interno (`<input type="file" />`). |

#### Estructura renderizada

```jsx
<label
  className={`eva-3-dotted-area ${className}`}
  htmlFor={inputId}
  onDragEnter={onDragEnter}
  onDragLeave={onDragLeave}
  onDragOver={onDragOver}
  onDrop={onDrop}
  {...rest}
>
  <div className="message">
    <div className="message-icon">
      <Icon icon="upload" size="md" />
    </div>
    {children}
  </div>
  <input
    className="-eva-3-hide"
    type="file"
    id={inputId}
    ref={dottedRef}
    onChange={onChange}
    accept={acceptedFormats}
  />
</label>
```

- `children` por defecto: 2 párrafos con link "Cargá los documentos" y texto de formatos.
- Input file oculto con clase `-eva-3-hide` (HideContent utility).
- `accept` se genera a partir de `acceptedFormats` array.

#### Ref Forwarding

El componente usa `React.forwardRef` para acceder al input file interno:

```jsx
const inputRef = useRef(null);

<DottedArea ref={inputRef} onChange={handleChange}>
  Arrastrá archivos...
</DottedArea>

// Acceso al input: inputRef.current (input DOM element)
```

#### Ejemplos

##### Básico
```jsx
<DottedArea onChange={(e) => console.log(e.target.files)}>
  Arrastrá los archivos acá o <Heading variant="link">buscalos</Heading> en tu computadora o celular.
  <br />
  El tamaño máximo debe ser 5 MB.
</DottedArea>
```

##### Con formatos custom
```jsx
<DottedArea
  acceptedFormats={['png', 'jpg', 'sketch', 'exe']}
  onChange={(e) => console.log('Archivos:', e.target.files)}
>
  Arrastrá archivos (png, jpg, sketch, exe) o <Heading variant="link">buscalos</Heading>.
</DottedArea>
```

##### Con handlers drag & drop
```jsx
import { useState } from 'react';

function FileUploader() {
  const [dragging, setDragging] = useState(false);

  return (
    <DottedArea
      className={dragging ? '-dragging' : ''}
      onDragEnter={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        setDragging(false);
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const files = e.dataTransfer.files;
        console.log('Dropped files:', files);
      }}
      onChange={(e) => console.log('Selected files:', e.target.files)}
    >
      {dragging ? 'Soltá los archivos aquí' : 'Arrastrá archivos o haz clic'}
    </DottedArea>
  );
}
```

##### Con ref para acceso al input
```jsx
import { useRef } from 'react';

function ControlledUpload() {
  const inputRef = useRef(null);

  const clearFiles = () => {
    if (inputRef.current) {
      inputRef.current.value = ''; // reset input
    }
  };

  return (
    <>
      <DottedArea ref={inputRef} onChange={(e) => console.log(e.target.files)}>
        Arrastrá archivos aquí
      </DottedArea>
      <button onClick={clearFiles}>Limpiar</button>
    </>
  );
}
```

#### Accesibilidad

- `<label>` con `htmlFor` apuntando al `id` del input; permite clic en toda el área.
- Input file oculto mantiene navegación por teclado y lectores de pantalla.
- Ícono upload y texto descriptivo facilitan comprensión del propósito.
- `onChange` dispara al seleccionar archivos; `onDrop` al soltarlos sobre el área.

#### Notas

- **Prop `dragging` deprecada**: no agrega clase `-dragging` automáticamente; gestionar estado externamente y pasar vía `className`.
- **Prop `dragAndDropText` deprecada**: no usada en implementación actual.
- **Ref forwarding**: accede al `<input type="file">` para operaciones como reset o validación.

---

## Driver

### HTML

#### Descripción
Elemento compacto (badge/label) para comunicar atributos, beneficios, estados o pertenencia a submarcas. Soporta texto e íconos opcionales. Diseñado para resaltar información clave de productos o reservas.

#### Estructura HTML

```html
<div class="eva-3-driver [-variante] [clases-adicionales]">
  <i class="eva-3-icon-star driver-icon"></i>
  <span class="driver-text">Default</span>
</div>
```

- Clase base: `eva-3-driver`.
- Modificadores: variantes (`-benefits`, `-urgent`, `-secondary`, `-default-lighten`, `-new`, `-new-lighten`, `-information`, `-success`, `-warning`, `-error`, `-loyalty`, `-unbeatable`, `-mintur`).
- `driver-icon`: ícono opcional (ej. `star-filled`).
- `driver-text`: texto del driver (max-width `210px`, ellipsis inline, font-weight 500).

#### Variantes

##### Atributos

Comunican atributos de productos.

###### Default (sin modificador)

```html
<div class="eva-3-driver">
  <span class="driver-text">Default</span>
</div>
```
- Fondo: `neutral-800`, texto: `white`.

###### Default Lighten (`-default-lighten`)

```html
<div class="eva-3-driver -default-lighten">
  <span class="driver-text">Default lighten</span>
</div>
```
- Fondo: `white`, texto: `neutral-800`.

###### Secondary (`-secondary`)

```html
<div class="eva-3-driver -secondary">
  <span class="driver-text">Secondary</span>
</div>
```
- Fondo: `neutral-200`, texto: `neutral-800`.

###### Benefits (`-benefits`)

```html
<div class="eva-3-driver -benefits">
  <span class="driver-text">Benefits</span>
</div>
```
- Fondo: `success-300`, texto: `success-900`.

###### Urgent (`-urgent`)

```html
<div class="eva-3-driver -urgent">
  <span class="driver-text">Urgent</span>
</div>
```
- Fondo: `error-300`, texto: `error-900`.

##### New

Resaltan nuevas funcionalidades.

###### New (`-new`)

```html
<div class="eva-3-driver -new">
  <span class="driver-text">New</span>
</div>
```
- Fondo: `brand-primary-4`, texto: `white`.

###### New Lighten (`-new-lighten`)

```html
<div class="eva-3-driver -new-lighten">
  <span class="driver-text">New lighten</span>
</div>
```
- Fondo: `brand-primary-1`, texto: `brand-primary-4`.

##### Estados

Comunican estados de reservas.

###### Information (`-information`)

```html
<div class="eva-3-driver -information">
  <span class="driver-text">Information</span>
</div>
```
- (Sin estilo específico en SCSS actual; usa default o ajustar según necesidad).

###### Success (`-success`)

```html
<div class="eva-3-driver -success">
  <span class="driver-text">Success</span>
</div>
```
- Fondo: `success-300`, texto: `success-900`.

###### Warning (`-warning`)

```html
<div class="eva-3-driver -warning">
  <span class="driver-text">Warning</span>
</div>
```
- Fondo: `warning-300`, texto: `warning-900`.

###### Error (`-error`)

```html
<div class="eva-3-driver -error">
  <span class="driver-text">Error</span>
</div>
```
- Fondo: `error-300`, texto: `error-900`.

##### Submarcas

Comunican ofertas o productos de submarcas.

###### Loyalty (`-loyalty`)

```html
<div class="eva-3-driver -loyalty">
  <span class="driver-text">Loyalty</span>
</div>
```
- Fondo: `--eva-loyalty-primary-500`, texto: `white`.

###### Unbeatable (`-unbeatable`)

```html
<div class="eva-3-driver -unbeatable">
  <span class="driver-text">Unbeatable</span>
</div>
```
- Fondo: `--eva-unbeatable-secondary-800`, texto: `--eva-unbeatable-primary-500`.

###### Mintur (`-mintur`)

```html
<div class="eva-3-driver -mintur">
  <span class="driver-text">Mintur</span>
</div>
```
- Fondo: `#37BBED`, texto: `white`.

#### Con ícono

```html
<div class="eva-3-driver -benefits">
  <i class="eva-3-icon-star-filled driver-icon"></i>
  <span class="driver-text">Benefits</span>
</div>
```

- Ícono con `margin-left` entre ícono y texto (`$spacing-1`).
- Múltiples íconos: `margin-left: 2px` entre ellos.

#### Notas de estilo (SCSS)

- `display: inline-flex`, `align-items: center`, `height: 24px`, `padding: 0 8px`.
- `max-width: 210px`, `border-radius: $border-radius-2`, `overflow: hidden`.
- `driver-text`: ellipsis inline, font-weight 500.
- `driver-icon`: `font-size: 16px`.
- Múltiples drivers adyacentes: `margin-left: 8px`.

#### Accesibilidad

- Texto descriptivo en `driver-text`; considerar `aria-label` si el ícono es único identificador.
- Colores con contraste mínimo para legibilidad (success/warning/error con tonos 300/900).

#### Ejemplo rápido

```html
<div class="eva-3-driver -urgent">
  <i class="eva-3-icon-star-filled driver-icon"></i>
  <span class="driver-text">Urgente</span>
</div>
```

### React

#### Descripción
Elemento compacto (badge/label) para comunicar atributos, beneficios, estados o pertenencia a submarcas. Soporta texto (`Driver.Text`) e íconos opcionales (`Driver.Icon`). Diseñado para resaltar información clave de productos o reservas.

#### Props (Driver)

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | `enum` | `''` (default) | Variante del driver. Valores: `''` (default), `'secondary'`, `'benefits'`, `'urgent'`, `'default-lighten'`, `'new'`, `'new-lighten'`, `'information'`, `'success'`, `'warning'`, `'error'`, `'loyalty'`, `'unbeatable'`, `'mintur'`. |
| `className` | `string` | `''` | Clases adicionales para el contenedor `eva-3-driver`. |
| `children` | `Driver.Text \| Driver.Icon \| array` | — | Puede ser un único `Driver.Text`, un único `Driver.Icon`, o array de ambos. |

#### Sub-componentes

##### Driver.Text

Renderiza el texto del driver.

**Props:**

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | `string` | `'Driver text'` | Texto a mostrar. |
| `className` | `string` | `''` | Clases adicionales para `driver-text`. |

##### Driver.Icon

Renderiza un ícono en el driver.

**Props:**

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `icon` | `string` | `'star-filled'` | Nombre del ícono (ej. `'star'`, `'star-filled'`). |
| `className` | `string` | `''` | Clases adicionales para `driver-icon`. |

#### Estructura renderizada

```jsx
<div className={`eva-3-driver ${classes} ${className}`}>
  {children}
</div>
```

- `classes` agrega `-{variant}` según la prop `variant`.
- `children` puede ser:
  - `<Driver.Text>Texto</Driver.Text>`
  - `<Driver.Icon icon="star" />`
  - `[<Driver.Icon />, <Driver.Text />]`

#### Ejemplos

##### Atributos

###### Default
```jsx
<Driver>
  <Driver.Text>Default</Driver.Text>
</Driver>
```

###### Default Lighten
```jsx
<Driver variant="default-lighten">
  <Driver.Text>Default lighten</Driver.Text>
</Driver>
```

###### Secondary
```jsx
<Driver variant="secondary">
  <Driver.Text>Secondary</Driver.Text>
</Driver>
```

###### Benefits
```jsx
<Driver variant="benefits">
  <Driver.Text>Benefits</Driver.Text>
</Driver>
```

###### Urgent
```jsx
<Driver variant="urgent">
  <Driver.Text>Urgent</Driver.Text>
</Driver>
```

##### New

###### New
```jsx
<Driver variant="new">
  <Driver.Text>New</Driver.Text>
</Driver>
```

###### New Lighten
```jsx
<Driver variant="new-lighten">
  <Driver.Text>New lighten</Driver.Text>
</Driver>
```

##### Estados

###### Information
```jsx
<Driver variant="information">
  <Driver.Text>Information</Driver.Text>
</Driver>
```

###### Success
```jsx
<Driver variant="success">
  <Driver.Text>Success</Driver.Text>
</Driver>
```

###### Warning
```jsx
<Driver variant="warning">
  <Driver.Text>Warning</Driver.Text>
</Driver>
```

###### Error
```jsx
<Driver variant="error">
  <Driver.Text>Error</Driver.Text>
</Driver>
```

##### Submarcas

###### Loyalty
```jsx
<Driver variant="loyalty">
  <Driver.Text>Loyalty</Driver.Text>
</Driver>
```

###### Unbeatable
```jsx
<Driver variant="unbeatable">
  <Driver.Text>Unbeatable</Driver.Text>
</Driver>
```

###### Mintur
```jsx
<Driver variant="mintur">
  <Driver.Text>Mintur</Driver.Text>
</Driver>
```

##### Con ícono

```jsx
<Driver variant="benefits">
  <Driver.Icon icon="star-filled" />
  <Driver.Text>Benefits</Driver.Text>
</Driver>
```

##### Solo ícono

```jsx
<Driver variant="urgent">
  <Driver.Icon icon="star" />
</Driver>
```

##### Múltiples íconos y texto

```jsx
<Driver variant="loyalty">
  <Driver.Icon icon="star-filled" />
  <Driver.Icon icon="star" />
  <Driver.Text>Loyalty</Driver.Text>
</Driver>
```

#### Accesibilidad

- Texto descriptivo en `Driver.Text`; si solo se usa ícono, considerar `aria-label` en el contenedor.
- Variantes usan colores con contraste mínimo (success/warning/error con tonos 300/900).
- Drivers inline-flex permiten lectura natural en lectores de pantalla.

#### Notas

- `children` valida tipos con `instanceOfFunctional` para `Driver.Text` y `Driver.Icon`.
- Máximo ancho: `210px` con ellipsis.
- Drivers adyacentes: `margin-left: 8px` automático entre drivers hermanos.

---

## Dropdown

### HTML

#### Descripción
Row colapsable que oculta información desplegable mediante clic/tap. Muestra un título siempre visible con ícono chevron; al activar (clase `-active`), despliega lista de items (`dropdown-subitem`). Soporta integración con `ViewMore` para opciones adicionales ocultas.

#### Estructura HTML

```html
<ul class="eva-3-dropdown [clases-adicionales]">
  <li class="dropdown-item [-active]">
    <span role="presentation" class="dropdown-item-container" tabindex="0">
      <span class="item-label [clases-titulo]">Título dropdown</span>
      <i class="eva-3-icon-chevron-down dropdown-icon"></i>
    </span>
    <ul class="dropdown-subcontent">
      <li class="dropdown-subitem">
        <span class="dropdown-item-container" tabindex="0">
          Opción 1
        </span>
      </li>
      <li class="dropdown-subitem">
        <span class="dropdown-item-container" tabindex="0">
          Opción 2
        </span>
      </li>
      <!-- ViewMore opcional -->
    </ul>
  </li>
</ul>
```

- Clase base: `eva-3-dropdown`.
- `dropdown-item`: contenedor del título y subcontent; agregar `-active` para mostrar desplegado.
- `dropdown-item-container`: wrapper clickeable con `tabindex="0"` para foco.
- `item-label`: título del dropdown (siempre visible).
- `dropdown-icon`: ícono chevron (rota 180° cuando `-active`).
- `dropdown-subcontent`: lista de items colapsable (`max-height: 0` → `3000px` en `-active`).
- `dropdown-subitem`: cada ítem dentro del subcontent; puede tener clase `view-more-content` si está dentro de `ViewMore`.

#### Estados

##### Colapsado (default)

```html
<ul class="eva-3-dropdown">
  <li class="dropdown-item">
    <span role="presentation" class="dropdown-item-container" tabindex="0">
      <span class="item-label">Filtros</span>
      <i class="eva-3-icon-chevron-down dropdown-icon"></i>
    </span>
    <ul class="dropdown-subcontent">
      <!-- oculto: max-height: 0, opacity: 0, visibility: hidden -->
    </ul>
  </li>
</ul>
```

##### Desplegado (`-active`)

```html
<ul class="eva-3-dropdown">
  <li class="dropdown-item -active">
    <span role="presentation" class="dropdown-item-container" tabindex="0">
      <span class="item-label">Filtros</span>
      <i class="eva-3-icon-chevron-down dropdown-icon"></i> <!-- rotado 180° -->
    </span>
    <ul class="dropdown-subcontent">
      <!-- visible: max-height: 3000px, opacity: 1, visibility: visible -->
      <li class="dropdown-subitem">
        <span class="dropdown-item-container" tabindex="0">Opción 1</span>
      </li>
      <li class="dropdown-subitem">
        <span class="dropdown-item-container" tabindex="0">Opción 2</span>
      </li>
    </ul>
  </li>
</ul>
```

#### Integración con ViewMore

Para opciones adicionales ocultas, integrar `ViewMore` dentro de `dropdown-subcontent`:

```html
<ul class="dropdown-subcontent">
  <li class="dropdown-subitem">Opción 1</li>
  <li class="dropdown-subitem">Opción 2</li>
  <!-- ViewMore -->
  <div class="eva-3-view-more">
    <li class="dropdown-subitem view-more-content">Opción oculta 1</li>
    <li class="dropdown-subitem view-more-content">Opción oculta 2</li>
    <button class="view-more-btn">Ver más opciones</button>
  </div>
</ul>
```

- `view-more-content` en `dropdown-subitem` indica ítem dentro de ViewMore.

#### Notas de estilo (SCSS)

- `dropdown-item`: `padding: 20px 8px`, `border-top: 1px solid neutral-300` (último también `border-bottom`).
- `.-active`:
  - `dropdown-icon`: `transform: rotateZ(180deg)`.
  - `dropdown-subcontent`: transición `max-height` (0 → 3000px), `opacity` (0 → 1), `visibility` (hidden → visible), `transform: translateY(8px)`.
- `dropdown-item-container`: `position: relative`, `cursor: pointer`, `:focus-visible` aplica `eva-focus` con borde rounded.
- `dropdown-icon`: `position: absolute`, `right: 8px`, `font-size: 16px`, color `neutral-800`.
- `dropdown-subitem`: `margin-top: 16px` (primer hijo `8px`); `.view-more-content` sin `margin-top`.
- Responsive small: fondo `white` en `eva-3-dropdown`.

#### Accesibilidad

- `dropdown-item-container` tiene `tabindex="0"` para foco por teclado.
- `role="presentation"` en el contenedor clickeable (considerar `<button>` para mejor semántica).
- `:focus-visible` aplica outline accesible en contenedores.
- Ícono chevron rota para indicar estado (visual feedback).

#### Ejemplo rápido

```html
<ul class="eva-3-dropdown">
  <li class="dropdown-item -active">
    <span role="presentation" class="dropdown-item-container" tabindex="0">
      <span class="item-label">Filtros</span>
      <i class="eva-3-icon-chevron-down dropdown-icon"></i>
    </span>
    <ul class="dropdown-subcontent">
      <li class="dropdown-subitem">
        <span class="dropdown-item-container" tabindex="0">Opción 1</span>
      </li>
      <li class="dropdown-subitem">
        <span class="dropdown-item-container" tabindex="0">Opción 2</span>
      </li>
    </ul>
  </li>
</ul>
```

### React

#### Descripción
Row colapsable con título siempre visible y lista de ítems desplegable. Controla estado de apertura/cierre con hook interno `useState`. Soporta callback `onToggle`, estado inicial abierto (`initialStateOpen`) e integración con `ViewMore` para opciones adicionales.

#### Props (Dropdown)

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `title` | `string` | `'Título dropdown'` | **Requerido.** Texto del título (siempre visible). |
| `titleClassName` | `string` | `''` | Clases adicionales para el span `item-label`. |
| `className` | `string` | `''` | Clases adicionales para el contenedor `eva-3-dropdown`. |
| `initialStateOpen` | `bool` | `false` | Si `true`, el dropdown inicia desplegado (clase `-active`). |
| `onToggle` | `func` | — | Callback ejecutado al abrir/cerrar. Recibe objeto `{isOpen: bool}`. |
| `children` | `Dropdown.Item[] \| ViewMore` | 3 `Dropdown.Item` default | **Requerido.** Array de `Dropdown.Item` o mix con `ViewMore`. |

#### Sub-componente Dropdown.Item

Renderiza un ítem dentro del dropdown.

**Props:**

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | `ReactNode` | `<LabelForm size="md">Opción</LabelForm>` | **Requerido.** Contenido del ítem. |
| `viewMore` | `bool` | `false` | Si `true`, agrega clase `view-more-content` (para ítems dentro de `ViewMore`). |
| `...rest` | — | — | Props adicionales se propagan al `<li>`. |

#### Estructura renderizada

```jsx
<ul className={`eva-3-dropdown ${className}`}>
  <li className={`dropdown-item ${classes}`}>
    <span role="presentation" className="dropdown-item-container" onClick={onToggleHandler} tabIndex="0">
      <span className={`item-label ${titleClassName}`}>
        {title}
      </span>
      <Icon icon="chevron-down" className="dropdown-icon" />
    </span>
    <ul className="dropdown-subcontent">
      {children}
    </ul>
  </li>
</ul>
```

- `classes` agrega `-active` cuando `open=true`.
- `onToggleHandler` alterna estado `open` y ejecuta `onToggle` si está definido.

#### Ejemplos

##### Básico (colapsado por defecto)
```jsx
<Dropdown title="Filtros">
  <Dropdown.Item>
    <LabelForm size="md">Opción 1</LabelForm>
  </Dropdown.Item>
  <Dropdown.Item>
    Opción 2
  </Dropdown.Item>
  <Dropdown.Item>
    Opción 837
  </Dropdown.Item>
</Dropdown>
```

##### Con estado inicial abierto
```jsx
<Dropdown title="Filtros" initialStateOpen>
  <Dropdown.Item>Opción 1</Dropdown.Item>
  <Dropdown.Item>Opción 2</Dropdown.Item>
  <Dropdown.Item>Opción 3</Dropdown.Item>
</Dropdown>
```

##### Con callback onToggle
```jsx
<Dropdown
  title="Filtros"
  onToggle={({ isOpen }) => console.log('Dropdown abierto:', isOpen)}
>
  <Dropdown.Item>Opción 1</Dropdown.Item>
  <Dropdown.Item>Opción 2</Dropdown.Item>
</Dropdown>
```

##### Con clases custom en título
```jsx
<Dropdown title="Filtros" titleClassName="custom-title-class">
  <Dropdown.Item>Opción 1</Dropdown.Item>
  <Dropdown.Item>Opción 2</Dropdown.Item>
</Dropdown>
```

##### Con ViewMore para opciones adicionales
```jsx
<Dropdown title="Filtros" initialStateOpen>
  <Dropdown.Item>
    <LabelForm size="md">Opción 1</LabelForm>
  </Dropdown.Item>
  <Dropdown.Item>Opción 2</Dropdown.Item>
  <Dropdown.Item>Opción 837</Dropdown.Item>
  <ViewMore variant="collapsible-bottom" viewMoreText="Ver más opciones" viewLessText="Ver menos opciones">
    <Dropdown.Item viewMore>
      Opción 838 oculta
    </Dropdown.Item>
    <Dropdown.Item viewMore>
      Opción 839 oculta
    </Dropdown.Item>
  </ViewMore>
</Dropdown>
```

- `viewMore` prop en `Dropdown.Item` agrega clase `view-more-content`.

#### Accesibilidad

- `dropdown-item-container` tiene `tabIndex="0"` para navegación por teclado.
- `role="presentation"` en el contenedor clickeable; considerar `<button>` para mejor semántica (mejora futura).
- `:focus-visible` aplica outline accesible en contenedores.
- Ícono chevron rota 180° para indicar estado abierto (visual feedback).
- `onToggle` callback útil para anunciar estado a lectores de pantalla vía `aria-live`.

#### Notas

- `children` valida tipos con `instanceOfFunctional` para `Dropdown.Item` y `ViewMore`.
- Estado controlado internamente con `useState`; no hay prop `open` controlada desde fuera.
- `onToggle` recibe objeto `{isOpen: bool}` con el nuevo estado (asume cambio no ha ocurrido aún en el handler).

---

## Empty State Message

### HTML

#### Descripción
Mensaje mostrado cuando no hay resultados disponibles o hay un error. Presenta ilustración/ícono, título, descripción opcional y botones de acción. Soporta múltiples layouts (default, box, vertical) y estados (default, error-state).

#### Estructura HTML

```html
<div class="eva-3-empty-state-message [-error-state] [-box-layout] [-vertical] [-icon] [-secondary-button] [clases-adicionales]">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image">
      <!-- Ilustración de fondo vía CSS o img si -icon -->
    </div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">
        No hay resultados...
      </div>
      <p class="eva-3-heading -body-1 empty-state-message-description">
        Solo podemos buscar vuelos 330 días antes de tu fecha.
      </p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Aceptar</button>
        <!-- Botón secundario opcional -->
        <button class="eva-3-btn -lg -link">Omitir</button>
      </div>
    </div>
  </div>
</div>
```

- Clase base: `eva-3-empty-state-message`.
- Modificadores: `-error-state`, `-box-layout`, `-vertical`, `-icon`, `-secondary-button`.
- `empty-state-message-image`: contenedor de ilustración (background CSS o `<img>` si `-icon`).
- `empty-state-message-content`: título (Heading h3), descripción (Heading body-1), botones (Button).

#### Layouts

##### Default

Layout full-width con ilustración de fondo en `empty-state-message-image` (vía CSS).

```html
<div class="eva-3-empty-state-message">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image"></div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">Titulo primario</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Descripción</p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Volar a Neuquén</button>
      </div>
    </div>
  </div>
</div>
```

##### Box Layout (`-box-layout`)

Contenedor con borde, fondo blanco, sin ilustración de fondo (ideal para clusters de resultados).

```html
<div class="eva-3-empty-state-message -box-layout">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image"></div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">No hay resultados...</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Solo podemos buscar vuelos 330 días antes de tu fecha.</p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Aceptar</button>
      </div>
    </div>
  </div>
</div>
```

##### Vertical Layout (`-vertical` + `-box-layout`)

Layout vertical (ilustración arriba, contenido abajo). Requiere `-box-layout`.

```html
<div class="eva-3-empty-state-message -box-layout -vertical">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image"></div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">No hay resultados...</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Solo podemos buscar vuelos 330 días antes de tu fecha.</p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Aceptar</button>
      </div>
    </div>
  </div>
</div>
```

##### Icon Layout (`-icon` + `-box-layout`)

Ícono ilustrado (`<img>`) en lugar de ilustración de fondo. Requiere `-box-layout`.

```html
<div class="eva-3-empty-state-message -box-layout -icon">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image">
      <img src="https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/people.svg" alt="" />
    </div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">No hay resultados...</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Solo podemos buscar vuelos 330 días antes de tu fecha.</p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Aceptar</button>
      </div>
    </div>
  </div>
</div>
```

#### Estados

##### Default

Ilustración default (`--eva-illustration-18`).

##### Error State (`-error-state`)

Mensaje de error con ilustración de error (`--eva-illustration-23`).

```html
<div class="eva-3-empty-state-message -error-state">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image"></div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">Detectamos un problema</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Por favor intenta de nuevo</p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Aceptar</button>
      </div>
    </div>
  </div>
</div>
```

#### Variantes de botones

##### Dos botones (`-secondary-button`)

```html
<div class="eva-3-empty-state-message -secondary-button">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image"></div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">No hay resultados...</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Solo podemos buscar vuelos 330 días antes de tu fecha.</p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Aceptar</button>
        <button class="eva-3-btn -lg -link">Omitir</button>
      </div>
    </div>
  </div>
</div>
```

##### Sin botón

Omitir `.empty-state-message-button` si no se necesita acción.

```html
<div class="eva-3-empty-state-message">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image"></div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">No hay resultados...</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Solo podemos buscar vuelos 330 días antes de tu fecha.</p>
    </div>
  </div>
</div>
```

#### Notas de estilo (SCSS)

- Default: ilustración de fondo vía CSS variable (`--eva-illustration-18` para default, `--eva-illustration-23` para error).
- `-box-layout`: `border: 1px solid neutral-300`, `border-radius: $border-radius-4`, `background-color: white`, sin ilustración de fondo (a menos que `-icon`).
- `-vertical`: `display: block` en container (imagen arriba, contenido abajo con `padding-top`).
- `-icon`: `empty-state-message-image` width/height `72px`, contiene `<img>` en lugar de background.
- Responsive: mobile centra imagen, desktop flex row con imagen a la izquierda.
- Botón secundario: `margin-right: $spacing-4` en primer botón (solo si no es error-state).

#### Accesibilidad

- Título usa `Heading` con variante `h3` (semántica).
- Descripción usa `Heading body-1` con tag `<p>`.
- Ilustraciones decorativas (`<img>` con `alt=""` vacío).
- Botones con texto descriptivo; considerar `aria-label` si el texto es genérico.

#### Ejemplo rápido

```html
<div class="eva-3-empty-state-message -box-layout">
  <div class="empty-state-message-container">
    <div class="empty-state-message-image"></div>
    <div class="empty-state-message-content">
      <div class="eva-3-heading -h3 empty-state-message-title">No hay resultados...</div>
      <p class="eva-3-heading -body-1 empty-state-message-description">Solo podemos buscar vuelos 330 días antes de tu fecha.</p>
      <div class="empty-state-message-button">
        <button class="eva-3-btn -lg -primary">Aceptar</button>
      </div>
    </div>
  </div>
</div>
```

### React

#### Descripción
Componente React para mensaje de estado vacío o error con ilustración, título, descripción y botones. Soporta múltiples layouts (box, vertical, icon) y estados (default, error-state).

#### Props

| Prop                    | Tipo                       | Requerido | Default      | Descripción                                                                                                         |
| ----------------------- | -------------------------- | --------- | ------------ | ------------------------------------------------------------------------------------------------------------------- |
| `title`                 | `string`                   | Sí        | -            | Título principal del mensaje                                                                                        |
| `description`           | `string`                   | No        | `undefined`  | Descripción opcional del mensaje                                                                                    |
| `backgroundImage`       | `'default'` \| `'error-state'` | No        | `'default'`  | Variante de ilustración de fondo: `default` (`--eva-illustration-18`) o `error-state` (`--eva-illustration-23`)    |
| `boxLayout`             | `bool`                     | No        | `false`      | Activa layout box (borde, fondo blanco)                                                                             |
| `verticalLayout`        | `bool`                     | No        | `false`      | Activa layout vertical (imagen arriba, contenido abajo). Requiere `boxLayout`                                      |
| `icon`                  | `bool`                     | No        | `false`      | Muestra ícono `<img>` en lugar de ilustración de fondo. Requiere `boxLayout`                                       |
| `iconSrc`               | `string`                   | No        | `'https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/people.svg'` | URL de ícono para layout `-icon` |
| `noButton`              | `bool`                     | No        | `false`      | Oculta botón primario                                                                                               |
| `buttonText`            | `string`                   | No        | `undefined`  | Texto del botón primario                                                                                            |
| `onClick`               | `func`                     | No        | `undefined`  | Handler del botón primario                                                                                          |
| `buttonSecondaryText`   | `string`                   | No        | `undefined`  | Texto del botón secundario (link). Si se proporciona, activa clase `-secondary-button`                             |
| `onClickSecondary`      | `func`                     | No        | `undefined`  | Handler del botón secundario                                                                                        |
| `className`             | `string`                   | No        | `''`         | Clases CSS adicionales                                                                                              |

#### Importación

```jsx
import { EmptyStateMessage } from '@despegar/react-eva';
```

#### Estructura

```jsx
<div className="eva-3-empty-state-message [-error-state] [-box-layout] [-vertical] [-icon] [-secondary-button] [className]">
  <div className="empty-state-message-container">
    <div className="empty-state-message-image">
      {icon ? <img src={iconSrc} alt="" /> : null}
    </div>
    <div className="empty-state-message-content">
      <Heading variant="h3" className="empty-state-message-title">{title}</Heading>
      {description && <Heading variant="body-1" as="p" className="empty-state-message-description">{description}</Heading>}
      {(!noButton || buttonSecondaryText) && (
        <div className="empty-state-message-button">
          {!noButton && buttonText && <Button size="lg" variant="primary" onClick={onClick}>{buttonText}</Button>}
          {buttonSecondaryText && <Button size="lg" variant="link" onClick={onClickSecondary}>{buttonSecondaryText}</Button>}
        </div>
      )}
    </div>
  </div>
</div>
```

#### Ejemplos de uso

##### Default

```jsx
import { EmptyStateMessage } from '@despegar/react-eva';

function SearchResults() {
  return (
    <EmptyStateMessage
      title="No hay resultados..."
      description="Solo podemos buscar vuelos 330 días antes de tu fecha."
      buttonText="Aceptar"
      onClick={() => console.log('Aceptar')}
    />
  );
}
```

##### Box Layout

```jsx
<EmptyStateMessage
  title="No hay resultados..."
  description="Solo podemos buscar vuelos 330 días antes de tu fecha."
  boxLayout
  buttonText="Aceptar"
  onClick={() => console.log('Aceptar')}
/>
```

##### Vertical Layout

```jsx
<EmptyStateMessage
  title="No hay resultados..."
  description="Solo podemos buscar vuelos 330 días antes de tu fecha."
  boxLayout
  verticalLayout
  buttonText="Aceptar"
  onClick={() => console.log('Aceptar')}
/>
```

##### Icon Layout

```jsx
<EmptyStateMessage
  title="No hay resultados..."
  description="Solo podemos buscar vuelos 330 días antes de tu fecha."
  boxLayout
  icon
  iconSrc="https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/people.svg"
  buttonText="Aceptar"
  onClick={() => console.log('Aceptar')}
/>
```

##### Error State

```jsx
<EmptyStateMessage
  title="Detectamos un problema"
  description="Por favor intenta de nuevo"
  backgroundImage="error-state"
  buttonText="Aceptar"
  onClick={() => console.log('Retry')}
/>
```

##### Dos botones

```jsx
<EmptyStateMessage
  title="No hay resultados..."
  description="Solo podemos buscar vuelos 330 días antes de tu fecha."
  buttonText="Aceptar"
  onClick={() => console.log('Aceptar')}
  buttonSecondaryText="Omitir"
  onClickSecondary={() => console.log('Omitir')}
/>
```

##### Sin botón

```jsx
<EmptyStateMessage
  title="No hay resultados..."
  description="Solo podemos buscar vuelos 330 días antes de tu fecha."
  noButton
/>
```

#### PropTypes

```javascript
EmptyStateMessage.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  backgroundImage: PropTypes.oneOf(['default', 'error-state']),
  boxLayout: PropTypes.bool,
  verticalLayout: PropTypes.bool,
  icon: PropTypes.bool,
  iconSrc: PropTypes.string,
  noButton: PropTypes.bool,
  buttonText: PropTypes.string,
  onClick: PropTypes.func,
  buttonSecondaryText: PropTypes.string,
  onClickSecondary: PropTypes.func,
  className: PropTypes.string,
};

EmptyStateMessage.defaultProps = {
  backgroundImage: 'default',
  iconSrc: 'https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/people.svg',
};
```

#### Accesibilidad

- `Heading` con variante `h3` para título (semántica correcta).
- Descripción usa `Heading body-1` con `as="p"`.
- Ícono usa `<img alt="">` (decorativo).
- Botones tienen texto descriptivo; considerar `aria-label` si el texto es genérico ("Aceptar").

#### Notas

- `boxLayout` es requerido para usar `verticalLayout` o `icon`.
- `buttonSecondaryText` activa automáticamente clase `-secondary-button` (margen entre botones).
- No usar ambas props `noButton={true}` y `buttonText` simultáneamente (inconsistente).
- Ilustraciones de fondo se cargan vía CSS variables (`--eva-illustration-18` o `--eva-illustration-23`).

---

## Flags

### HTML

#### Descripción
Banderas de todos los países representadas mediante sprite. Cada bandera se implementa con un `<span>` que utiliza la clase base `eva-3-flag` más un modificador de código de país (ISO 3166-1 alpha-2).

#### Estructura HTML

```html
<span class="eva-3-flag -[codigo-pais]"></span>
```

- Clase base: `eva-3-flag`.
- Modificador: `-[codigo-pais]` (código ISO de dos letras, por ejemplo `-ar` para Argentina, `-us` para Estados Unidos).

#### Variantes (Países disponibles)

El componente soporta 237 códigos de país. Algunos ejemplos comunes:

##### América

```html
<!-- Argentina -->
<span class="eva-3-flag -ar"></span>

<!-- Brasil -->
<span class="eva-3-flag -br"></span>

<!-- Chile -->
<span class="eva-3-flag -cl"></span>

<!-- Colombia -->
<span class="eva-3-flag -co"></span>

<!-- Estados Unidos -->
<span class="eva-3-flag -us"></span>

<!-- México -->
<span class="eva-3-flag -mx"></span>

<!-- Perú -->
<span class="eva-3-flag -pe"></span>

<!-- Uruguay -->
<span class="eva-3-flag -uy"></span>
```

##### Europa

```html
<!-- España -->
<span class="eva-3-flag -es"></span>

<!-- Francia -->
<span class="eva-3-flag -fr"></span>

<!-- Italia -->
<span class="eva-3-flag -it"></span>

<!-- Reino Unido -->
<span class="eva-3-flag -gb"></span>

<!-- Alemania -->
<span class="eva-3-flag -de"></span>

<!-- Portugal -->
<span class="eva-3-flag -pt"></span>
```

##### Otros

```html
<!-- China -->
<span class="eva-3-flag -cn"></span>

<!-- Japón -->
<span class="eva-3-flag -jp"></span>

<!-- Australia -->
<span class="eva-3-flag -au"></span>
```

Para ver todos los códigos disponibles, consultar el listado completo en el código fuente (237 países soportados desde `-ab` hasta `-zw`).

#### Notas de estilo (SCSS)

- Dimensiones: `32px × 32px` (cuadrado).
- `border-radius: $border-radius-half` (redondeado completo).
- `display: inline-block` con `box-sizing: content-box`.
- Implementación: sprite `flags.png` con `background-position` específico para cada país (incrementos de `-32px` vertical).
- Fondo blanco por defecto para soporte de transparencia.
- `background-size: 100%` para ajuste perfecto.

#### Accesibilidad

- **Crítico**: Este componente NO incluye texto alternativo por defecto.
- **Obligatorio**: Agregar `aria-label` o `title` con el nombre del país:

```html
<span class="eva-3-flag -ar" aria-label="Argentina"></span>
<span class="eva-3-flag -us" title="Estados Unidos"></span>
```

- **Contexto decorativo**: Si la bandera es meramente decorativa (el nombre del país está visible cerca), usar `aria-hidden="true"`:

```html
<span class="eva-3-flag -ar" aria-hidden="true"></span>
<span>Argentina</span>
```

#### Ejemplo completo con accesibilidad

```html
<!-- Bandera con aria-label -->
<span class="eva-3-flag -ar" aria-label="Argentina"></span>

<!-- Bandera con title (tooltip nativo) -->
<span class="eva-3-flag -br" title="Brasil"></span>

<!-- Bandera decorativa (texto del país visible) -->
<div>
  <span class="eva-3-flag -cl" aria-hidden="true"></span>
  <span>Chile</span>
</div>
```

#### Listado completo de códigos

ab, ad, ae, af, ag, ai, al, am, ao, aq, ar, as, at, au, aw, ax, az, ba, bb, bd, be, bf, bg, bh, bi, bj, bl, bm, bn, bo, bq, br, bs, bt, bv, bw, by, bz, ca, cc, cd, cf, cg, ch, ci, ck, cl, cm, cn, co, cr, cu, cv, cw, cx, cy, cz, de, dj, dk, dm, do, dz, ec, ee, ef, eg, eh, en, er, es, et, fi, fj, fk, fm, fo, fr, ga, gb, gd, ge, gf, gg, gh, gi, gl, gm, gn, gp, gq, gr, gs, gt, gu, gw, gy, hk, hm, hn, hr, ht, hu, id, ie, il, im, in, io, iq, ir, is, it, je, jm, jo, jp, ke, kg, kh, ki, km, kn, kr, kt, kw, ky, kz, la, lb, lc, li, lk, lr, ls, lt, lu, lv, ly, ma, mc, md, me, mf, mg, mh, mk, ml, mm, mn, mo, mp, mq, mr, ms, mt, mu, mv, mw, mx, my, mz, na, nc, ne, nf, ng, ni, nl, no, np, nr, nt, nu, nz, om, ot, pa, pe, pf, pg, ph, pk, pl, pn, pr, ps, pt, pw, py, qa, re, rn, ro, rs, ru, rw, sa, sb, sc, sd, se, sg, sh, si, sj, sk, sl, sm, sn, so, sr, ss, st, sv, sx, sy, sz, tc, td, tf, tg, th, tj, tk, tl, tm, tn, to, tr, tt, tv, tw, ua, ug, us, uy, uz, va, vc, ve, vg, vi, vn, vu, wa, wf, ws, xk, ye, yt, za, zm, zw.

### React

#### Descripción
Componente React para renderizar banderas de países mediante sprite. Acepta un código de país ISO y opcionalmente clases adicionales.

#### Props

| Prop        | Tipo                          | Requerido | Default | Descripción                                                                                     |
| ----------- | ----------------------------- | --------- | ------- | ----------------------------------------------------------------------------------------------- |
| `country`   | `string` (oneOf 237 códigos)  | Sí        | -       | Código ISO 3166-1 alpha-2 del país (ej: `'ar'`, `'us'`, `'br'`). Ver listado completo abajo.  |
| `className` | `string`                      | No        | `''`    | Clases CSS adicionales                                                                          |

#### Importación

```jsx
import { Flags } from '@despegar/react-eva';
```

#### Estructura

```jsx
<span className="-[country] eva-3-flag [className]" />
```

#### Ejemplos de uso

##### Básico

```jsx
import { Flags } from '@despegar/react-eva';

function UserProfile() {
  return <Flags country="ar" />;
}
```

##### Con aria-label para accesibilidad

```jsx
<Flags 
  country="br" 
  className="user-flag"
  aria-label="Brasil"
/>
```

##### Múltiples banderas

```jsx
function CountryList() {
  const countries = ['ar', 'br', 'cl', 'co', 'mx', 'pe', 'uy'];
  
  return (
    <div className="country-flags">
      {countries.map(code => (
        <Flags 
          key={code} 
          country={code}
          aria-label={getCountryName(code)}
        />
      ))}
    </div>
  );
}
```

##### Con wrapper y texto

```jsx
function Nationality({ countryCode, countryName }) {
  return (
    <div className="nationality">
      <Flags country={countryCode} aria-hidden="true" />
      <span>{countryName}</span>
    </div>
  );
}

// Uso
<Nationality countryCode="ar" countryName="Argentina" />
```

##### Integrado en comentario de usuario

```jsx
import { Flags } from '@despegar/react-eva';
import { Comment } from '@despegar/react-eva';

function ReviewCard({ userName, userCountry, rating, text }) {
  return (
    <Comment>
      <Comment.Header>
        <Flags country={userCountry} aria-label={userCountry.toUpperCase()} />
        <span>{userName}</span>
        {/* ... rating, date, etc */}
      </Comment.Header>
      {/* ... resto del comentario */}
    </Comment>
  );
}
```

#### PropTypes

```javascript
import PropTypes from 'prop-types';

const countriesArr = [
  'ab', 'ad', 'ae', 'af', 'ag', 'ai', 'al', 'am', 'ao', 'aq', 'ar', 'as', 'at', 'au', 'aw', 'ax', 'az', 'ba',
  'bb', 'bd', 'be', 'bf', 'bg', 'bh', 'bi', 'bj', 'bl', 'bm', 'bn', 'bo', 'bq', 'br', 'bs', 'bt', 'bv', 'bw',
  'by', 'bz', 'ca', 'cc', 'cd', 'cf', 'cg', 'ch', 'ci', 'ck', 'cl', 'cm', 'cn', 'co', 'cr', 'cu', 'cv', 'cw',
  'cx', 'cy', 'cz', 'de', 'dj', 'dk', 'dm', 'do', 'dz', 'ec', 'ee', 'ef', 'eg', 'eh', 'en', 'er', 'es', 'et',
  'fi', 'fj', 'fk', 'fm', 'fo', 'fr', 'ga', 'gb', 'gd', 'ge', 'gf', 'gg', 'gh', 'gi', 'gl', 'gm', 'gn', 'gp',
  'gq', 'gr', 'gs', 'gt', 'gu', 'gw', 'gy', 'hk', 'hm', 'hn', 'hr', 'ht', 'hu', 'id', 'ie', 'il', 'im', 'in',
  'io', 'iq', 'ir', 'is', 'it', 'je', 'jm', 'jo', 'jp', 'ke', 'kh', 'ki', 'km', 'kr', 'kt', 'kw', 'ky', 'kz',
  'la', 'lb', 'lc', 'li', 'lk', 'lr', 'ls', 'lt', 'lu', 'lv', 'ly', 'ma', 'mc', 'md', 'me', 'mf', 'mg', 'mh',
  'mk', 'ml', 'mm', 'mn', 'mo', 'mp', 'mq', 'mr', 'ms', 'mt', 'mu', 'mv', 'mw', 'mx', 'my', 'mz', 'na', 'nc',
  'ne', 'nf', 'ng', 'ni', 'nl', 'no', 'np', 'nr', 'nt', 'nu', 'nz', 'om', 'ot', 'pa', 'pe', 'pf', 'pg', 'ph',
  'pk', 'pl', 'pn', 'pr', 'ps', 'pt', 'pw', 'py', 'qa', 're', 'rn', 'ro', 'rs', 'ru', 'rw', 'sa', 'sb', 'sc',
  'sd', 'se', 'sg', 'sh', 'si', 'sj', 'sk', 'sl', 'sm', 'sn', 'so', 'sr', 'ss', 'st', 'sv', 'sx', 'sy', 'sz',
  'tc', 'td', 'tf', 'tg', 'th', 'tj', 'tk', 'tl', 'tm', 'tn', 'to', 'tr', 'tt', 'tv', 'tw', 'ua', 'ug', 'us',
  'uy', 'uz', 'va', 'vc', 've', 'vg', 'vi', 'vn', 'vu', 'wa', 'wf', 'ws', 'xk', 'ye', 'yt', 'za', 'zm', 'zw'
];

Flags.propTypes = {
  className: PropTypes.string,
  country: PropTypes.oneOf(countriesArr).isRequired,
};
```

#### Accesibilidad

- **Obligatorio**: Incluir `aria-label` o `title` con el nombre del país en el idioma del usuario:

```jsx
<Flags country="ar" aria-label="Argentina" />
<Flags country="us" title="Estados Unidos" />
```

- **Decorativo**: Si la bandera acompaña texto visible del país, usar `aria-hidden="true"`:

```jsx
<div>
  <Flags country="cl" aria-hidden="true" />
  <span>Chile</span>
</div>
```

- **Lectores de pantalla**: Sin `aria-label` o `title`, los lectores de pantalla no anunciarán información útil.

#### Códigos de país soportados (237 países)

ab, ad, ae, af, ag, ai, al, am, ao, aq, ar, as, at, au, aw, ax, az, ba, bb, bd, be, bf, bg, bh, bi, bj, bl, bm, bn, bo, bq, br, bs, bt, bv, bw, by, bz, ca, cc, cd, cf, cg, ch, ci, ck, cl, cm, cn, co, cr, cu, cv, cw, cx, cy, cz, de, dj, dk, dm, do, dz, ec, ee, ef, eg, eh, en, er, es, et, fi, fj, fk, fm, fo, fr, ga, gb, gd, ge, gf, gg, gh, gi, gl, gm, gn, gp, gq, gr, gs, gt, gu, gw, gy, hk, hm, hn, hr, ht, hu, id, ie, il, im, in, io, iq, ir, is, it, je, jm, jo, jp, ke, kh, ki, km, kr, kt, kw, ky, kz, la, lb, lc, li, lk, lr, ls, lt, lu, lv, ly, ma, mc, md, me, mf, mg, mh, mk, ml, mm, mn, mo, mp, mq, mr, ms, mt, mu, mv, mw, mx, my, mz, na, nc, ne, nf, ng, ni, nl, no, np, nr, nt, nu, nz, om, ot, pa, pe, pf, pg, ph, pk, pl, pn, pr, ps, pt, pw, py, qa, re, rn, ro, rs, ru, rw, sa, sb, sc, sd, se, sg, sh, si, sj, sk, sl, sm, sn, so, sr, ss, st, sv, sx, sy, sz, tc, td, tf, tg, th, tj, tk, tl, tm, tn, to, tr, tt, tv, tw, ua, ug, us, uy, uz, va, vc, ve, vg, vi, vn, vu, wa, wf, ws, xk, ye, yt, za, zm, zw.

#### Notas

- El componente es puramente presentacional (stateless).
- Asegurarse de que el sprite `flags.png` esté correctamente servido desde `/ui/dist/resources/sprites/flags.png`.
- Para listados grandes de banderas, considerar virtualización o lazy loading del sprite.

---

## Heading

### HTML

#### Descripción
Componente tipográfico con variantes para títulos, subtítulos, body text, botones, captions, overlines, párrafos y links. Utiliza la typeface Rubik y aplica escalas tipográficas consistentes según la jerarquía del contenido.

#### Estructura HTML

```html
<[tag] class="eva-3-[variante] [clases-adicionales]">Texto</[tag]>
```

- Clase base: `eva-3-[variante]` (reemplazar `[variante]` con h1, h2, h3, h4, h5, h6, body-1, body-2, button, caption, overline-1, overline-2, p, link).
- Tag HTML: Por defecto coincide con la variante semántica (`<h1>` para h1, `<h2>` para h2, etc.). Para variantes no semánticas (body-1, button, caption, etc.), usar `<p>` o `<span>` según contexto.

#### Variantes

##### Headings (h1-h6)

###### h1
- **Tamaño**: 44px
- **Line-height**: 48px
- **Letter-spacing**: -0.2px
- **Font-weight**: 500
- **Color**: `--color-neutral-800`

```html
<h1 class="eva-3-h1">H1, Ejemplo de título</h1>
```

###### h2
- **Tamaño**: 32px
- **Line-height**: 36px
- **Letter-spacing**: -0.2px
- **Font-weight**: 500

```html
<h2 class="eva-3-h2">H2, Ejemplo de título</h2>
```

###### h3
- **Tamaño**: 24px
- **Line-height**: 32px
- **Font-weight**: 500

```html
<h3 class="eva-3-h3">H3, Ejemplo de título</h3>
```

###### h4
- **Tamaño**: 20px
- **Line-height**: 28px
- **Font-weight**: 500

```html
<h4 class="eva-3-h4">H4, Ejemplo de título</h4>
```

###### h5
- **Tamaño**: 16px
- **Line-height**: 24px
- **Font-weight**: 500

```html
<h5 class="eva-3-h5">H5, Ejemplo de título</h5>
```

###### h6
- **Tamaño**: 14px
- **Line-height**: 20px
- **Letter-spacing**: 0.1px
- **Font-weight**: 500

```html
<h6 class="eva-3-h6">H6, Ejemplo de título</h6>
```

##### Body Text

###### body-1
- **Tamaño**: 16px
- **Line-height**: 24px
- **Font-weight**: normal

```html
<p class="eva-3-body-1">Body-1, Ejemplo de body 1</p>
```

###### body-2
- **Tamaño**: 14px
- **Line-height**: 20px
- **Letter-spacing**: 0.05px
- **Font-weight**: normal

```html
<p class="eva-3-body-2">Body-2, Ejemplo de body 2</p>
```

##### Button Text

###### button
- **Tamaño**: 14px
- **Line-height**: 20px
- **Font-weight**: 500

```html
<span class="eva-3-button">Button, Ejemplo de button</span>
```

##### Caption

###### caption
- **Tamaño**: 12px
- **Line-height**: 16px
- **Letter-spacing**: 0.1px
- **Font-weight**: normal

```html
<span class="eva-3-caption">Caption, Ejemplo de caption</span>
```

##### Overlines

###### overline-1
- **Tamaño**: 14px
- **Line-height**: 20px
- **Letter-spacing**: 1.2px
- **Font-weight**: 500
- **Text-transform**: uppercase

```html
<span class="eva-3-overline-1">Overline 1, Ejemplo de overline-1</span>
```

###### overline-2
- **Tamaño**: 12px
- **Line-height**: 16px
- **Letter-spacing**: 1px
- **Font-weight**: 500
- **Text-transform**: uppercase

```html
<span class="eva-3-overline-2">Overline 2, Ejemplo de overline-2</span>
```

##### Paragraph

###### p
- **Tamaño**: 12px
- **Line-height**: 16px
- **Font-weight**: normal

```html
<p class="eva-3-p">Párrafo, Ejemplo de p, Lorem ipsum dolor sit amet...</p>
```

**Nota**: Existe clase deprecada `.-lg` para `eva-3-p` (font-size: 16px). No usar en código nuevo.

##### Link

###### link
- **Mixin**: `eva-link`
- **Text-decoration**: none
- **Cursor**: pointer
- **Color**: enlace (ver eva-core)

```html
<a href="#" class="eva-3-link">Link, Ejemplo de link.</a>
```

###### link-underline
- Igual que `link` pero con `text-decoration: underline !important`.

```html
<a href="#" class="eva-3-link-underline">Link subrayado</a>
```

#### Notas de estilo (SCSS)

- Todos los headings (h1-h6) usan `color: var(--color-neutral-800)` y `font-weight: normal` (pero mixins aplican 500 para algunos).
- Variantes usan mixins `@include eva-text-as("[variante]")` del eva-core para consistencia.
- `subtitle-s` disponible pero no documentado en MDX (usar con precaución).
- Links utilizan mixin `@include eva-link` para estilos consistentes.

#### Accesibilidad

- **Jerarquía semántica**: Usar tags HTML correctos (`<h1>`, `<h2>`, etc.) según la jerarquía del documento.
- **No saltear niveles**: Ir de h1 a h2, luego h3, etc. No saltear de h1 a h3.
- **Variantes visuales independientes**: Si necesitas estilo de h3 pero semántica de h2, usar prop `tag` en React o aplicar clase a tag correcto:

```html
<h2 class="eva-3-h3">Subtítulo (semántica h2, estilo h3)</h2>
```

- **Links**: Siempre incluir `href` válido para enlaces navegables. Considerar `aria-label` si el texto del link no es descriptivo.

#### Ejemplo completo

```html
<!-- Jerarquía semántica correcta -->
<h1 class="eva-3-h1">Título principal</h1>

<h2 class="eva-3-h2">Sección 1</h2>
<p class="eva-3-body-1">Contenido de la sección con body-1.</p>

<h3 class="eva-3-h3">Subsección 1.1</h3>
<p class="eva-3-body-2">Contenido con body-2.</p>
<p class="eva-3-caption">Nota al pie con caption.</p>

<h2 class="eva-3-h2">Sección 2</h2>
<span class="eva-3-overline-1">Categoría</span>
<a href="/mas-info" class="eva-3-link">Leer más</a>
```

### React

#### Descripción
Componente React tipográfico con variantes para títulos, body text, botones, captions, overlines, párrafos y links. Permite independizar la semántica HTML del estilo visual mediante las props `variant` y `tag`.

#### Props

| Prop        | Tipo                                   | Requerido | Default            | Descripción                                                                                            |
| ----------- | -------------------------------------- | --------- | ------------------ | ------------------------------------------------------------------------------------------------------ |
| `variant`   | `string` (oneOf 15 variantes)          | Sí        | -                  | Variante tipográfica: `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `subtitle-s`, `body-1`, `body-2`, `button`, `caption`, `overline-1`, `overline-2`, `p`, `link` |
| `children`  | `any`                                  | No        | `'Example of Text'`| Contenido del heading                                                                                  |
| `tag`       | `string`                               | No        | Auto (ver nota)    | Tag HTML customizado. Si no se proporciona, se infiere de `variant`                                   |
| `className` | `string`                               | No        | `''`               | Clases CSS adicionales                                                                                 |
| `href`      | `string`                               | No        | `undefined`        | URL para variante `link` (convierte automáticamente el tag en `<a>`)                                  |
| `onClick`   | `func`                                 | No        | `undefined`        | Handler de click                                                                                       |

**Nota sobre tag automático**:
- Variantes h1-h6 → tag `<h1>` a `<h6>`
- Variante `link` → tag `<a>`
- Otras variantes → tag `<p>`

#### Importación

```jsx
import { Heading } from '@despegar/react-eva';
```

#### Estructura

```jsx
<[tag] className="eva-3-[variant] [className]" href={href} onClick={onClick}>
  {children}
</[tag]>
```

#### Ejemplos de uso

##### Headings (h1-h6)

```jsx
import { Heading } from '@despegar/react-eva';

function PageTitle() {
  return (
    <>
      <Heading variant="h1">Título principal</Heading>
      <Heading variant="h2">Sección</Heading>
      <Heading variant="h3">Subsección</Heading>
      <Heading variant="h4">Subtítulo menor</Heading>
      <Heading variant="h5">Encabezado pequeño</Heading>
      <Heading variant="h6">Encabezado mínimo</Heading>
    </>
  );
}
```

##### Body Text

```jsx
<Heading variant="body-1">
  Texto de cuerpo principal con 16px, ideal para contenido legible.
</Heading>

<Heading variant="body-2">
  Texto secundario con 14px, para contenido menos importante.
</Heading>
```

##### Button Text

```jsx
<button>
  <Heading variant="button">Texto de botón</Heading>
</button>
```

##### Caption

```jsx
<Heading variant="caption">
  Texto pequeño para notas al pie o metadata.
</Heading>
```

##### Overlines

```jsx
<Heading variant="overline-1">Categoría destacada</Heading>
<Heading variant="overline-2">Etiqueta pequeña</Heading>
```

##### Paragraph

```jsx
<Heading variant="p">
  Párrafo con tamaño mínimo (12px), para textos legales o disclaimers.
</Heading>
```

##### Link

```jsx
<Heading variant="link" href="/mas-info">
  Enlace navegable
</Heading>

<Heading variant="link" onClick={() => console.log('Click')}>
  Enlace con handler (sin href)
</Heading>
```

##### Personalización de tag (semántica independiente de estilo)

```jsx
{/* Estilo de h3 pero semántica de h2 */}
<Heading variant="h3" tag="h2">
  Subtítulo con jerarquía h2 pero estilo h3
</Heading>

{/* Body-1 como span inline */}
<Heading variant="body-1" tag="span">
  Texto inline con estilo body-1
</Heading>

{/* Link sin href (solo onClick) */}
<Heading variant="link" tag="button" onClick={handleClick}>
  Botón estilizado como link
</Heading>
```

##### Uso común con EmptyStateMessage

```jsx
import { EmptyStateMessage, Heading } from '@despegar/react-eva';

function EmptyResults() {
  return (
    <EmptyStateMessage
      title="No hay resultados"
      description="Intenta ajustar los filtros"
      buttonText="Volver"
    />
  );
}

// EmptyStateMessage internamente usa:
// <Heading variant="h3" className="empty-state-message-title">{title}</Heading>
// <Heading variant="body-1" as="p" className="empty-state-message-description">{description}</Heading>
```

#### PropTypes

```javascript
import PropTypes from 'prop-types';

Heading.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf([
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'subtitle-s',
    'body-1',
    'body-2',
    'button',
    'caption',
    'overline-1',
    'overline-2',
    'p',
    'link',
  ]).isRequired,
  children: PropTypes.any,
  tag: PropTypes.string,
  href: PropTypes.string,
  onClick: PropTypes.func,
};

Heading.defaultProps = {
  children: 'Example of Text',
};
```

#### Accesibilidad

- **Jerarquía semántica**: Usar prop `tag` para mantener jerarquía correcta del documento (`<h1>`, `<h2>`, etc.) independientemente del estilo visual.

```jsx
{/* Correcto: semántica h2, estilo h3 */}
<Heading variant="h3" tag="h2">Subtítulo</Heading>

{/* Incorrecto: no saltear niveles */}
<Heading variant="h1">Título</Heading>
<Heading variant="h3">Subsección</Heading> {/* Falta h2 */}
```

- **Links**: 
  - Usar `href` para navegación (`<a>`).
  - Si solo onClick, considerar `tag="button"` para semántica correcta.
  - Links deben tener texto descriptivo o `aria-label`.

```jsx
{/* Correcto: link navegable */}
<Heading variant="link" href="/destino">Leer más</Heading>

{/* Correcto: acción con semántica de botón */}
<Heading variant="link" tag="button" onClick={handleAction}>Acción</Heading>

{/* Mejorable: link con texto genérico */}
<Heading variant="link" href="/destino" aria-label="Leer más sobre ofertas de vuelos">
  Leer más
</Heading>
```

- **Color**: Headings usan `--color-neutral-800` por defecto. Verificar contraste si se customiza el color.

#### Notas

- `subtitle-s` está disponible en PropTypes pero no documentado en MDX oficial. Usar con precaución.
- `link-underline` no está en PropTypes React pero existe en SCSS. Para usarlo, aplicar clase manualmente con `className`.
- Default de `children` es `'Example of Text'` (útil para prototipos).
- El componente es stateless y pasa `{...rest}` props adicionales al tag renderizado.

#### Ejemplo completo

```jsx
import { Heading } from '@despegar/react-eva';

function Article() {
  return (
    <article>
      <Heading variant="h1">Título del artículo</Heading>
      
      <Heading variant="overline-1">Categoría: Viajes</Heading>
      
      <Heading variant="h2">Introducción</Heading>
      <Heading variant="body-1">
        Este es el contenido principal del artículo con texto legible...
      </Heading>
      
      <Heading variant="h3" tag="h2">Sección importante (h2 semántico, h3 visual)</Heading>
      <Heading variant="body-2">
        Contenido secundario con tamaño reducido.
      </Heading>
      
      <Heading variant="caption">
        Última actualización: 11 de febrero de 2026
      </Heading>
      
      <Heading variant="link" href="/leer-mas">
        Leer artículo completo
      </Heading>
    </article>
  );
}
```

---

## Icon

### HTML

#### Descripción
Ícono de la familia EVA 3. Se renderiza como un elemento `<i>` al que se le agrega la clase con el prefijo `eva-3-icon-` seguido del nombre del ícono. El tamaño se controla con clases de utilidad `-eva-3-icon-{size}`.

#### Estructura HTML

```html
<i class="eva-3-icon-{nombre} [-eva-3-icon-{size}]"></i>
```

#### Tamaños Disponibles

| Clase | Dimensión |
|-------|-----------|
| `-eva-3-icon-xsm` | 16px |
| `-eva-3-icon-sm` | 20px |
| `-eva-3-icon-md` | 24px |
| `-eva-3-icon-lg` | 32px |
| `-eva-3-icon-xlg` | 48px |
| `-eva-3-icon-xxlg` | 64px |

> Si no se aplica ninguna clase de tamaño, el ícono hereda el `font-size` del elemento padre.

---

#### Ejemplos

##### Icon básico

```html
<i class="eva-3-icon-town"></i>
```

##### Icon con tamaño

```html
<i class="eva-3-icon-town -eva-3-icon-md"></i>
```

##### Icon con diferentes tamaños

```html
<i class="eva-3-icon-info-circle -eva-3-icon-xsm"></i>
<i class="eva-3-icon-info-circle -eva-3-icon-sm"></i>
<i class="eva-3-icon-info-circle -eva-3-icon-md"></i>
<i class="eva-3-icon-info-circle -eva-3-icon-lg"></i>
<i class="eva-3-icon-info-circle -eva-3-icon-xlg"></i>
<i class="eva-3-icon-info-circle -eva-3-icon-xxlg"></i>
```

##### Icon con color

El color se hereda del texto del elemento padre o se puede aplicar con utilidades de color:

```html
<i class="eva-3-icon-checkmark-circle-filled -eva-3-icon-lg -eva-3-tc-success"></i>
<i class="eva-3-icon-error-circle-filled -eva-3-icon-lg -eva-3-tc-error"></i>
<i class="eva-3-icon-warning-filled -eva-3-icon-lg -eva-3-tc-warning"></i>
<i class="eva-3-icon-info-circle-filled -eva-3-icon-lg -eva-3-tc-info"></i>
```

##### Icon junto a texto

```html
<div>
  <i class="eva-3-icon-location -eva-3-icon-md"></i>
  <span>Buenos Aires, Argentina</span>
</div>
```

##### Icon en un botón

```html
<button class="eva-3-button -primary -md">
  <i class="eva-3-icon-search -eva-3-icon-md"></i>
  Buscar
</button>
```

---

#### Iconos Disponibles

A continuación se listan todos los iconos disponibles en la fuente EVA 3:

##### A
`adapter-plug`, `adult`, `adults-only`, `air-conditioner`, `airplane-going`, `airplane-return`, `alarm-clock`, `all-inclusive`, `american-kitchen`, `armchair`, `arrow-bold-down`, `arrow-bold-left`, `arrow-bold-right`, `arrow-bold-up`, `assistances`, `atm`, `atm-transmission`, `audioguide`, `audit`

##### B
`baby`, `baby-belt`, `baby-car`, `baby-chair`, `baby-changing`, `baby-monitor`, `baby-tub`, `backpack`, `backpack-filled`, `bag`, `balcony`, `bar-chart`, `bath`, `bathrobe`, `bathroom`, `bathroom-accessories`, `beach`, `beach-umbrella`, `bed`, `billing-error`, `blackout`, `boarding-group`, `boat`, `book`, `booking`, `bookmark`, `bookmark-filled`, `breakfast`, `budget`, `budget-circle`, `buses`, `business`

##### C
`calendar`, `calendar-flex`, `calendar-no-available`, `callcenter`, `camera`, `camp-fire`, `carpet-floor`, `casino`, `card`, `cars`, `cars-insurance`, `cash`, `catv`, `ceiling-fan`, `cell-phone`, `chat`, `check-in`, `check-out`, `checkmark`, `checkmark-circle`, `checkmark-circle-filled`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `children-games`, `cigarette`, `cigarette-not-allowed`, `circuits`, `city`, `cleaning-service`, `clip`, `clothes-hanger`, `clothes-line`, `cross`, `cloudy`, `cocktail`, `coffee`, `connected-rooms`, `copy`, `coupon`, `coupon-points`, `cradle`, `cruises`, `crypto`, `cultural`

##### D
`dashboard`, `departure`, `desk`, `despegar-icbc`, `dining-room`, `disability`, `disney`, `dishwasher`, `document`, `dollar-cash`, `dolphin`, `door`, `door-bell`, `door-man`, `double-bed`, `download`, `dressing-room`, `drinks`, `dry-cleaner`, `dryer`, `dvd`

##### E
`earth`, `edit`, `elevator`, `electric-drive`, `entertainment`, `error-circle`, `error-circle-filled`, `ethernet`, `extinguisher`, `eye`, `eye-closed`

##### F
`family`, `fan`, `favorite`, `favorite-filled`, `fence`, `filter`, `fire-place`, `first-aid-kit`, `flag`, `flight-change`, `flight-check-in`, `flight-reschedule`, `flights`, `flash-light`, `food`, `fpl`, `freezer`, `fridge`

##### G
`gallery`, `games`, `garden`, `gastronomy`, `geolocation`, `get-invoice`, `getaways`, `gift`, `golf`, `grid`, `grill`, `gym`

##### H
`hailing`, `hair-dryer`, `hairdresser`, `hamburger-menu`, `handbag`, `handbag-filled`, `heating`, `hob`, `hot`, `hot-water`, `hotel-bell`, `hotel-pickup`, `hotel-resort`, `hotels`, `house`, `house-hold`, `hybrid-drive`

##### I
`ice-machine`, `imbatible`, `info`, `info-circle`, `info-circle-filled`, `inspiration`, `interlocutor`, `international-installments`, `ipad`, `ipod-base`, `iron`, `ironing-board`

##### J-K
`jacuzzi`, `jav`, `kid`, `kid-bathrobe`, `kid-book`, `kid-dishes`, `kid-play`, `kid-slippers`, `kindergarten`, `kitchen`, `kitchen-island`, `kitchen-kit`, `kitchen-sink`, `kms`, `kms-limited`, `kms-unlimited`

##### L
`laptop`, `latch`, `light-bulb`, `list`, `living`, `location`, `lock`, `locker`, `lower-floor`, `loyalty`, `loyalty-filled`

##### M
`magic-band`, `magnetic-key`, `mail`, `manual-transmision`, `manual-transmission`, `marble-floor`, `mask`, `massage`, `maximize`, `message`, `microphone`, `microwave`, `miles`, `miles-limited`, `miles-unlimited`, `minibar`, `minimize`, `minus`, `mirror`, `mixer`, `moon`, `more`, `more-outline`, `more-vertical`, `mosquito-net`, `multi-product`, `my-trips-ui`

##### N-O
`new-window`, `night`, `no-calendar`, `notification`, `offers`, `offline`, `order`, `outdoor`, `oven`

##### P
`packages`, `packages-ui`, `package-complete-ui`, `package-complete`, `paid-wifi`, `parking`, `parking-not-available`, `partly-cloudy`, `passengers`, `pause`, `pay-later`, `pet`, `pets-not-allowed`, `phone`, `pickup-point`, `picture`, `pig-offer`, `pig-offer-filled`, `pillow`, `pix`, `play`, `plug`, `plug-cap`, `plus`, `pm-debit`, `pm-deposit`, `pm-internet-banking`, `pm-pad`, `pm-parcel-ticket`, `pm-qr`, `poi`, `pregnant`, `printer`, `privacy`, `private-entrance`, `private-property`, `promotion`, `purchases`

##### Q-R
`question`, `question-circle`, `question-circle-filled`, `question-circle-outline`, `qr`, `radio`, `rainy`, `read`, `reception`, `reels`, `refresh`, `rentals`, `room`, `room-service`

##### S
`safe-box`, `safe-box-money`, `safe-door`, `safeguard`, `sauna`, `search`, `seat`, `seat-sideways`, `security-alarm`, `self-transfer`, `send`, `settings`, `shampoo`, `share`, `sheet`, `shower`, `single-filled`, `slider`, `slippers`, `smiley-happy`, `smiley-mad`, `smiley-neutral`, `smiley-sad`, `smiley-very-happy`, `smart-tv`, `smoke-sensor`, `snowing`, `soap`, `social-behance`, `social-dribbble`, `social-facebook`, `social-facebook-filled`, `social-google`, `social-google-plus`, `social-instagram`, `social-medium`, `social-pinterest`, `social-twitter`, `social-whatsapp`, `social-whatsapp-filled`, `social-youtube`, `social-x`, `soundproof-window`, `spa`, `special-requests`, `special-transfer`, `spice`, `square-meter`, `stairs`, `star`, `star-circle`, `star-filled`, `store`, `stormy`, `subarrow-bold-right`, `suitcase`, `suitcase-filled`, `sunny`, `swap-arrows`, `swimming-pool`

##### T
`table`, `tablet`, `tea-set`, `teddy-bear`, `tennis`, `terrace`, `thumbs-down`, `thumbs-down-filled`, `thumbs-up`, `thumbs-up-filled`, `ticket`, `tickets`, `time`, `toaster`, `toilet-paper`, `top-floor`, `towels`, `town`, `train`, `trained-staff`, `translate`, `transmission`, `trash`, `traslate`, `travel-kit`, `trend-down`, `trend-up`, `trip-cradle`, `trolley`, `tv`, `tv-streaming`, `two-cards`, `two-hearts`

##### U-V
`underground-floor`, `universal`, `universal-ui`, `unlock`, `usb-charger`, `user`, `users`, `vaccines`, `video`, `videogames`, `view-360`, `visa`, `visa-vaccines`, `voucher-bus`, `voucher-rentals`

##### W
`waffles`, `walking`, `wardrobe`, `warning`, `warning-filled`, `wash-machine`, `whirlpool`, `widget`, `wifi`, `wood-floor`

---

#### Notas Técnicas

- Los iconos se renderizan como elementos `<i>` vacíos; el glifo se aplica via fuente `eva-3-icon` con pseudo-elemento `::before`.
- La clase base es `eva-3-icon-{nombreIcono}`.
- La clase de tamaño es `-eva-3-icon-{size}` (con guión inicial).
- El color se hereda del `color` del elemento padre o se puede sobreescribir con utilidades de color EVA.

### React

#### Descripción
Componente React para mostrar iconos de la familia EVA 3 con soporte de diferentes tamaños. Los iconos se renderizan como elementos `<i>` con clases CSS que aplican los glifos de la fuente de iconos EVA.

#### Estructura del componente

```jsx
<Icon
  icon="town"
  size="md"
  className=""
/>
```

---

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `icon` | `string` | `'info'` | Nombre del ícono a mostrar. Ver lista completa en la sección Iconos Disponibles. |
| `size` | `null \| '' \| 'xsm' \| 'sm' \| 'md' \| 'lg' \| 'xlg' \| 'xxlg'` | `null` | Tamaño del ícono. |
| `className` | `string` | `''` | Clases CSS adicionales. |

##### Tamaños Disponibles

| Size | Dimensión |
|------|-----------|
| `xsm` | 16px |
| `sm` | 20px |
| `md` | 24px |
| `lg` | 32px |
| `xlg` | 48px |
| `xxlg` | 64px |

---

#### Ejemplos

##### Icon básico

```jsx
<Icon icon="town" size="md" />
```

---

##### Icon con diferentes tamaños

```jsx
<Icon icon="info-circle" size="xsm" />
<Icon icon="info-circle" size="sm" />
<Icon icon="info-circle" size="md" />
<Icon icon="info-circle" size="lg" />
<Icon icon="info-circle" size="xlg" />
<Icon icon="info-circle" size="xxlg" />
```

---

##### Icon en botones

```jsx
<Button>
  <Icon icon="search" size="md" />
  Buscar
</Button>
```

---

##### Icon con ubicación

```jsx
<div>
  <Icon icon="location" size="md" />
  <span>Buenos Aires, Argentina</span>
</div>
```

---

##### Icon de estado

```jsx
<Icon icon="checkmark-circle-filled" size="lg" className="-eva-3-tc-success" />
<Icon icon="error-circle-filled" size="lg" className="-eva-3-tc-error" />
<Icon icon="warning-filled" size="lg" className="-eva-3-tc-warning" />
<Icon icon="info-circle-filled" size="lg" className="-eva-3-tc-info" />
```

---

#### Iconos Disponibles

A continuación se listan todos los iconos disponibles en la fuente EVA 3:

##### A
`adapter-plug`, `adult`, `adults-only`, `air-conditioner`, `airplane-going`, `airplane-return`, `alarm-clock`, `all-inclusive`, `american-kitchen`, `armchair`, `arrow-bold-down`, `arrow-bold-left`, `arrow-bold-right`, `arrow-bold-up`, `assistances`, `atm`, `atm-transmission`, `audioguide`, `audit`

##### B
`baby`, `baby-belt`, `baby-car`, `baby-chair`, `baby-changing`, `baby-monitor`, `baby-tub`, `backpack`, `backpack-filled`, `bag`, `balcony`, `bar-chart`, `bath`, `bathrobe`, `bathroom`, `bathroom-accessories`, `beach`, `beach-umbrella`, `bed`, `billing-error`, `blackout`, `boarding-group`, `boat`, `book`, `booking`, `bookmark`, `bookmark-filled`, `breakfast`, `budget`, `budget-circle`, `buses`, `business`

##### C
`calendar`, `calendar-flex`, `calendar-no-available`, `callcenter`, `camera`, `camp-fire`, `carpet-floor`, `casino`, `card`, `cars`, `cars-insurance`, `cash`, `catv`, `ceiling-fan`, `cell-phone`, `chat`, `check-in`, `check-out`, `checkmark`, `checkmark-circle`, `checkmark-circle-filled`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `children-games`, `cigarette`, `cigarette-not-allowed`, `circuits`, `city`, `cleaning-service`, `clip`, `clothes-hanger`, `clothes-line`, `cross`, `cloudy`, `cocktail`, `coffee`, `connected-rooms`, `copy`, `coupon`, `coupon-points`, `cradle`, `cruises`, `crypto`, `cultural`

##### D
`dashboard`, `departure`, `desk`, `despegar-icbc`, `dining-room`, `disability`, `disney`, `dishwasher`, `document`, `dollar-cash`, `dolphin`, `door`, `door-bell`, `door-man`, `double-bed`, `download`, `dressing-room`, `drinks`, `dry-cleaner`, `dryer`, `dvd`

##### E
`earth`, `edit`, `elevator`, `electric-drive`, `entertainment`, `error-circle`, `error-circle-filled`, `ethernet`, `extinguisher`, `eye`, `eye-closed`

##### F
`family`, `fan`, `favorite`, `favorite-filled`, `fence`, `filter`, `fire-place`, `first-aid-kit`, `flag`, `flight-change`, `flight-check-in`, `flight-reschedule`, `flights`, `flash-light`, `food`, `fpl`, `freezer`, `fridge`

##### G
`gallery`, `games`, `garden`, `gastronomy`, `geolocation`, `get-invoice`, `getaways`, `gift`, `golf`, `grid`, `grill`, `gym`

##### H
`hailing`, `hair-dryer`, `hairdresser`, `hamburger-menu`, `handbag`, `handbag-filled`, `heating`, `hob`, `hot`, `hot-water`, `hotel-bell`, `hotel-pickup`, `hotel-resort`, `hotels`, `house`, `house-hold`, `hybrid-drive`

##### I
`ice-machine`, `imbatible`, `info`, `info-circle`, `info-circle-filled`, `inspiration`, `interlocutor`, `international-installments`, `ipad`, `ipod-base`, `iron`, `ironing-board`

##### J-K
`jacuzzi`, `jav`, `kid`, `kid-bathrobe`, `kid-book`, `kid-dishes`, `kid-play`, `kid-slippers`, `kindergarten`, `kitchen`, `kitchen-island`, `kitchen-kit`, `kitchen-sink`, `kms`, `kms-limited`, `kms-unlimited`

##### L
`laptop`, `latch`, `light-bulb`, `list`, `living`, `location`, `lock`, `locker`, `lower-floor`, `loyalty`, `loyalty-filled`

##### M
`magic-band`, `magnetic-key`, `mail`, `manual-transmision`, `manual-transmission`, `marble-floor`, `mask`, `massage`, `maximize`, `message`, `microphone`, `microwave`, `miles`, `miles-limited`, `miles-unlimited`, `minibar`, `minimize`, `minus`, `mirror`, `mixer`, `moon`, `more`, `more-outline`, `more-vertical`, `mosquito-net`, `multi-product`, `my-trips-ui`

##### N-O
`new-window`, `night`, `no-calendar`, `notification`, `offers`, `offline`, `order`, `outdoor`, `oven`

##### P
`packages`, `packages-ui`, `package-complete-ui`, `package-complete`, `paid-wifi`, `parking`, `parking-not-available`, `partly-cloudy`, `passengers`, `pause`, `pay-later`, `pet`, `pets-not-allowed`, `phone`, `pickup-point`, `picture`, `pig-offer`, `pig-offer-filled`, `pillow`, `pix`, `play`, `plug`, `plug-cap`, `plus`, `pm-debit`, `pm-deposit`, `pm-internet-banking`, `pm-pad`, `pm-parcel-ticket`, `pm-pad`, `pm-qr`, `poi`, `pregnant`, `printer`, `privacy`, `private-entrance`, `private-property`, `promotion`, `purchases`

##### Q-R
`question`, `question-circle`, `question-circle-filled`, `question-circle-outline`, `qr`, `radio`, `rainy`, `read`, `reception`, `reels`, `refresh`, `rentals`, `room`, `room-service`

##### S
`safe-box`, `safe-box-money`, `safe-door`, `safeguard`, `sauna`, `search`, `seat`, `seat-sideways`, `security-alarm`, `self-transfer`, `send`, `settings`, `shampoo`, `share`, `sheet`, `shower`, `single-filled`, `slider`, `slippers`, `smiley-happy`, `smiley-mad`, `smiley-neutral`, `smiley-sad`, `smiley-very-happy`, `smart-tv`, `smoke-sensor`, `snowing`, `soap`, `social-behance`, `social-dribbble`, `social-facebook`, `social-facebook-filled`, `social-google`, `social-google-plus`, `social-instagram`, `social-medium`, `social-pinterest`, `social-twitter`, `social-whatsapp`, `social-whatsapp-filled`, `social-youtube`, `social-x`, `soundproof-window`, `spa`, `special-requests`, `special-transfer`, `spice`, `square-meter`, `stairs`, `star`, `star-circle`, `star-filled`, `store`, `stormy`, `subarrow-bold-right`, `suitcase`, `suitcase-filled`, `sunny`, `swap-arrows`, `swimming-pool`

##### T
`table`, `tablet`, `tea-set`, `teddy-bear`, `tennis`, `terrace`, `thumbs-down`, `thumbs-down-filled`, `thumbs-up`, `thumbs-up-filled`, `ticket`, `tickets`, `time`, `toaster`, `toilet-paper`, `top-floor`, `towels`, `town`, `train`, `trained-staff`, `translate`, `transmission`, `trash`, `traslate`, `travel-kit`, `trend-down`, `trend-up`, `trip-cradle`, `trolley`, `tv`, `tv-streaming`, `two-cards`, `two-hearts`

##### U-V
`underground-floor`, `universal`, `universal-ui`, `unlock`, `usb-charger`, `user`, `users`, `vaccines`, `video`, `videogames`, `view-360`, `visa`, `visa-vaccines`, `voucher-bus`, `voucher-rentals`

##### W
`waffles`, `walking`, `wardrobe`, `warning`, `warning-filled`, `wash-machine`, `whirlpool`, `widget`, `wifi`, `wood-floor`

---

#### Uso en HTML Puro

Si necesitas usar los iconos directamente en HTML sin React:

```html
<!-- Icon básico -->
<i class="eva-3-icon-town"></i>

<!-- Icon con tamaño -->
<i class="eva-3-icon-town -eva-3-icon-md"></i>

<!-- Icon con tamaño y color -->
<i class="eva-3-icon-checkmark-circle-filled -eva-3-icon-lg -eva-3-tc-success"></i>
```

---

#### Notas Técnicas

- Los iconos se renderizan como elementos `<i>` vacíos.
- El glifo del ícono se aplica mediante la fuente `eva-3-icon` con pseudo-elemento CSS `::before`.
- La clase base es `eva-3-icon-{iconName}`.
- La clase de tamaño es `-eva-3-icon-{size}`.
- El color se hereda del color de texto del elemento o se puede sobrescribir con utilidades de color.
- El componente acepta todas las props HTML estándar para elementos `<i>` mediante el spread operator `{...rest}`.

---

## Illustrations

### HTML

#### Descripción
Almacena rutas de ilustraciones e iconos ilustrados de Despegar en variables de CSS. Soporta escenas, íconos, y composiciones desde staticontent. Permite cambio automático de ilustraciones para M&A's (brands) mediante sobrescritura de variables CSS.

#### Uso como variable CSS (recomendado)

Las ilustraciones se definen como variables CSS y pueden usarse como `background-image` en estilos. Esta es la forma recomendada porque soporta M&A's automáticamente.

##### Sintaxis

```css
.ilustracion-de-ejemplo {
    background-image: var(--eva-illustration-[nombre]);
    background-repeat: no-repeat;
    background-position: center;
}
```

##### Ejemplos

```css
/* Escena: empty state */
.empty-state {
    background-image: var(--eva-illustration-feedback-empty-state);
    background-repeat: no-repeat;
    background-position: center;
    width: 200px;
    height: 200px;
}

/* Ícono ilustrado: airplane */
.flight-icon {
    background-image: var(--eva-illustration-airplane);
    background-size: contain;
    width: 72px;
    height: 72px;
}

/* Composición: hotels */
.hotel-composition {
    background-image: var(--eva-illustration-hotels);
}
```

#### Uso como `<img>` (alternativa)

Si necesitas la ilustración como elemento `<img>` (por ejemplo, para `alt` text), usa directamente la URL de staticontent:

```html
<img src="https://www.staticontent.com/eva-core/assets/illustrations/despegar/scenes/0.0.5/feedback-empty-state.svg" 
     alt="ilustracion de ejemplo" />
```

#### Variables CSS disponibles

##### Escenas (31 variantes)

Variables con prefijo `--eva-illustration-` + nombre de escena:

**Destinos:**
- `destination-adventure`, `destination-beach`, `destination-mountain`, `destination-exploration`, `destination-exploration-2`, `destination-city`

**Eventos:**
- `event-christmas`

**Feedback:**
- `feedback-success`, `feedback-error`, `feedback-done`, `feedback-empty-state`, `feedback-empty-state-2`

**Ayuda:**
- `help-airport`, `help-app`, `help-laptop`, `help-cellphone`

**Navegación:**
- `navigation-coffee-bar`, `navigation-home`, `navigation-home-2`, `navigation-office`, `navigation-searching`

**Ofertas:**
- `offers-destination`, `offers-app`

**Planificación:**
- `planning-group`, `planning-dates`, `planning-exploration`, `planning-next-trip`, `planning-chat`

**Seguridad:**
- `security-airplane`, `security-airplane-covid`, `security-covid`

**Numeradas (legacy):**
- `13`, `14`, `15`, `18`, `23`, `24` (usar nombres descriptivos cuando sea posible)

##### Íconos ilustrados (200+ variantes)

Variables con prefijo `--eva-illustration-` + nombre de ícono. Ejemplos representativos:

**Viajes:**
- `airplane`, `airplane-branded`, `airplane-landing`, `airplane-take-off`, `car`, `bus`, `train`, `cruise`, `bike`, `motorbike`, `van`, `tuk-tuk`, `trolley-car`, `subway`

**Alojamiento:**
- `hotel-1`, `hotel-2`, `hotel-3`, `hotel-deals`, `house`, `vacation-rental`, `swimming-pool`, `bedroom`, `bathroom`, `kitchen`

**Equipaje:**
- `suitcase`, `suitcase-disabled`, `carry-on`, `carry-on-2`, `carry-on-disabled`, `carry-on-2-disabled`, `backpack`, `bag-coin`, `bag-like`, `bag-ok`

**Calendario:**
- `calendar-add`, `calendar-booking`, `calendar-change`, `calendar-check`, `calendar-discount`, `calendar-secondary`, `calendar-setting`, `calendar-tertiary`

**Pago:**
- `credit-card`, `add-credit-card-front`, `add-credit-card-back`, `card-security-code`, `coin`, `dollar`, `wallet`, `payment`, `coupon`, `coupon-active`

**Usuario:**
- `people`, `user-add`, `user-question`, `baby`, `wheelchair`, `pet`

**Emociones:**
- `happy`, `very-happy`, `sad`, `mad`, `indiferent`

**Comida:**
- `hamburger`, `pizza`, `toast`, `croissant`, `bacon`, `egg`, `cereal`, `coffee`, `beer`, `beers`, `cocktail`, `plate`, `cup-plate-clock`

**Destinos:**
- `landmark-argentina`, `landmark-brasil`, `landmark-caribbean`, `landmark-europe`, `landmark-mexico-1`, `landmark-mexico-2`, `landmark-usa`, `landmark-world`, `city`, `mountain`, `field`, `nature`

**Otros:**
- `ticket`, `gift`, `heart`, `camera`, `passport`, `shield`, `marker`, `trophy`, `medal`, `legos`, `disney`, `graduation-cap`, `halloween`, `romantic`, `cultural`, `entertainment`, `adventure`

Ver listado completo de 200+ íconos en el código fuente del componente.

##### Composiciones (11 variantes)

Variables con prefijo `--eva-illustration-` + nombre de composición:

- `airplane-refresh`, `airplane-up-cost`
- `bag-bring`, `bag-clock-marker`, `bag-like-marker`
- `car-toll`
- `hotels`
- `passport-alert`
- `roundtrip-tickets-combinations`
- `suitcase-ok`
- `trip-guide-backpack`

#### Rutas a Staticontent

##### Despegar

**Escenas:**
```
https://www.staticontent.com/eva-core/assets/illustrations/despegar/scenes/{version}/[nombre].svg
```

**Íconos:**
```
https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/{version}/[nombre].svg
```

**Composiciones:**
```
https://www.staticontent.com/eva-core/assets/illustrations/despegar/compositions/{version}/[nombre].svg
```

##### Brands (M&A's)

Misma estructura pero cambiar `/despegar/` por `/brands/`:

```
https://www.staticontent.com/eva-core/assets/illustrations/brands/scenes/{version}/[nombre].svg
https://www.staticontent.com/eva-core/assets/illustrations/brands/icons/{version}/[nombre].svg
https://www.staticontent.com/eva-core/assets/illustrations/brands/compositions/{version}/[nombre].svg
```

**Versión más reciente:** `0.0.8` (usar servicio de snapshots para M&A's, ver [documentación](https://eva.despegar.design/eva/docs/ui/m-a))

#### Soporte M&A's

Las variables de CSS permiten que las ilustraciones se reemplacen automáticamente al incluir el CSS de M&A's (Bestday, Viajes Falabella, etc.). El valor de las variables se sobrescribe desde `/brands/` en lugar de `/despegar/`.

**Ejemplo:**
```css
/* Despegar: */
--eva-illustration-feedback-success: url("...despegar/scenes/0.0.5/feedback-success.svg");

/* Bestday (automático): */
--eva-illustration-feedback-success: url("...brands/scenes/0.0.5/feedback-success.svg");
```

#### Notas de estilo (SCSS)

- Variables definidas en `:root` para acceso global.
- Versión de escenas: `$illustrationsScenesVersion` (SCSS variable del eva-core).
- Versión de íconos: `$illustrationsIconsVersion`.
- Versión de composiciones: `$illustrationsCompositionsVersion`.
- Algunas escenas numeradas (01-12, 16-17, 19-22) están comentadas en el SCSS (no usadas activamente).

#### Accesibilidad

- **Background images**: Son decorativas por naturaleza. No tienen texto alternativo.
- **Si la ilustración transmite información crítica**: Usar `<img>` con `alt` descriptivo en lugar de background:

```html
<img src="https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/people.svg" 
     alt="Usuario" />
```

- **Considerar `role="img"` y `aria-label`** si usas background image con información:

```html
<div role="img" 
     aria-label="Ilustración de éxito" 
     style="background-image: var(--eva-illustration-feedback-success);">
</div>
```

#### Ejemplo completo

```html
<style>
.empty-state-illustration {
    background-image: var(--eva-illustration-feedback-empty-state);
    background-repeat: no-repeat;
    background-position: center;
    background-size: 200px;
    width: 100%;
    height: 200px;
}

.flight-icon {
    background-image: var(--eva-illustration-airplane);
    background-size: contain;
    background-repeat: no-repeat;
    width: 72px;
    height: 72px;
}
</style>

<div class="empty-state-illustration" role="img" aria-label="No hay resultados"></div>
<div class="flight-icon"></div>

<!-- O como <img> para accesibilidad explícita -->
<img src="https://www.staticontent.com/eva-core/assets/illustrations/despegar/icons/0.0.9/airplane.svg" 
     alt="Vuelo" 
     width="72" 
     height="72" />
```

### React

#### Descripción
Componente React que renderiza ilustraciones e iconos ilustrados desde staticontent como `<img>`. Soporta escenas, íconos, y composiciones con versionado y soporte para brands (M&A's).

#### Props

| Prop          | Tipo                                   | Requerido | Default          | Descripción                                                                                     |
| ------------- | -------------------------------------- | --------- | ---------------- | ----------------------------------------------------------------------------------------------- |
| `scene`       | `string` (oneOf 31 escenas)            | No        | `undefined`      | Nombre del archivo de escena (ej: `'feedback-success'`, `'planning-dates'`). Ver listado abajo |
| `icon`        | `string` (oneOf 200+ íconos)           | No        | `undefined`      | Nombre del ícono ilustrado (ej: `'airplane'`, `'hotel-1'`, `'people'`). Ver listado abajo      |
| `composition` | `string` (oneOf 11 composiciones)      | No        | `undefined`      | Nombre de composición (ej: `'hotels'`, `'passport-alert'`). Ver listado abajo                  |
| `brand`       | `'despegar'` \| `'brands'`             | Sí        | -                | Marca: `'despegar'` para ilustraciones Despegar, `'brands'` para M&A's                         |
| `version`     | `string`                               | No        | `'0.0.8'`        | Versión de las ilustraciones en staticontent                                                    |
| `host`        | `'staticontent'` \| `'despegar'`       | No        | `'staticontent'` | Host del CDN                                                                                    |
| `className`   | `string`                               | No        | `''`             | Clases CSS adicionales                                                                          |

**Nota**: Exactamente UNA de las props `scene`, `icon`, o `composition` debe ser proporcionada.

#### Importación

```jsx
import { Illustrations } from '@despegar/react-eva';
```

#### Estructura

```jsx
<img 
  src="https://www.{host}.com/eva-core/assets/illustrations/{brand}/{category}/{version}/{name}.svg" 
  className={className} 
  alt="{category}-{name}" 
  {...rest} 
/>
```

- `{category}`: `scenes`, `icons`, o `compositions` (inferido de la prop usada)
- `{name}`: valor de `scene`, `icon`, o `composition`

#### Ejemplos de uso

##### Escenas

```jsx
import { Illustrations } from '@despegar/react-eva';

function EmptyState() {
  return (
    <Illustrations 
      scene="feedback-empty-state" 
      brand="despegar" 
      className="empty-illustration"
      alt="No hay resultados"
    />
  );
}
```

```jsx
<Illustrations 
  scene="feedback-success" 
  brand="despegar" 
  width={200} 
  height={200} 
/>
```

```jsx
<Illustrations 
  scene="security-airplane-covid" 
  brand="despegar" 
  version="0.0.5"
/>
```

##### Íconos ilustrados

```jsx
<Illustrations 
  icon="airplane" 
  brand="despegar" 
  width={72} 
  height={72}
/>
```

```jsx
<Illustrations 
  icon="people" 
  brand="despegar" 
  className="user-icon"
  alt="Usuario"
/>
```

```jsx
<Illustrations 
  icon="hotel-1" 
  brand="despegar" 
/>
```

##### Composiciones

```jsx
<Illustrations 
  composition="hotels" 
  brand="despegar" 
  width={150} 
  height={100}
/>
```

```jsx
<Illustrations 
  composition="passport-alert" 
  brand="despegar" 
/>
```

##### M&A's (Brands)

```jsx
{/* Ilustración de Bestday/Viajes Falabella */}
<Illustrations 
  scene="feedback-success" 
  brand="brands" 
  version="0.0.8"
/>
```

```jsx
{/* Ícono de M&A */}
<Illustrations 
  icon="airplane" 
  brand="brands" 
/>
```

##### Props HTML estándar

El componente pasa `{...rest}` props al `<img>`, soportando atributos HTML estándar:

```jsx
<Illustrations 
  scene="planning-group" 
  brand="despegar" 
  alt="Planificación en grupo"
  title="Planifica tu viaje con amigos"
  loading="lazy"
  style={{ objectFit: 'contain' }}
/>
```

#### Escenas disponibles (31)

**Destinos:**
- `destination-adventure`, `destination-beach`, `destination-mountain`, `destination-exploration`, `destination-exploration-2`, `destination-city`

**Eventos:**
- `event-christmas`

**Feedback:**
- `feedback-success`, `feedback-error`, `feedback-done`, `feedback-empty-state`, `feedback-empty-state-2`

**Ayuda:**
- `help-airport`, `help-app`, `help-laptop`, `help-cellphone`

**Navegación:**
- `navigation-coffee-bar`, `navigation-home`, `navigation-home-2`, `navigation-office`, `navigation-searching`

**Ofertas:**
- `offers-destination`, `offers-app`

**Planificación:**
- `planning-group`, `planning-dates`, `planning-exploration`, `planning-next-trip`, `planning-chat`

**Seguridad:**
- `security-airplane`, `security-airplane-covid`, `security-covid`

#### Íconos ilustrados disponibles (200+)

Lista parcial representativa. Ver código fuente para listado completo de 200+ íconos.

**Viajes:** airplane, airplane-branded, airplane-landing, airplane-take-off, car, bus, train, cruise, bike, motorbike, van, tuk-tuk, trolley-car, subway

**Alojamiento:** hotel-1, hotel-2, hotel-3, hotel-deals, house, vacation-rental, swimming-pool, bedroom, bathroom, kitchen

**Equipaje:** suitcase, suitcase-disabled, carry-on, carry-on-2, carry-on-disabled, carry-on-2-disabled, backpack, bag-coin, bag-like, bag-ok

**Calendario:** calendar-add, calendar-booking, calendar-change, calendar-check, calendar-discount, calendar-secondary, calendar-setting, calendar-tertiary, calendar-change-ok, calendar-change-question, calendar-change-up-down

**Pago:** credit-card, add-credit-card-front, add-credit-card-back, card-security-code, coin, dollar, wallet, payment, coupon, coupon-active, two-cards

**Usuario:** people, user-add, user-question, baby, wheelchair, pet

**Emociones:** happy, very-happy, sad, mad, indiferent

**Comida:** hamburger, toast, croissant, bacon, egg, cereal, coffee, coffee-home, beer, beers, cocktail, plate, cup-plate-clock

**Destinos geográficos:** landmark-argentina, landmark-brasil, landmark-caribbean, landmark-europe, landmark-mexico-1, landmark-mexico-2, landmark-usa, landmark-world, city, mountain, field, nature, romantic, cultural, entertainment, adventure

**Tickets:** ticket, ticket-activity, ticket-benefit, ticket-change, ticket-change-cancel-disabled, ticket-change-clock, ticket-change-question, ticket-change-refresh, ticket-change-setup, ticket-change-setup-disabled, ticket-discount

**Otros:** gift, heart, camera, passport, pasaporte, pasaporte-exchange-points, shield, marker, marker-road, trophy, medal, legos, disney, graduation-cap, halloween, voucher, voucher-disabled, voucher-download, safety-mask, syringe, search, search-metrics, authentication, reminder, notice-setting, light-bulb, etc.

#### Composiciones disponibles (11)

- `airplane-refresh`, `airplane-up-cost`
- `bag-bring`, `bag-clock-marker`, `bag-like-marker`
- `car-toll`
- `hotels`
- `passport-alert`
- `roundtrip-tickets-combinations`
- `suitcase-ok`
- `trip-guide-backpack`

#### PropTypes

```javascript
import PropTypes from 'prop-types';

Illustrations.propTypes = {
  className: PropTypes.string,
  scene: PropTypes.oneOf([/* 31 escenas */]),
  icon: PropTypes.oneOf([/* 200+ íconos */]),
  composition: PropTypes.oneOf([/* 11 composiciones */]),
  version: PropTypes.string,
  brand: PropTypes.oneOf(['despegar', 'brands']).isRequired,
  host: PropTypes.oneOf(['staticontent', 'despegar']),
};

Illustrations.defaultProps = {
  version: '0.0.8',
  host: 'staticontent',
};
```

#### Accesibilidad

- **Siempre incluir `alt`**: El componente genera `alt` automático como `"{category}-{name}"` (ej: `"scenes-feedback-success"`). Para mejor accesibilidad, sobrescribir con texto descriptivo:

```jsx
{/* Default (no ideal) */}
<Illustrations icon="airplane" brand="despegar" />
{/* alt generado: "icons-airplane" */}

{/* Recomendado */}
<Illustrations icon="airplane" brand="despegar" alt="Vuelo" />
<Illustrations scene="feedback-error" brand="despegar" alt="Error: no se pudo procesar la solicitud" />
```

- **Ilustraciones decorativas**: Si la ilustración es puramente decorativa (información redundante con texto cercano), usar `alt=""`:

```jsx
<div>
  <Illustrations icon="success" brand="despegar" alt="" />
  <h3>¡Reserva exitosa!</h3>
</div>
```

- **Dimensiones explícitas**: Para evitar layout shift, especificar `width` y `height`:

```jsx
<Illustrations 
  scene="feedback-empty-state" 
  brand="despegar" 
  width={200} 
  height={200} 
  alt="No hay resultados"
/>
```

#### Notas

- El componente infiere la categoría (`scenes`, `icons`, `compositions`) de la prop proporcionada.
- Solo una de `scene`, `icon`, o `composition` debe ser usada (mutuamente exclusivas).
- Para uso como background image (en lugar de `<img>`), usar las variables CSS documentadas en `illustrations.md`.
- Prop `host='despegar'` es útil para entornos de prueba internos. Usar `'staticontent'` (default) en producción.

#### Ejemplo completo

```jsx
import { Illustrations } from '@despegar/react-eva';

function TravelConfirmation() {
  return (
    <div className="confirmation">
      <Illustrations 
        scene="feedback-success" 
        brand="despegar" 
        width={200} 
        height={200}
        alt="Reserva confirmada"
        loading="lazy"
      />
      
      <div className="details">
        <Illustrations 
          icon="airplane" 
          brand="despegar" 
          width={48} 
          height={48}
          alt=""
          aria-hidden="true"
        />
        <span>Vuelo a Buenos Aires</span>
      </div>
      
      <Illustrations 
        icon="hotel-1" 
        brand="despegar" 
        width={48} 
        height={48}
        alt=""
        aria-hidden="true"
      />
      <span>Hotel Sheraton</span>
    </div>
  );
}
```

---

## Input

### HTML

#### Descripción
Input de texto (text, email, password, search, etc.) para formularios. Usado en Checkout y flujos de carga de datos. Indica al usuario que puede ingresar información y admite íconos, helper y estados.

#### Estructura HTML
```html
<div class="eva-3-input -lg [-icon-left|-icon-right] [-invalid] [clases]">
  <div class="input-container">
    <input id="input-id" class="input-tag" type="text" placeholder="Placeholder" />
    <i class="eva-3-icon-location input-icon"></i> <!-- opcional -->
  </div>
</div>
```

#### Variantes / Estados
- Tamaños: `-md`, `-lg`.
- Ícono izquierdo/derecho: `-icon-left`, `-icon-right` + `input-icon`.
- Estados: `-invalid`, `disabled`, `readonly`, `-no-border`.
- Con label externo (`label-form`) o label envolvente.
- Con helper text (heading/body pequeño debajo).

#### Ejemplos y casos

##### Uso - Input Default

Ejemplo de input por defecto.

```html
<div class="eva-3-input -lg">
  <div class="input-container">
    <input
      id="input-common"
      class="input-tag"
      type="text"
      placeholder="Placeholder"
    />
  </div>
</div>
```

###### Input Deshabilitado

El input deshabilitado responde al atributo `disabled` de HTML.

```html
<div class="eva-3-input -lg">
  <div class="input-container">
    <input
      id="input-disabled"
      class="input-tag"
      type="text"
      placeholder="Placeholder"
      disabled
    />
  </div>
</div>
```

###### Input con Íconos

Tenemos la posibilidad de agregar un ícono a nuestros inputs. El ícono puede estar a la izquierda o a la derecha.

**Ícono a la izquierda:**

```html
<div class="eva-3-input -icon-left -lg">
  <div class="input-container">
    <input
      id="input-icon-left"
      class="input-tag"
      type="text"
      placeholder="placeholder"
    />
    <i class="eva-3-icon-location input-icon"></i>
  </div>
</div>
```

**Ícono a la derecha:**

```html
<div class="eva-3-input -icon-right -lg">
  <div class="input-container">
    <input
      id="input-icon-right"
      class="input-tag"
      type="text"
      placeholder="placeholder"
    />
    <i class="eva-3-icon-info-circle input-icon"></i>
  </div>
</div>
```

###### Input con Label

Existen dos formas de utilizar el input con label:

**1. Label con atributo `for` asociado al `id` del input:**

```html
<label for="input-with-label" class="eva-3-label-form -eva-3-mb-sm">Label</label>
<div class="eva-3-input -lg">
  <div class="input-container">
    <input
      id="input-with-label"
      class="input-tag"
      type="text"
      placeholder="Placeholder"
    />
  </div>
</div>
```

**2. Label que engloba al input:**

```html
<label class="eva-3-label-form -eva-3-mb-sm">
  Label
  <div class="eva-3-input -lg -eva-3-mt-sm">
    <div class="input-container">
      <input
        id="input-wrapped"
        class="input-tag"
        type="text"
        placeholder="Placeholder"
      />
    </div>
  </div>
</label>
```

**Nota**: El componente `label-form` no es una dependencia del Input, por lo tanto debe ser agregado al eva.manifest si se desea usar.

###### Input con Helper Text

Existe la posibilidad de adicionarle un elemento heading debajo del input para mostrar texto de ayuda.

```html
<label for="input-helper" class="eva-3-label-form -eva-3-mb-sm">Label</label>
<div class="eva-3-input -lg -eva-3-mb-sm">
  <div class="input-container">
    <input
      id="input-helper"
      class="input-tag"
      type="text"
      placeholder="Placeholder"
    />
  </div>
</div>
<span class="eva-3-heading -body-2 -eva-3-tc-gray-1">Helper text</span>
```

###### Input Inválido

Estado inválido del input, se muestra con la clase `-invalid`.

```html
<div class="eva-3-input -lg -invalid">
  <div class="input-container">
    <input
      id="input-invalid"
      class="input-tag"
      type="email"
      placeholder="email@example.com"
    />
  </div>
</div>
```

###### Input sin Borde

Variante sin borde usando la clase `-no-border`.

```html
<div class="eva-3-input -lg -no-border">
  <div class="input-container">
    <input
      id="input-no-border"
      class="input-tag"
      type="text"
      placeholder="Placeholder"
    />
  </div>
</div>
```

###### Input con Gradiente

Variante con gradiente usando la clase `-gradient` (se agrega un span con clase `input-gradient`).

```html
<div class="eva-3-input -lg">
  <div class="input-container">
    <input
      id="input-gradient"
      class="input-tag"
      type="text"
      placeholder="Placeholder"
    />
    <span class="input-gradient"></span>
  </div>
</div>
```

#### Estructura HTML

##### Estructura Base

```html
<div class="eva-3-input [tamaño] [icon-position] [variantes] [estados]">
  <div class="input-container">
    <input
      id="[id-único]"
      class="input-tag"
      type="[tipo]"
      placeholder="[placeholder]"
      [atributos-adicionales]
    />
    <!-- Ícono opcional -->
    <i class="[clase-icono] input-icon"></i>
    <!-- Gradiente opcional -->
    <span class="input-gradient"></span>
  </div>
</div>
```

#### Tipos de Input

Los tipos de input soportados son:

- **text**: Entrada de texto estándar
- **number**: Entrada numérica
- **date**: Fecha
- **datetime-local**: Fecha y hora local
- **email**: Correo electrónico
- **file**: Archivo
- **image**: Imagen
- **month**: Mes
- **password**: Contraseña

#### Tamaños

- **Large (-lg)**: Tamaño grande
- **Medium (-md)**: Tamaño mediano (requerido)

**Nota**: El tamaño es requerido. Solo se soportan los tamaños `lg` y `md`.

#### Posiciones de Ícono

- **Izquierda (-icon-left)**: Ícono a la izquierda del input
- **Derecha (-icon-right)**: Ícono a la derecha del input

#### Estados

- **Default**: Estado normal interactivo
- **Disabled**: Input deshabilitado (usa atributo `disabled` de HTML)
- **Invalid (-invalid)**: Estado inválido, muestra borde rojo

#### Variantes

- **Sin borde (-no-border)**: Input sin borde visible
- **Con gradiente**: Agrega un span con clase `input-gradient` dentro de `input-container`

#### CSS Classes

##### Clases Principales

- **Base**: `.eva-3-input` - Clase principal del contenedor
- **Container**: `.input-container` - Contenedor interno
- **Input**: `.input-tag` - Clase del elemento input

##### Clases de Tamaño

- `.-lg` - Tamaño grande
- `.-md` - Tamaño mediano (requerido)

##### Clases de Posición de Ícono

- `.-icon-left` - Ícono a la izquierda
- `.-icon-right` - Ícono a la derecha

##### Clases de Estado

- `.-invalid` - Estado inválido
- `.-no-border` - Sin borde

##### Clases de Elementos

- `.input-icon` - Clase del ícono
- `.input-gradient` - Clase del gradiente

#### Atributos HTML

El input acepta todos los atributos HTML estándar:

- `id`: Identificador único (requerido para asociar labels)
- `type`: Tipo de input (text, email, password, etc.)
- `placeholder`: Texto placeholder
- `disabled`: Deshabilitar el input
- `maxLength`: Longitud máxima de caracteres
- `value`: Valor del input
- `defaultValue`: Valor por defecto
- `onChange`, `onFocus`, `onBlur`, `onMouseUp`, `onMouseDown`: Event handlers (solo en React, no aplica en HTML puro)

#### Best Practices

##### Usage Guidelines

- Siempre incluir un `id` único para el input
- Usar el atributo `for` en el label asociado al `id` del input para accesibilidad
- Usar tipos de input apropiados (email, password, etc.)
- Proporcionar texto placeholder claro
- Mostrar feedback de validación inmediatamente
- Agrupar inputs relacionados juntos

##### Accessibility

- Siempre asociar label con input usando `for` y `id`
- Asegurar suficiente contraste de color
- Soporte para navegación por teclado
- Proporcionar mensajes de error claros
- Usar atributos `aria-*` cuando sea necesario

##### Validation

- Validar en blur para mejor UX
- Mostrar mensajes de error claramente
- Usar atributos de validación HTML5
- Proporcionar feedback en tiempo real para errores comunes

#### Ejemplos Completos

##### Input Completo con Label e Ícono

```html
<label for="input-complete" class="eva-3-label-form -eva-3-mb-sm">Email</label>
<div class="eva-3-input -icon-left -lg">
  <div class="input-container">
    <input
      id="input-complete"
      class="input-tag"
      type="email"
      placeholder="email@example.com"
    />
    <i class="eva-3-icon-mail input-icon"></i>
  </div>
</div>
```

##### Input con Validación

```html
<label for="input-validation" class="eva-3-label-form -eva-3-mb-sm">Email</label>
<div class="eva-3-input -icon-right -lg -invalid">
  <div class="input-container">
    <input
      id="input-validation"
      class="input-tag"
      type="email"
      placeholder="email@example.com"
    />
    <i class="eva-3-icon-info-circle input-icon"></i>
  </div>
</div>
```

##### Input de Contraseña

```html
<label for="input-password" class="eva-3-label-form -eva-3-mb-sm">Contraseña</label>
<div class="eva-3-input -lg">
  <div class="input-container">
    <input
      id="input-password"
      class="input-tag"
      type="password"
      placeholder="Ingresa tu contraseña"
    />
  </div>
</div>
```

### React

#### Descripción
Campo de entrada React de EVA UI con soporte de tamaños, íconos, estados deshabilitado y distintas estrategias de etiquetado.

#### Estructura del componente

```jsx
<Input
  size="lg"
  type="text"
  placeholder="Placeholder"
  disabled={false}
  icon={undefined}
  iconPosition="left"
  label={undefined}
  labelForm={false}
  marginTop={undefined}
  marginBottom={undefined}
  className=""
  onChange={handleChange}
/>
```

---

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'md' \| 'lg'` | `'lg'` | Tamaño del input. |
| `type` | `string` | `'text'` | Tipo de entrada HTML (`text`, `email`, `password`, etc.). |
| `placeholder` | `string` | `''` | Texto placeholder. |
| `disabled` | `boolean` | `false` | Deshabilita el campo. |
| `icon` | `string` | `undefined` | Nombre del ícono a mostrar. |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Posición del ícono. |
| `id` | `string` | `undefined` | Id del input (útil para asociar labels). |
| `label` | `string` | `undefined` | Texto de label interno (UI React Library). |
| `labelForm` | `boolean` | `false` | Aplica estilos de `LabelForm` al label interno. |
| `marginTop` | `string` | `undefined` | Espaciado superior (token de spacing, ej: `'sm'`). |
| `marginBottom` | `string` | `undefined` | Espaciado inferior (token de spacing, ej: `'sm'`). |
| `className` | `string` | `''` | Clase adicional. |
| `onChange` | `function` | `undefined` | Handler de cambio del input. |

> `LabelForm` no es dependencia automática del `Input`; si se usa por fuera, debe agregarse al `eva.manifest`.

---

#### Ejemplos

##### Input default

```jsx
<Input size="lg" placeholder="Placeholder" id="input-common" />
```

---

##### Input deshabilitado

```jsx
<Input size="lg" placeholder="Placeholder" disabled id="input-disabled" />
```

---

##### Input con íconos

```jsx
<Input size="lg" icon="location" iconPosition="left" placeholder="Placeholder" />
```

```jsx
<Input size="lg" icon="info-circle" iconPosition="right" placeholder="Placeholder" />
```

---

##### Input con label (htmlFor)

```jsx
<div>
  <LabelForm htmlFor="input-with-label" size="md" marginBottom="sm">Label</LabelForm>
  <Input size="lg" placeholder="Placeholder" id="input-with-label" />
</div>
```

---

##### Input con label envolviendo el input

```jsx
<LabelForm size="lg" marginBottom="sm">
  <>
    Label
    <Input size="lg" placeholder="Placeholder" marginTop="sm" />
  </>
</LabelForm>
```

---

##### Input con label integrado (props `label` y `labelForm`)

```jsx
<Input
  size="lg"
  placeholder="Placeholder"
  id="input-react"
  label="Label"
  labelForm
/>
```

---

##### Input con helper text

```jsx
<div>
  <LabelForm htmlFor="input-with-helper" size="lg" marginBottom="sm">Label</LabelForm>
  <Input size="lg" placeholder="Placeholder" id="input-with-helper" marginBottom="sm" />
  <Heading tag="span" variant="body-2" className="-eva-3-tc-gray-1">Helper text</Heading>
</div>
```

---

## Input Field

### HTML

#### Descripción
Campo de texto flotante utilizado principalmente en Checkout y Suppliers. El label actúa como placeholder cuando el input está vacío y se eleva al enfocar o al tener contenido.

#### Estructura HTML

```html
<div class="eva-3-input-field [-invalid] [-icon] [-left] [-readonly] [-empty|-not-empty]">
  <div class="input-container">
    <input
      id="input-id"
      class="input-tag"
      placeholder=""  <!-- placeholder queda oculto; el label cumple esa función -->
      disabled
      readonly
    />
    <label class="input-label" for="input-id">Label o placeholder</label>
    <span class="input-icon"></span> <!-- opcional si hay ícono -->
  </div>
</div>
```

> El placeholder permanece vacío/oculto para que el label sea el indicador de estado vacío/foco.

---

#### Clases y modificadores

- `eva-3-input-field`: contenedor principal.
- `input-container`: wrapper interno.
- `input-tag`: elemento `<input>`.
- `input-label`: label flotante asociado al `for`/`id`.
- `input-icon`: contenedor del ícono (opcional).

Modificadores del contenedor:
- `-invalid`: estado inválido (borde/error).
- `-icon`: hay ícono presente.
- `-left`: el ícono se ubica a la izquierda.
- `-readonly`: estado de solo lectura.
- `-empty`: fuerza estado "vacío" (fallback Safari).
- `-not-empty`: fuerza estado "con contenido" (fallback Safari).

---

#### Estados y variantes

##### Default

```html
<div class="eva-3-input-field">
  <div class="input-container">
    <input id="input-common" class="input-tag" placeholder="" />
    <label class="input-label" for="input-common">Nombre</label>
  </div>
</div>
```

##### Deshabilitado

```html
<div class="eva-3-input-field">
  <div class="input-container">
    <input id="input-disabled" class="input-tag" placeholder="" disabled />
    <label class="input-label" for="input-disabled">Nombre</label>
  </div>
</div>
```

##### Solo lectura

```html
<div class="eva-3-input-field -readonly">
  <div class="input-container">
    <input id="input-readonly" class="input-tag" placeholder="" readonly value="Ada Lovelace" />
    <label class="input-label" for="input-readonly">Nombre</label>
  </div>
</div>
```

##### Inválido (con helper)

```html
<div class="eva-3-input-field -invalid">
  <div class="input-container">
    <input id="input-invalid" class="input-tag" placeholder="" />
    <label class="input-label" for="input-invalid">Nombre</label>
    <span class="input-icon"></span>
  </div>
  <p class="validation-inline">Validation inline</p>
</div>
```

##### Con ícono (derecha)

```html
<div class="eva-3-input-field -icon">
  <div class="input-container">
    <input id="input-icon" class="input-tag" placeholder="" />
    <label class="input-label" for="input-icon">Nombre</label>
    <span class="input-icon">i</span>
  </div>
</div>
```

##### Con ícono a la izquierda

```html
<div class="eva-3-input-field -icon -left">
  <div class="input-container">
    <input id="input-icon-left" class="input-tag" placeholder="" />
    <label class="input-label" for="input-icon-left">Nombre</label>
    <span class="input-icon">i</span>
  </div>
</div>
```

##### Helper text

```html
<div>
  <div class="eva-3-input-field">
    <div class="input-container">
      <input id="input-with-helper" class="input-tag" placeholder="" />
      <label class="input-label" for="input-with-helper">Nombre</label>
    </div>
  </div>
  <p class="eva-3-caption">Helper text</p>
</div>
```

---

#### Compatibilidad :placeholder-shown (Safari)

El float del label depende de `:placeholder-shown`, que puede fallar en Safari. Para forzar el estado:

- `-empty`: fuerza el label en modo placeholder (input vacío).
- `-not-empty`: fuerza el label elevado (input con contenido).

Responsabilidad del integrador agregar/quitar estas clases según el estado del input en browsers sin soporte.

### React

#### Descripción
Campo de texto con label flotante. El label funciona como placeholder cuando está vacío y se eleva al enfocar o con contenido. Pensado para formularios de Checkout y Suppliers.

#### Estructura del componente

```jsx
<InputField
  label="Nombre"
  id="input-id"
  icon=""
  iconLeft={false}
  disabled={false}
  invalid={false}
  readOnly={false}
  className=""
  inputClasses=""
  placeholder="" // oculto, el label ocupa su lugar
  onChange={handleChange}
/>
```

---

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `label` | `string \| ReactNode` | **requerido** | Texto/slot que actúa como placeholder flotante. |
| `icon` | `string` | `''` | Nombre del ícono (se muestra a la derecha por defecto). |
| `iconLeft` | `boolean` | `false` | Mueve el ícono a la izquierda. |
| `disabled` | `boolean` | `false` | Estado deshabilitado. |
| `invalid` | `boolean` | `false` | Estado inválido (borde/error). |
| `readOnly` | `boolean` | `false` | Solo lectura (no editable). |
| `id` | `string` | `''` | Identificador para asociar con `label` y accesibilidad. |
| `className` | `string` | `''` | Clases extra en el contenedor. |
| `inputClasses` | `string` | `''` | Clases extra en el `<input>`. |
| `placeholder` | `string` | `''` | Placeholder oculto; el label cumple su función. |
| `value` | `any` | `undefined` | Valor controlado. |
| `defaultValue` | `any` | `undefined` | Valor por defecto (no controlado). |
| `onChange` | `function` | `undefined` | Handler de cambio. |
| `onFocus` | `function` | `undefined` | Handler de foco. |
| `onBlur` | `function` | `undefined` | Handler de blur. |
| `onMouseUp` | `function` | `undefined` | Handler mouse up. |
| `onMouseDown` | `function` | `undefined` | Handler mouse down. |

> Icon usa el componente `Icon` interno. Para validación usa `ValidationInline` (ver ejemplo).

---

#### Ejemplos

##### Input field default

```jsx
<InputField label="Nombre" id="input-common" />
```

---

##### Input field deshabilitado

```jsx
<InputField label="Nombre" disabled id="input-disabled" />
```

---

##### Input field solo lectura

```jsx
<InputField label="Nombre" readOnly id="input-readonly" value="Ada Lovelace" />
```

---

##### Input inválido (con ValidationInline)

```jsx
<ValidationInline message="Validation inline" invalid>
  <InputField label="Nombre" invalid id="input-invalid" />
</ValidationInline>
```

---

##### Input field con ícono

```jsx
<InputField label="Nombre" icon="info-circle" id="input-icon" />
```

```jsx
<InputField label="Nombre" icon="info-circle" iconLeft id="input-icon-left" />
```

---

##### Input field con helper text

```jsx
<div>
  <InputField label="Nombre" id="input-with-helper" />
  <Heading tag="p" variant="caption" marginTop="xsm">Helper text</Heading>
</div>
```

---

##### Fallback Safari (:placeholder-shown)

Usa clases en `className` si necesitas forzar el estado del label en browsers sin soporte:

```jsx
<InputField label="Nombre" id="input-with-classes" className="-empty" />
```

```jsx
<InputField label="Nombre" id="input-with-classes" className="-not-empty" />
```

---

## Label

### HTML

#### Descripción
Etiquetas decorativas tipo "ribbon" para mostrar descuentos, promociones, ofertas especiales y programas de loyalty. Posicionadas en esquinas de tarjetas/imágenes. Soportan múltiples variantes (green, purple, loyalty, compound, secret-deals, member-deals) y 4 posiciones de ribbon (top-left, top-right, bottom-left, bottom-right).

#### Estructura HTML

```html
<div class="eva-3-label -[size] -[ribbonPosition] -[variant]">
  <span class="label-container [-eva-3-bc-{color}]">
    <i class="eva-3-icon -[icon-name] label-icon"></i>
    <span class="eva-3-bold label-text [-linethrough]">-30%</span>
  </span>
  <!-- Container adicional para compound labels -->
  <span class="label-container [-eva-3-bc-{color}]">
    <i class="eva-3-icon -[icon-name] label-icon"></i>
    <span class="eva-3-bold label-text">%</span>
  </span>
</div>
```

- Clase base: `eva-3-label`.
- Modificadores de tamaño: `-sm`, `-md`.
- Modificadores de posición: `-top-left`, `-top-right`, `-bottom-left`, `-bottom-right`.
- Modificadores de variante: `-green`, `-purple`, `-loyalty`, `-compound`, `-secret-deals`, `-member-deals`, `-member-deals-logged`.
- Elementos internos: `label-container`, `label-icon`, `label-text`.

#### Tamaños

##### Small (`-sm`)

```html
<div class="eva-3-label -sm -top-left -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Height**: variable (definido en `$label-container-height-sm`).
- **Padding**: `$label-container-padding-sides-sm`.
- **Text**: `eva-text-as("p")` (párrafo).
- **Icon**: width/height `$icon-width-sm` / `$icon-height-sm`.

##### Medium (`-md`)

```html
<div class="eva-3-label -md -top-left -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Height**: `$label-container-height-md`.
- **Padding**: `$label-container-padding-sides-md`.
- **Text**: `eva-text-as("body-2")`.
- **Icon**: width/height `$icon-width-md` / `$icon-height-md`.

#### Posiciones de Ribbon

##### Top Left (`-top-left`)

```html
<div class="eva-3-label -md -top-left -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Padding-top**: `$label-tail-space-md` (o `-sm`).
- **Tail (triángulo)**: `border-left-color` coincide con background del label.
- **Border-radius**: top-left 0, bottom-left `$label-container-border_radius-size`.

##### Top Right (`-top-right`)

```html
<div class="eva-3-label -md -top-right -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Padding-top**: `$label-tail-space-md`.
- **Tail**: `border-bottom-color` coincide con background.
- **Border-radius**: top-right 0, bottom-right `$label-container-border_radius-size`.

##### Bottom Left (`-bottom-left`)

```html
<div class="eva-3-label -md -bottom-left -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Padding-bottom**: `$label-tail-space-md`.
- **Tail**: `border-top-color` coincide con background.
- **Border-radius**: top-left `$label-container-border_radius-size`, bottom-left 0.

##### Bottom Right (`-bottom-right`)

```html
<div class="eva-3-label -md -bottom-right -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Padding-bottom**: `$label-tail-space-md`.
- **Tail**: `border-right-color` coincide con background.
- **Border-radius**: top-right `$label-container-border_radius-size`, bottom-right 0.

#### Variantes

##### Green (descuento estándar)

```html
<div class="eva-3-label -md -top-left -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Background**: `$label-green`.
- **Color texto**: `--color-white`.
- **Uso**: Descuentos generales.

##### Purple (programa chanchito)

```html
<div class="eva-3-label -md -top-left -purple">
  <span class="label-container">
    <i class="eva-3-icon -pig-offer label-icon"></i>
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Background**: `$label-purple`.
- **Ícono**: `pig-offer`.
- **Uso**: Programa chanchito (ahorro).

##### Loyalty (programa de lealtad)

```html
<div class="eva-3-label -md -top-left -loyalty">
  <span class="label-container">
    <i class="eva-3-icon -loyalty-filled label-icon"></i>
    <span class="eva-3-bold label-text">Ahorrá 3200 puntos</span>
  </span>
</div>
```

- **Background**: `$label-loyalty`.
- **Ícono**: `loyalty-filled`.
- **Uso**: Exclusivo programa de lealtad.

##### Compound (descuento + incentivo)

```html
<div class="eva-3-label -md -top-left -compound">
  <span class="label-container">
    <span class="eva-3-bold label-text">-30%</span>
  </span>
  <span class="label-container -eva-3-bc-white">
    <i class="eva-3-icon -gift label-icon -eva-3-tc-red-3"></i>
    <span class="eva-3-bold label-text -eva-3-tc-gray-1">%</span>
  </span>
</div>
```

- **Primera sección**: background `$label-green`, texto blanco.
- **Segunda sección**: background blanco, borde `--color-neutral-300`, ícono `gift` rojo, texto gris.
- **Estructura**: Dos `label-container` consecutivos.
- **Uso**: Descuento + Secret Deal / incentivo adicional.

##### Secret Deals (incentivo login)

```html
<div class="eva-3-label -md -top-left -secret-deals">
  <span class="label-container">
    <i class="eva-3-icon -gift label-icon -eva-3-tc-red-3"></i>
    <span class="eva-3-bold label-text">-30%</span>
  </span>
</div>
```

- **Background**: `$label-secret-deals`.
- **Border**: `1px solid --color-neutral-300`.
- **Color texto**: `--color-neutral-700`.
- **Ícono**: `gift` rojo.
- **Tail doble**: `::before` (color label) + `::after` (borde neutral-300).
- **Uso**: Incentivo para iniciar sesión.

##### Member Deals (descuento no logueado)

```html
<div class="eva-3-label -md -top-left -member-deals">
  <span class="label-container -eva-3-bc-bubblegum-1">
    <span class="eva-3-bold label-text">%</span>
  </span>
  <span class="label-container">
    <i class="eva-3-icon -loyalty-filled label-icon"></i>
    <span class="eva-3-bold label-text">-15%</span>
  </span>
</div>
```

- **Primera sección**: background bubblegum-1, ícono `loyalty-filled`, texto secundario.
- **Segunda sección**: background principal (definido por posición), texto primario.
- **Uso**: Descuento exclusivo miembros (no logueado).

##### Member Deals Logged (descuento logueado)

```html
<div class="eva-3-label -md -top-left -member-deals-logged">
  <span class="label-container -eva-3-bc-bubblegum-1">
    <i class="eva-3-icon -loyalty-filled label-icon"></i>
    <span class="eva-3-bold label-text">%</span>
  </span>
  <span class="label-container">
    <span class="eva-3-bold label-text -linethrough">-15%</span>
  </span>
</div>
```

- **Texto primario**: tachado con clase `-linethrough` (pseudo-elemento `::before` con line-through).
- **Uso**: Descuento exclusivo miembros (logueado).

#### Notas de estilo (SCSS)

##### Mixin `label-tail`

```scss
@include label-tail($position: top-left, $color: transparent, $width: $tail-width-md, $height: $tail-height-md);
```

- Crea el triángulo decorativo (tail) con borders.
- Posiciones: top-left, top-right, bottom-left, bottom-right.
- Width/height ajustables por tamaño (`-sm`: `$tail-width-sm`, `-md`: `$tail-width-md`).

##### Border-radius

- **Containers**: `border-radius: $label-container-border_radius-half` (media rounded).
- **Esquina del tail**: border-radius 0 en la esquina del ribbon.
- **Esquina opuesta**: `$label-container-border_radius-size`.

##### Label-text `-linethrough`

```scss
.label-text.-linethrough::before {
  content: "";
  position: absolute;
  top: 50%;
  right: 0; left: 0;
  height: 3px;
  background-color: var(--color-success-100);
  transform: translateY(-2px);
}
```

##### Retrocompatibilidad

Clases `-eva-3-bc-green-3`, `-eva-3-bc-purple-4`, `-eva-3-bc-bubblegum-1` definen colores del tail para cada variante.

#### Accesibilidad

- **Texto descriptivo**: El texto del label debe ser claro y conciso (ej: "-30%", "Ahorrá puntos").
- **Contraste**: Asegurar contraste suficiente entre texto y background.
- **Ícono decorativo**: Si el ícono es decorativo, considerar `aria-hidden="true"`.
- **Context**: El label debe estar asociado a un producto/imagen para contexto visual.

#### Ejemplos completos

##### Green con tamaño small

```html
<div class="eva-3-label -sm -top-left -green">
  <span class="label-container">
    <span class="eva-3-bold label-text">-20%</span>
  </span>
</div>
```

##### Purple con ícono (medium)

```html
<div class="eva-3-label -md -top-right -purple">
  <span class="label-container">
    <i class="eva-3-icon -pig-offer label-icon"></i>
    <span class="eva-3-bold label-text">-15%</span>
  </span>
</div>
```

##### Loyalty con texto largo

```html
<div class="eva-3-label -md -bottom-left -loyalty">
  <span class="label-container">
    <i class="eva-3-icon -loyalty-filled label-icon"></i>
    <span class="eva-3-bold label-text">Ahorrá 5000 puntos</span>
  </span>
</div>
```

##### Compound label (descuento + gift)

```html
<div class="eva-3-label -md -top-left -compound">
  <span class="label-container">
    <span class="eva-3-bold label-text">-40%</span>
  </span>
  <span class="label-container -eva-3-bc-white">
    <i class="eva-3-icon -gift label-icon -eva-3-tc-red-3"></i>
    <span class="eva-3-bold label-text -eva-3-tc-gray-1">Secret Deal</span>
  </span>
</div>
```

##### Secret Deals

```html
<div class="eva-3-label -md -top-right -secret-deals">
  <span class="label-container">
    <i class="eva-3-icon -gift label-icon -eva-3-tc-red-3"></i>
    <span class="eva-3-bold label-text">%</span>
  </span>
</div>
```

##### Member Deals (no logueado)

```html
<div class="eva-3-label -md -bottom-right -member-deals">
  <span class="label-container -eva-3-bc-bubblegum-1">
    <span class="eva-3-bold label-text">%</span>
  </span>
  <span class="label-container">
    <i class="eva-3-icon -loyalty-filled label-icon"></i>
    <span class="eva-3-bold label-text">-25%</span>
  </span>
</div>
```

##### Member Deals Logged (tachado)

```html
<div class="eva-3-label -md -top-left -member-deals-logged">
  <span class="label-container -eva-3-bc-bubblegum-1">
    <i class="eva-3-icon -loyalty-filled label-icon"></i>
    <span class="eva-3-bold label-text">%</span>
  </span>
  <span class="label-container">
    <span class="eva-3-bold label-text -linethrough">-10%</span>
  </span>
</div>
```

### React

#### Descripción
Componente React para etiquetas decorativas tipo "ribbon" que muestran descuentos, promociones y ofertas. Se posicionan en esquinas de tarjetas/imágenes con diseño de cinta (tail triangular). Soporta 7 variantes (green, purple, loyalty, compound, secret-deals, member-deals, member-deals-logged) y 4 posiciones.

#### Instalación

```jsx
import Label from 'eva-main/client/src/components/Label/Label.jsx';
```

#### Props

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `size` | `'sm'` \| `'md'` | ✅ Sí | `'md'` | Tamaño del label (sm: pequeño, md: mediano) |
| `variant` | `'green'` \| `'loyalty'` \| `'purple'` \| `'compound'` \| `'secret-deals'` \| `'member-deals'` \| `'member-deals-logged'` | ✅ Sí | `'green'` | Variante de color/estilo |
| `ribbonPosition` | `'top-left'` \| `'top-right'` \| `'bottom-left'` \| `'bottom-right'` | ✅ Sí | `'top-left'` | Posición del ribbon en la tarjeta |
| `content` | `object` | No | `{ primary: '-30%', secondary: '%' }` | Objeto con contenido primary (texto principal) y secondary (texto secundario para compound) |
| `content.primary` | `string` | ✅ Sí | - | Texto principal del label |
| `content.secondary` | `string` | No | - | Texto secundario (solo para compound/member-deals) |
| `className` | `string` | No | `''` | Clases adicionales para el wrapper |

**Notas importantes**:
- `size`, `variant` y `ribbonPosition` son **requeridos**.
- `content.primary` es **requerido** dentro del objeto `content`.
- `content.secondary` es opcional, usado en labels compound/member-deals.

#### Uso básico

##### Label green simple

```jsx
<Label
  variant="green"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: '-30%',
  }}
/>
```

##### Label small

```jsx
<Label
  variant="green"
  ribbonPosition="top-left"
  size="sm"
  content={{
    primary: '-20%',
  }}
/>
```

#### Variantes

##### Green (descuento estándar)

```jsx
<Label
  variant="green"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: '-30%',
  }}
/>
```

**Uso**: Descuentos generales.

##### Purple (programa chanchito)

```jsx
<Label
  variant="purple"
  ribbonPosition="top-right"
  size="md"
  content={{
    primary: '-30%',
  }}
/>
```

**Uso**: Programa de ahorro "chanchito" (icon: `pig-offer`).

##### Loyalty (programa de lealtad)

```jsx
<Label
  variant="loyalty"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: 'Ahorrá 3200 puntos',
  }}
/>
```

**Uso**: Exclusivo para programa de lealtad (icon: `loyalty-filled`).

##### Compound (descuento + incentivo)

```jsx
<Label
  variant="compound"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: '-30%',
    secondary: '%',
  }}
/>
```

**Uso**: Descuento + Secret Deal. **Requiere `content.secondary`**.
- Primera sección: texto `primary` en verde con fondo verde.
- Segunda sección: texto `secondary` con ícono `gift` en fondo blanco.

##### Secret Deals (incentivo de login)

```jsx
<Label
  variant="secret-deals"
  ribbonPosition="top-right"
  size="md"
  content={{
    primary: '%',
  }}
/>
```

**Uso**: Incentivo para que el usuario inicie sesión (icon: `gift` rojo).

##### Member Deals (no logueado)

```jsx
<Label
  variant="member-deals"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: '-15%',
    secondary: '%',
  }}
/>
```

**Uso**: Descuento exclusivo para miembros, vista no logueado.
- Primera sección: `secondary` con ícono `loyalty-filled` en bubblegum-1.
- Segunda sección: `primary` en verde.

##### Member Deals Logged (logueado con tachado)

```jsx
<Label
  variant="member-deals-logged"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: '-15%',
    secondary: '%',
  }}
/>
```

**Uso**: Descuento exclusivo para miembros, vista logueado. El texto `primary` aparece **tachado** (clase `-linethrough`).

#### Posiciones del Ribbon

##### Top Left

```jsx
<Label
  variant="green"
  ribbonPosition="top-left"
  size="md"
  content={{ primary: '-30%' }}
/>
```

##### Top Right

```jsx
<Label
  variant="green"
  ribbonPosition="top-right"
  size="md"
  content={{ primary: '-30%' }}
/>
```

##### Bottom Left

```jsx
<Label
  variant="green"
  ribbonPosition="bottom-left"
  size="md"
  content={{ primary: '-30%' }}
/>
```

##### Bottom Right

```jsx
<Label
  variant="green"
  ribbonPosition="bottom-right"
  size="md"
  content={{ primary: '-30%' }}
/>
```

#### Tamaños

##### Small (`sm`)

```jsx
<Label
  variant="purple"
  ribbonPosition="top-left"
  size="sm"
  content={{ primary: '-30%' }}
/>
```

##### Medium (`md`)

```jsx
<Label
  variant="purple"
  ribbonPosition="top-left"
  size="md"
  content={{ primary: '-30%' }}
/>
```

#### Ejemplo en tarjeta de producto

```jsx
import React from 'react';
import Label from 'eva-main/client/src/components/Label/Label.jsx';

function ProductCard() {
  return (
    <div className="product-card" style={{ position: 'relative', width: '300px' }}>
      <Label
        variant="green"
        ribbonPosition="top-left"
        size="md"
        content={{ primary: '-40%' }}
      />
      <img src="/hotel.jpg" alt="Hotel" className="product-image" />
      <div className="product-info">
        <h3>Hotel Paradise</h3>
        <p className="price">$120 <span className="old-price">$200</span></p>
      </div>
    </div>
  );
}
```

#### Ejemplo con loyalty

```jsx
<div style={{ position: 'relative', width: '300px' }}>
  <Label
    variant="loyalty"
    ribbonPosition="top-right"
    size="md"
    content={{ primary: 'Ahorrá 5000 puntos' }}
  />
  <img src="/flight.jpg" alt="Vuelo" />
</div>
```

#### Ejemplo Compound

```jsx
<Label
  variant="compound"
  ribbonPosition="bottom-left"
  size="md"
  content={{
    primary: '-50%',
    secondary: 'Secret Deal',
  }}
/>
```

#### Ejemplo Member Deals (comparación)

##### No logueado

```jsx
<Label
  variant="member-deals"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: '-25%',
    secondary: '%',
  }}
/>
```

##### Logueado (tachado)

```jsx
<Label
  variant="member-deals-logged"
  ribbonPosition="top-left"
  size="md"
  content={{
    primary: '-25%',
    secondary: '%',
  }}
/>
```

#### Clases personalizadas

```jsx
<Label
  variant="green"
  ribbonPosition="top-left"
  size="md"
  content={{ primary: '-30%' }}
  className="-eva-3-mb-md custom-label"
/>
```

#### PropTypes

```jsx
Label.propTypes = {
  className: PropTypes.string,
  size: PropTypes.oneOf(['sm', 'md']).isRequired,
  variant: PropTypes.oneOf([
    'green',
    'loyalty',
    'purple',
    'compound',
    'secret-deals',
    'member-deals',
    'member-deals-logged',
  ]).isRequired,
  ribbonPosition: PropTypes.oneOf([
    'top-left',
    'top-right',
    'bottom-left',
    'bottom-right',
  ]).isRequired,
  content: PropTypes.shape({
    primary: PropTypes.string.isRequired,
    secondary: PropTypes.string,
  }),
};
```

#### Estructura renderizada

```jsx
// Variante simple (green, purple, loyalty, secret-deals)
<div className={`eva-3-label -${size} -${ribbonPosition} ${className} -${variant}`}>
  <span className="label-container">
    {/* Ícono condicional según variante */}
    {variant === 'secret-deals' && <Icon icon="gift" className="label-icon -eva-3-tc-red-3" />}
    {variant === 'purple' && <Icon icon="pig-offer" className="label-icon" />}
    {variant === 'loyalty' && <Icon icon="loyalty-filled" className="label-icon" />}
    <span className="eva-3-bold label-text">
      {content.primary}
    </span>
  </span>
</div>

// Variante compound
<div className={`eva-3-label -${size} -${ribbonPosition} ${className} -compound`}>
  <span className="label-container">
    <span className="eva-3-bold label-text">{content.primary}</span>
  </span>
  <span className="label-container -eva-3-bc-white">
    <Icon icon="gift" className="label-icon -eva-3-tc-red-3" />
    <span className="eva-3-bold label-text -eva-3-tc-gray-1">
      {content.secondary}
    </span>
  </span>
</div>

// Variante member-deals
<div className={`eva-3-label -${size} -${ribbonPosition} ${className} -compound`}>
  {/* Orden invertido según ribbonPositionIsLeft */}
  <span className="label-container -eva-3-bc-bubblegum-1">
    <Icon icon="loyalty-filled" className="label-icon" />
    <span className="eva-3-bold label-text">{content.secondary}</span>
  </span>
  <span className="label-container">
    <span className={`eva-3-bold label-text ${variant === 'member-deals-logged' ? '-linethrough' : ''}`}>
      {content.primary}
    </span>
  </span>
</div>
```

#### Lógica interna

El componente determina:
- **isCompound**: `variant === 'compound' || variant === 'member-deals' || variant === 'member-deals-logged'`.
- **ribbonPositionIsLeft**: `ribbonPosition === 'top-left' || ribbonPosition === 'bottom-left'`.
- **Orden de containers**: En compound, el orden cambia según `ribbonPositionIsLeft` para que el tail esté en el primer container visible.

#### Accesibilidad

##### Texto descriptivo

El texto debe ser claro y conciso (ej: "-30%", "Ahorrá 3200 puntos").

##### Contraste

Asegurar contraste suficiente entre texto y background (todos los labels usan texto blanco excepto secret-deals que usa neutral-700).

##### Íconos decorativos

Los íconos son decorativos (acompañan el texto principal). Si se requiere, agregar `aria-hidden="true"` al Icon:

```jsx
<Icon icon="gift" className="label-icon" aria-hidden="true" />
```

##### Contexto visual

El label debe estar dentro de un contexto visual (tarjeta, imagen) para que el usuario entienda a qué producto/oferta aplica el descuento.

#### Notas adicionales

- **Tail triangular**: El triángulo decorativo (tail) se crea con pseudo-elemento `::before` usando borders. Su color coincide con el background del label.
- **Secret-deals**: Usa doble tail (`::before` + `::after`) para simular borde también en el triángulo.
- **Member-deals order**: El orden de los `label-container` se invierte dinámicamente según `ribbonPositionIsLeft` para que el tail quede en el primer elemento visible.
- **Linethrough**: La clase `-linethrough` en `label-text` crea una línea tachada con pseudo-elemento `::before` (height 3px, color success-100).
- **Icon margin**: Los íconos tienen `margin-bottom: 2px` y si hay texto después, `margin-left: $spacing-2`.

#### Ejemplo completo (todas las variantes)

```jsx
import React from 'react';
import Label from 'eva-main/client/src/components/Label/Label.jsx';

function LabelShowcase() {
  return (
    <div className="label-showcase">
      <h3>Green</h3>
      <Label variant="green" ribbonPosition="top-left" size="md" content={{ primary: '-30%' }} />

      <h3>Purple</h3>
      <Label variant="purple" ribbonPosition="top-right" size="md" content={{ primary: '-20%' }} />

      <h3>Loyalty</h3>
      <Label variant="loyalty" ribbonPosition="top-left" size="md" content={{ primary: 'Ahorrá 5000 puntos' }} />

      <h3>Compound</h3>
      <Label variant="compound" ribbonPosition="bottom-left" size="md" content={{ primary: '-40%', secondary: 'Secret Deal' }} />

      <h3>Secret Deals</h3>
      <Label variant="secret-deals" ribbonPosition="top-right" size="md" content={{ primary: '%' }} />

      <h3>Member Deals (no logueado)</h3>
      <Label variant="member-deals" ribbonPosition="top-left" size="md" content={{ primary: '-25%', secondary: '%' }} />

      <h3>Member Deals Logged (tachado)</h3>
      <Label variant="member-deals-logged" ribbonPosition="bottom-right" size="md" content={{ primary: '-25%', secondary: '%' }} />
    </div>
  );
}
```

---

## LabelForm

### HTML

#### Descripción
Label para formularios con estilo uppercase, bold y letter-spacing. Se usa para identificar campos de formulario (Input, Select, Textarea, Checkbox, etc.). Soporta tamaños (sm, md, lg) y posicionamiento (bloque o inline). Siempre asociar con el `id` del campo usando el atributo `for`.

#### Estructura HTML

```html
<label class="eva-3-label-form [-sm|-md|-lg] [clases-adicionales]" for="input-id">
  Label de formulario
</label>
```

- Clase base: `eva-3-label-form`.
- Modificadores de tamaño: `-sm` (12px), `-md` (14px), `-lg` (14px).
- Atributo `for`: Asocia el label con el `id` del input/campo.

#### Uso básico

##### Label default (sin tamaño explícito)

```html
<label class="eva-3-label-form" for="default-input">
  Nombre
</label>
<div class="eva-3-input -lg">
  <div class="input-container">
    <input id="default-input" class="input-tag" type="text" placeholder="Ingresa tu nombre" />
  </div>
</div>
```

**Font-size default**: 12px (mismo que `-sm`).

#### Tamaños

##### Small (`-sm`)

```html
<label class="eva-3-label-form -sm" for="small-input">
  Email
</label>
<div class="eva-3-input -lg">
  <div class="input-container">
    <input id="small-input" class="input-tag" type="email" placeholder="email@ejemplo.com" />
  </div>
</div>
```

- **Font-size**: 12px.

##### Medium (`-md`)

```html
<label class="eva-3-label-form -md" for="medium-input">
  Teléfono
</label>
<div class="eva-3-input -lg">
  <div class="input-container">
    <input id="medium-input" class="input-tag" type="tel" placeholder="+54 11 1234-5678" />
  </div>
</div>
```

- **Font-size**: 14px.

##### Large (`-lg`)

```html
<label class="eva-3-label-form -lg" for="large-input">
  Dirección
</label>
<div class="eva-3-input -lg">
  <div class="input-container">
    <input id="large-input" class="input-tag" type="text" placeholder="Calle 123" />
  </div>
</div>
```

- **Font-size**: 14px (mismo que `-md`).

#### Posicionamiento

##### Label arriba (bloque)

```html
<label class="eva-3-label-form -eva-3-mb-sm" for="block-input">
  Nombre completo
</label>
<div class="eva-3-input -lg">
  <div class="input-container">
    <input id="block-input" class="input-tag" type="text" placeholder="Juan Pérez" />
  </div>
</div>
```

**Margen bottom**: Usar utility classes como `-eva-3-mb-sm` (margin-bottom small).

##### Label inline (a un lado)

```html
<div class="-eva-3-valign">
  <label class="eva-3-label-form -eva-3-mr-sm" for="inline-input">
    Edad
  </label>
  <div class="eva-3-input -md">
    <div class="input-container">
      <input id="inline-input" class="input-tag" type="number" placeholder="25" />
    </div>
  </div>
</div>
```

**Alineación vertical**: Usar `-eva-3-valign` (utility para vertical-align).
**Margen right**: Usar `-eva-3-mr-sm` (margin-right small).

#### Uso con Checkbox

```html
<label class="eva-3-label-form">
  <input type="checkbox" id="terms-checkbox" />
  <span>Acepto los términos y condiciones</span>
</label>
```

**Nota**: Para Checkbox, el `for` NO es necesario si el input está **dentro** del label (estructura wrapper). El label genera el foco automáticamente.

#### Uso con Input

##### Ejemplo completo (label arriba)

```html
<div>
  <label class="eva-3-label-form -md -eva-3-mb-sm" for="complete-input">
    Correo electrónico
  </label>
  <div class="eva-3-input -lg">
    <div class="input-container">
      <input
        id="complete-input"
        class="input-tag"
        type="email"
        placeholder="tu@email.com"
      />
    </div>
  </div>
</div>
```

##### Ejemplo inline (label a la izquierda)

```html
<div class="-eva-3-valign">
  <label class="eva-3-label-form -sm -eva-3-mr-sm" for="inline-example">
    Código postal
  </label>
  <div class="eva-3-input -md">
    <div class="input-container">
      <input
        id="inline-example"
        class="input-tag"
        type="text"
        placeholder="1000"
      />
    </div>
  </div>
</div>
```

#### Notas de estilo (SCSS)

##### Propiedades

```scss
.eva-3-label-form {
  display: inline-block;
  color: var(--color-neutral-800);
  font-size: 12px; // Default
  font-weight: 500; // Medium/Bold
  text-transform: uppercase;
  letter-spacing: 1pt;
}
```

- **Text-transform**: uppercase (MAYÚSCULAS).
- **Letter-spacing**: 1pt (espaciado entre letras).
- **Font-weight**: 500 (Medium/Bold).
- **Color**: `--color-neutral-800` (gris oscuro).

##### Tamaños

- **-sm**: 12px.
- **-md**: 14px.
- **-lg**: 14px (mismo que `-md`).

##### Responsive

Actualmente **NO** hay variaciones responsive específicas (el código comentado muestra que hubo un intento previo). El tamaño es fijo por clase.

#### Accesibilidad

##### Atributo `for` obligatorio

**SIEMPRE** usar el atributo `for` asociado al `id` del input:

```html
<label for="my-input">Nombre</label>
<input id="my-input" />
```

Esto permite:
- Click en el label para hacer focus en el input.
- Screen readers asocien correctamente label e input.

##### Excepción: Label wrapper

Si el input está **dentro** del label, el `for` NO es necesario:

```html
<label>
  Nombre
  <input type="text" />
</label>
```

##### Uppercase y legibilidad

El texto en **uppercase** reduce la legibilidad. Usar textos cortos y claros (ej: "NOMBRE", "EMAIL", "TELÉFONO").

##### Color de contraste

El color `--color-neutral-800` tiene suficiente contraste sobre fondo blanco (ratio > 4.5:1 para textos pequeños).

#### Ejemplos completos

##### Formulario con múltiples campos

```html
<form>
  <!-- Campo 1: Nombre -->
  <div class="-eva-3-mb-md">
    <label class="eva-3-label-form -md -eva-3-mb-sm" for="form-name">
      Nombre completo
    </label>
    <div class="eva-3-input -lg">
      <div class="input-container">
        <input
          id="form-name"
          class="input-tag"
          type="text"
          placeholder="Juan Pérez"
        />
      </div>
    </div>
  </div>

  <!-- Campo 2: Email -->
  <div class="-eva-3-mb-md">
    <label class="eva-3-label-form -md -eva-3-mb-sm" for="form-email">
      Email
    </label>
    <div class="eva-3-input -lg">
      <div class="input-container">
        <input
          id="form-email"
          class="input-tag"
          type="email"
          placeholder="email@ejemplo.com"
        />
      </div>
    </div>
  </div>

  <!-- Campo 3: Teléfono (inline) -->
  <div class="-eva-3-mb-md -eva-3-valign">
    <label class="eva-3-label-form -sm -eva-3-mr-sm" for="form-phone">
      Teléfono
    </label>
    <div class="eva-3-input -md">
      <div class="input-container">
        <input
          id="form-phone"
          class="input-tag"
          type="tel"
          placeholder="+54 11"
        />
      </div>
    </div>
  </div>

  <!-- Campo 4: Checkbox -->
  <div class="-eva-3-mb-lg">
    <label class="eva-3-label-form">
      <input type="checkbox" id="form-terms" />
      <span>Acepto los términos y condiciones</span>
    </label>
  </div>

  <button type="submit" class="eva-3-button -lg -primary">
    Enviar
  </button>
</form>
```

##### Label con helper text

```html
<div>
  <label class="eva-3-label-form -md -eva-3-mb-sm" for="helper-input">
    Contraseña
  </label>
  <div class="eva-3-input -lg -eva-3-mb-sm">
    <div class="input-container">
      <input
        id="helper-input"
        class="input-tag"
        type="password"
        placeholder="Contraseña"
      />
    </div>
  </div>
  <p class="eva-3-body-2 -eva-3-tc-gray-1">
    Mínimo 8 caracteres, incluir mayúsculas y números
  </p>
</div>
```

##### Label con Input inválido

```html
<div>
  <label class="eva-3-label-form -md -eva-3-mb-sm" for="invalid-input">
    Email
  </label>
  <div class="eva-3-input -lg -invalid -eva-3-mb-sm">
    <div class="input-container">
      <input
        id="invalid-input"
        class="input-tag"
        type="email"
        placeholder="email@ejemplo.com"
        aria-invalid="true"
        aria-describedby="invalid-error"
      />
    </div>
  </div>
  <span id="invalid-error" class="eva-3-body-2 -eva-3-tc-error-500">
    Por favor ingresa un email válido
  </span>
</div>
```

### React

#### Descripción
Componente React para labels de formulario con estilo uppercase, bold y letter-spacing. Se usa para identificar campos (Input, Select, Textarea, Checkbox, etc.). Simple wrapper del `<label>` HTML con estilos predefinidos.

#### Instalación

```jsx
import LabelForm from 'eva-main/client/src/components/LabelForm/LabelForm.jsx';
```

#### Props

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `children` | `string` \| `node` | ✅ Sí | `'Label del elemento'` | Contenido del label (texto o JSX) |
| `htmlFor` | `string` | No | - | ID del input asociado (equivalente al atributo `for` HTML) |
| `className` | `string` | No | `''` | Clases adicionales para el label |

**Nota**: `children` es **requerido**. Siempre proporcionar `htmlFor` para accesibilidad.

#### Uso básico

##### Label simple

```jsx
<LabelForm htmlFor="name-input">
  Nombre completo
</LabelForm>
```

##### Con Input

```jsx
import LabelForm from 'eva-main/client/src/components/LabelForm/LabelForm.jsx';
import Input from 'eva-main/client/src/components/Input/Input.jsx';

<div>
  <LabelForm htmlFor="email-input" marginBottom="sm">
    Email
  </LabelForm>
  <Input size="lg" id="email-input" placeholder="tu@email.com" />
</div>
```

#### Tamaños

##### Small (`-sm`)

```jsx
<LabelForm htmlFor="small-input" className="-sm" marginBottom="sm">
  Código postal
</LabelForm>
<Input size="md" id="small-input" />
```

##### Medium (`-md`)

```jsx
<LabelForm htmlFor="medium-input" className="-md" marginBottom="sm">
  Teléfono
</LabelForm>
<Input size="lg" id="medium-input" />
```

##### Large (`-lg`)

```jsx
<LabelForm htmlFor="large-input" className="-lg" marginBottom="sm">
  Dirección
</LabelForm>
<Input size="lg" id="large-input" />
```

**Nota**: `-md` y `-lg` tienen el mismo font-size (14px).

#### Posicionamiento

##### Label arriba (bloque)

```jsx
<div>
  <LabelForm htmlFor="block-input" marginBottom="sm">
    Nombre
  </LabelForm>
  <Input size="lg" id="block-input" placeholder="Juan Pérez" />
</div>
```

**Uso con utilities HOC**: `marginBottom="sm"` (agrega `-eva-3-mb-sm`).

##### Label inline (a un lado)

```jsx
<div className="-eva-3-valign">
  <LabelForm htmlFor="inline-input" marginRight="sm">
    Edad
  </LabelForm>
  <Input size="md" id="inline-input" type="number" placeholder="25" />
</div>
```

**Alineación vertical**: wrapper con `-eva-3-valign`.
**Margen right**: `marginRight="sm"` (agrega `-eva-3-mr-sm`).

#### Uso con Checkbox

```jsx
import Checkbox from 'eva-main/client/src/components/Checkbox/Checkbox.jsx';

<Checkbox
  id="terms-checkbox"
  label="Acepto los términos y condiciones"
  labelForm
/>
```

**Nota**: El component Checkbox tiene prop `labelForm` que internamente usa LabelForm. NO es necesario envolver Checkbox con LabelForm manualmente.

#### Ejemplo con InputField

```jsx
import LabelForm from 'eva-main/client/src/components/LabelForm/LabelForm.jsx';
import InputField from 'eva-main/client/src/components/InputField/InputField.jsx';

<div>
  <LabelForm htmlFor="inputfield-example" marginBottom="sm">
    Nombre
  </LabelForm>
  <InputField label="Nombre completo" id="inputfield-example" />
</div>
```

**Nota**: InputField ya tiene su label integrado (flotante), por lo que NO requiere LabelForm externo.

#### Con utility classes

```jsx
<LabelForm
  htmlFor="custom-input"
  className="-md custom-class"
  marginBottom="md"
  marginTop="sm"
>
  Campo personalizado
</LabelForm>
```

**Utilities disponibles** (vía HOC `withUtilities`):
- `marginTop`, `marginBottom`, `marginLeft`, `marginRight`: `'xsm'`, `'sm'`, `'md'`, `'lg'`, `'xlg'`.
- `paddingTop`, `paddingBottom`, etc.

#### Formulario completo

```jsx
import React, { useState } from 'react';
import LabelForm from 'eva-main/client/src/components/LabelForm/LabelForm.jsx';
import Input from 'eva-main/client/src/components/Input/Input.jsx';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form data:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Nombre */}
      <div className="-eva-3-mb-md">
        <LabelForm htmlFor="form-name" marginBottom="sm">
          Nombre completo
        </LabelForm>
        <Input
          size="lg"
          id="form-name"
          value={formData.name}
          onChange={handleChange('name')}
          placeholder="Juan Pérez"
        />
      </div>

      {/* Email */}
      <div className="-eva-3-mb-md">
        <LabelForm htmlFor="form-email" marginBottom="sm">
          Email
        </LabelForm>
        <Input
          size="lg"
          type="email"
          id="form-email"
          value={formData.email}
          onChange={handleChange('email')}
          placeholder="email@ejemplo.com"
        />
      </div>

      {/* Teléfono (inline) */}
      <div className="-eva-3-mb-md -eva-3-valign">
        <LabelForm htmlFor="form-phone" marginRight="sm">
          Teléfono
        </LabelForm>
        <Input
          size="md"
          type="tel"
          id="form-phone"
          value={formData.phone}
          onChange={handleChange('phone')}
          placeholder="+54 11"
        />
      </div>

      <button type="submit" className="eva-3-button -lg -primary">
        Enviar
      </button>
    </form>
  );
}
```

#### PropTypes

```jsx
LabelForm.propTypes = {
  children: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
  className: PropTypes.string,
  htmlFor: PropTypes.string,
};
```

#### Estructura renderizada

```jsx
<label className={`eva-3-label-form ${className}`} htmlFor={htmlFor}>
  {children}
</label>
```

Simple wrapper del `<label>` HTML con clase `eva-3-label-form` y props dinámicas.

#### Accesibilidad

##### htmlFor obligatorio

**SIEMPRE** proporcionar `htmlFor` asociado al `id` del input:

```jsx
<LabelForm htmlFor="my-input">Nombre</LabelForm>
<Input id="my-input" size="lg" />
```

Esto permite:
- Click en el label para hacer focus en el input.
- Screen readers asocien correctamente label e input.

##### Excepción: Label wrapper

Si el input está **dentro** del label (estructura wrapper), `htmlFor` NO es necesario:

```jsx
<LabelForm>
  Nombre
  <input type="text" />
</LabelForm>
```

##### Uppercase y legibilidad

El texto en **uppercase** (CSS: `text-transform: uppercase`) reduce legibilidad. Usar textos **cortos y claros**:

- ✅ "NOMBRE", "EMAIL", "TELÉFONO"
- ❌ "POR FAVOR INGRESA TU NOMBRE COMPLETO AQUÍ"

##### Color de contraste

El color `--color-neutral-800` tiene suficiente contraste sobre fondo blanco (ratio > 4.5:1).

#### Notas adicionales

- **Simplicidad**: Es un wrapper muy simple del `<label>` HTML. La mayoría de la funcionalidad viene del CSS (uppercase, letter-spacing, font-weight).
- **WithUtilities HOC**: Permite usar props como `marginBottom="sm"` en lugar de clases manuales.
- **Children flexible**: Acepta texto plano o JSX (nodes).
- **Default children**: Si no se pasa children, el default es `'Label del elemento'` (pero PropTypes lo marca como requerido, así que siempre se debe pasar).

#### Ejemplo avanzado (formulario con validación)

```jsx
import React, { useState } from 'react';
import LabelForm from 'eva-main/client/src/components/LabelForm/LabelForm.jsx';
import Input from 'eva-main/client/src/components/Input/Input.jsx';
import Heading from 'eva-main/client/src/components/Heading/Heading.jsx';

function AdvancedForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const validateEmail = (value) => {
    if (!/\S+@\S+\.\S+/.test(value)) {
      setError('Email inválido');
    } else {
      setError('');
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    validateEmail(value);
  };

  return (
    <div>
      <LabelForm htmlFor="email-validation" marginBottom="sm">
        Email
      </LabelForm>
      <Input
        size="lg"
        type="email"
        id="email-validation"
        value={email}
        onChange={handleChange}
        invalid={!!error}
        placeholder="tu@email.com"
        aria-invalid={!!error}
        aria-describedby={error ? 'email-error' : undefined}
        className="-eva-3-mb-sm"
      />
      {error && (
        <Heading
          tag="p"
          variant="body-2"
          id="email-error"
          className="-eva-3-tc-error-500"
        >
          {error}
        </Heading>
      )}
    </div>
  );
}
```

#### Comparación con Input label prop

| Feature | LabelForm (externo) | Input label prop (integrado) |
|---------|---------------------|------------------------------|
| Estructura | Label + Input separados | Label dentro de Input |
| Estilo | Uppercase, bold, letter-spacing | Depende del Input (no uppercase) |
| Flexibilidad | ✅ Alta (puedes agregar cualquier cosa entre label e input) | ❌ Baja (label renderizado internamente) |
| Uso recomendado | Formularios tradicionales, layout personalizado | Formularios simples, rápido setup |
| Use case | LabelForm + Input clásico | Input con `label` prop + `labelForm={true}` |

```jsx
// Opción 1: LabelForm externo (más flexible)
<LabelForm htmlFor="opt1" marginBottom="sm">Nombre</LabelForm>
<Input size="lg" id="opt1" />

// Opción 2: Input con label integrado (más simple)
<Input size="lg" label="Nombre" labelForm={true} id="opt2" />
```

---

## Loader

### HTML

#### Descripción
Indicador de carga animado (spinner circular) para mostrar mientras se cargan recursos. Soporta 2 tamaños (medium default, large), color blanco para fondos oscuros, texto opcional debajo, y opción de pausar la animación para optimizar performance.

#### Estructura HTML

```html
<div class="eva-3-loader [-lg] [-white] [-stop] [clases-adicionales]">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
  <span class="loader-label [-lg]">Cargando...</span>
</div>
```

- Clase base: `eva-3-loader`.
- Modificadores de tamaño: `-lg` (large, 42px), sin clase (medium, 34px).
- Modificadores de color: `-white` (para fondos oscuros).
- Modificadores de estado: `-stop` (pausa la animación).
- Label opcional: `loader-label` (texto debajo del spinner).

#### Uso básico

##### Loader default (medium)

```html
<div class="eva-3-loader">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
</div>
```

- **Tamaño**: 34px x 34px.
- **Color**: `--brand-primary-3` (azul).

#### Tamaños

##### Medium (default, sin clase)

```html
<div class="eva-3-loader">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
</div>
```

- **Tamaño**: 34px x 34px.
- **Border-width del spinner**: 3px.

##### Large (`-lg`)

```html
<div class="eva-3-loader -lg">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
</div>
```

- **Tamaño**: 42px x 42px.
- **Border-width del spinner**: 4px.

#### Variantes

##### Color blanco (`-white`)

```html
<div class="eva-3-loader -white">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
</div>
```

**Uso**: Para fondos oscuros (ej: modals con overlay oscuro, backgrounds oscuros).
- **Border color**: `--color-white`.
- **Circle after color**: `--color-white`.

##### Con texto (label)

```html
<div class="eva-3-loader">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
  <span class="loader-label">Cargando...</span>
</div>
```

- **Texto**: `loader-label` con margin-top `$spacing-2`.
- **Font**: `subtitle-s` (texto pequeño, medium weight).
- **Color**: `--brand-primary-3` (mismo que spinner).

##### Label large (`-lg`)

```html
<div class="eva-3-loader -lg">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
  <span class="loader-label -lg">Cargando recursos...</span>
</div>
```

- **Font**: `h6` (heading 6, más grande).
- **Margin-top**: Mismo que medium.

**Nota**: La clase `-lg` se aplica **también** al `loader-label` para mantener proporciones.

##### Animación pausada (`-stop`)

```html
<div class="eva-3-loader -stop">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
</div>
```

**Uso**: Para **optimizar performance** cuando el loader no está visible (ej: en tabs ocultos, modals cerrados).
- **Animación**: `animation: none !important` en todos los elementos animados.

**Importante**: Recordar **quitar** la clase `-stop` cuando el loader vuelva a ser visible.

#### Combinaciones

##### Large + white

```html
<div class="eva-3-loader -lg -white">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
</div>
```

##### Large + white + label

```html
<div class="eva-3-loader -lg -white">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
  <span class="loader-label -lg">Procesando...</span>
</div>
```

**Nota**: Agregar clase `-lg` también al label para font-size apropiado.

##### Medium + label + stop

```html
<div class="eva-3-loader -stop">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
  <span class="loader-label">Pausado</span>
</div>
```

#### Notas de estilo (SCSS)

##### Animaciones

###### `eva-loader-rotate`

```scss
@keyframes eva-loader-rotate {
  to { transform: rotate(360deg); }
}
```

- Aplicada a: `loader-container`.
- Duración: `1568ms` linear infinite.
- Efecto: Rotación continua del contenedor (360°).

###### `loader-mask`

```scss
@keyframes loader-mask {
  12.5% { transform: rotate(135deg);  }
  25% { transform: rotate(270deg);  }
  37.5% { transform: rotate(405deg);  }
  50% { transform: rotate(540deg);  }
  62.5% { transform: rotate(675deg);  }
  75% { transform: rotate(810deg);  }
  87.5% { transform: rotate(945deg);  }
  to { transform: rotate(1080deg); }
}
```

- Aplicada a: `loader-spinner`.
- Duración: `5332ms` cubic-bezier(0.4, 0, 0.2, 1) infinite both.
- Efecto: Rotación progresiva (8 pasos hasta 1080°).

###### `left-spin` y `right-spin`

```scss
@keyframes left-spin {
  from { transform: rotate(130deg); }
  50% { transform: rotate(-5deg); }
  to { transform: rotate(130deg); }
}

@keyframes right-spin {
  from { transform: rotate(-130deg); }
  50% { transform: rotate(5deg); }
  to { transform: rotate(-130deg); }
}
```

- Aplicadas a: `spinner-circle` dentro de `spinner-left` y `spinner-right`.
- Duración: `1333ms` cubic-bezier(0.4, 0, 0.2, 1) infinite both.
- Efecto: Oscilación de los círculos (left: 130° → -5° → 130°, right: -130° → 5° → -130°).

##### Estructura del spinner

- **loader-container**: Contenedor rotante (animation `eva-loader-rotate`).
- **loader-spinner**: Máscara rotante (animation `loader-mask`), color `--brand-primary-3`.
- **spinner-container**: Mitad izquierda/derecha (overflow hidden).
- **spinner-circle**: Semicírculo con border (animation `left-spin`/`right-spin`), pseudo-elemento `::after` con dot en el extremo.

##### Tamaños

- **Medium**: 34px container, 3px border.
- **Large**: 42px container, 4px border.

##### Label font

- **Medium**: `subtitle-s` (texto pequeño).
- **Large**: `h6` (heading 6).
- **Color**: `--brand-primary-3` (azul) o `--color-white` (si `-white`).

#### Accesibilidad

##### Texto alternativo (label)

Si el loader tiene texto (`loader-label`), es suficiente para screen readers. Si **NO** tiene texto, agregar `aria-label`:

```html
<div class="eva-3-loader" aria-label="Cargando">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
</div>
```

##### Role y aria-live

Para anunciar cambios de estado:

```html
<div class="eva-3-loader" role="status" aria-live="polite" aria-label="Cargando contenido">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
  <span class="loader-label">Cargando...</span>
</div>
```

- `role="status"`: Indica región de estado.
- `aria-live="polite"`: Anuncia cambios cuando el screen reader esté libre.

##### Animación y motion sickness

Usuarios con `prefers-reduced-motion` pueden experimentar mareos con animaciones continuas. Considerar pausar animación:

```css
@media (prefers-reduced-motion: reduce) {
  .eva-3-loader {
    animation: none !important;
  }
  .eva-3-loader * {
    animation: none !important;
  }
}
```

#### Ejemplos completos

##### Loader centrado en página

```html
<div style="display: flex; justify-content: center; align-items: center; height: 100vh;">
  <div class="eva-3-loader -lg">
    <div class="loader-container">
      <div class="loader-spinner">
        <div class="spinner-container spinner-left">
          <div class="spinner-circle"></div>
        </div>
        <div class="spinner-container spinner-right">
          <div class="spinner-circle"></div>
        </div>
      </div>
    </div>
    <span class="loader-label -lg">Cargando...</span>
  </div>
</div>
```

##### Loader en modal (fondo oscuro)

```html
<div class="modal-overlay" style="background: rgba(0,0,0,0.8);">
  <div class="modal-content">
    <div class="eva-3-loader -lg -white">
      <div class="loader-container">
        <div class="loader-spinner">
          <div class="spinner-container spinner-left">
            <div class="spinner-circle"></div>
          </div>
          <div class="spinner-container spinner-right">
            <div class="spinner-circle"></div>
          </div>
        </div>
      </div>
      <span class="loader-label -lg">Procesando pago...</span>
    </div>
  </div>
</div>
```

##### Loader en botón (inline)

```html
<button class="eva-3-button -lg -primary" disabled style="display: flex; align-items: center; gap: 8px;">
  <div class="eva-3-loader" style="display: inline-block;">
    <div class="loader-container">
      <div class="loader-spinner">
        <div class="spinner-container spinner-left">
          <div class="spinner-circle"></div>
        </div>
        <div class="spinner-container spinner-right">
          <div class="spinner-circle"></div>
        </div>
      </div>
    </div>
  </div>
  Enviando...
</button>
```

##### Loader con control de animación (JavaScript)

```html
<div id="my-loader" class="eva-3-loader -lg -stop">
  <div class="loader-container">
    <div class="loader-spinner">
      <div class="spinner-container spinner-left">
        <div class="spinner-circle"></div>
      </div>
      <div class="spinner-container spinner-right">
        <div class="spinner-circle"></div>
      </div>
    </div>
  </div>
  <span class="loader-label -lg">Cargando...</span>
</div>

<script>
  const loader = document.getElementById('my-loader');
  // Reanudar animación
  loader.classList.remove('-stop');
  
  // Pausar animación (después de 5 segundos)
  setTimeout(() => {
    loader.classList.add('-stop');
  }, 5000);
</script>
```

### React

#### Descripción
Componente React para indicador de carga animado (spinner circular). Muestra estado de carga mientras se procesan recursos. Soporta tamaños (medium, large), color blanco para fondos oscuros, texto opcional, y control de animación.

#### Instalación

```jsx
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';
```

#### Props

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `size` | `''` \| `'sm'` \| `'lg'` | No | `''` | Tamaño del loader (vacío: medium 34px, 'lg': large 42px, 'sm': deprecado) |
| `white` | `boolean` | No | `false` | Si `true`, color blanco (para fondos oscuros) |
| `stop` | `boolean` | No | `false` | Si `true`, pausa la animación (optimización performance) |
| `label` | `string` | No | `''` | Texto debajo del loader (ej: "Cargando...") |
| `className` | `string` | No | `''` | Clases adicionales para el wrapper |

**Nota**: `size='sm'` está **deprecado**, usar `size=''` (medium) o `size='lg'` (large).

#### Uso básico

##### Loader default (medium)

```jsx
<Loader />
```

- **Tamaño**: 34px x 34px.
- **Color**: azul (`--brand-primary-3`).

##### Loader large

```jsx
<Loader size="lg" />
```

- **Tamaño**: 42px x 42px.
- **Border-width**: 4px (vs 3px en medium).

#### Variantes

##### Color blanco

```jsx
<Loader white />
```

**Uso**: Fondos oscuros (modals con overlay, backgrounds oscuros).

```jsx
<div style={{ background: '#333', padding: '50px', textAlign: 'center' }}>
  <Loader white />
</div>
```

##### Con texto (label)

```jsx
<Loader label="Cargando..." />
```

**Label**:
- Texto debajo del spinner.
- Color: azul (`--brand-primary-3`) o blanco (si `white={true}`).
- Font-size: `subtitle-s` (medium) o `h6` (large).

##### Large + white + label

```jsx
<Loader size="lg" white label="Procesando pago..." />
```

##### Animación pausada

```jsx
<Loader stop />
```

**Uso**: **Optimizar performance** cuando el loader no está visible:
- Tabs ocultos.
- Modals cerrados.
- Elementos fuera del viewport.

**Importante**: Quitar `stop={true}` cuando el loader vuelva a ser visible.

#### Ejemplos

##### Loader centrado en página

```jsx
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';

function LoadingPage() {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
    }}>
      <Loader size="lg" label="Cargando contenido..." />
    </div>
  );
}
```

##### Loader en modal (fondo oscuro)

```jsx
import React, { useState } from 'react';
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';

function PaymentModal() {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = () => {
    setIsProcessing(true);
    // Simular pago
    setTimeout(() => {
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div>
      <button onClick={handlePayment}>Pagar</button>
      
      {isProcessing && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
        }}>
          <Loader size="lg" white label="Procesando pago..." />
        </div>
      )}
    </div>
  );
}
```

##### Loader en botón (inline)

```jsx
import React, { useState } from 'react';
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';

function SubmitButton() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    setIsLoading(true);
    // Simular envío
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <button
      className="eva-3-button -lg -primary"
      onClick={handleSubmit}
      disabled={isLoading}
      style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
    >
      {isLoading && <Loader style={{ display: 'inline-block' }} />}
      {isLoading ? 'Enviando...' : 'Enviar'}
    </button>
  );
}
```

##### Loader con control de animación

```jsx
import React, { useState, useEffect } from 'react';
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';

function TabPanel({ isActive }) {
  return (
    <div>
      {/* Pausar animación cuando tab no está activo */}
      <Loader stop={!isActive} label="Cargando datos..." />
    </div>
  );
}

function TabsExample() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <button onClick={() => setActiveTab(0)}>Tab 1</button>
      <button onClick={() => setActiveTab(1)}>Tab 2</button>
      
      {activeTab === 0 && <TabPanel isActive={true} />}
      {activeTab === 1 && <TabPanel isActive={false} />}
    </div>
  );
}
```

##### Loader condicional (fetch data)

```jsx
import React, { useState, useEffect } from 'react';
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';

function DataFetcher() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(res => res.json())
      .then(data => {
        setData(data);
        setIsLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <Loader size="lg" label="Cargando datos..." />
      </div>
    );
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Datos cargados:</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
```

##### Loader con utilities (margin, padding)

```jsx
<Loader
  size="lg"
  label="Cargando..."
  marginTop="lg"
  marginBottom="md"
  className="custom-loader"
/>
```

**Utilities disponibles** (vía HOC `withUtilities`):
- `marginTop`, `marginBottom`, `marginLeft`, `marginRight`
- `paddingTop`, `paddingBottom`, etc.

#### PropTypes

```jsx
Loader.propTypes = {
  size: PropTypes.oneOf(['', 'sm', 'lg']),
  white: PropTypes.bool,
  stop: PropTypes.bool,
  className: PropTypes.string,
  label: PropTypes.string,
};
```

#### Estructura renderizada

```jsx
<div className={`eva-3-loader ${classes} ${className}`}>
  <div className="loader-container">
    <div className="loader-spinner">
      <div className="spinner-container spinner-left">
        <div className="spinner-circle" />
      </div>
      <div className="spinner-container spinner-right">
        <div className="spinner-circle" />
      </div>
    </div>
  </div>
  <span className={`loader-label -${size}`}>{label}</span>
</div>
```

**Clases dinámicas** (via `classResolver`):
- `-lg`: si `size='lg'`
- `-white`: si `white={true}`
- `-stop`: si `stop={true}`

#### Accesibilidad

##### Texto alternativo (label)

Si el loader tiene `label`, es suficiente para screen readers. Si **NO** tiene label, agregar `aria-label`:

```jsx
<Loader aria-label="Cargando contenido" />
```

##### Role y aria-live

Para anunciar cambios de estado:

```jsx
<div role="status" aria-live="polite">
  <Loader label="Cargando..." />
</div>
```

- `role="status"`: Indica región de estado.
- `aria-live="polite"`: Anuncia cambios cuando el screen reader esté libre.

##### Prefers-reduced-motion

Usuarios con `prefers-reduced-motion` pueden experimentar mareos con animaciones continuas. El CSS debería pausar animaciones:

```css
@media (prefers-reduced-motion: reduce) {
  .eva-3-loader,
  .eva-3-loader * {
    animation: none !important;
  }
}
```

**Alternativa en React**:

```jsx
import React, { useEffect, useState } from 'react';
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';

function AccessibleLoader() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return <Loader stop={prefersReducedMotion} label="Cargando..." />;
}
```

#### Notas adicionales

- **Animaciones**: Combinación de 3 keyframes (`eva-loader-rotate`, `loader-mask`, `left-spin`/`right-spin`) para efecto fluido.
- **Performance**: Usar `stop={true}` cuando el loader no está visible para pausar animaciones (reduce CPU/GPU usage).
- **Label size**: La clase de tamaño (`-lg`) se aplica automáticamente al `loader-label` para mantener proporciones.
- **ClassResolver**: Utility function que convierte objeto de props booleanas en clases CSS (ej: `{'-lg': true, '-white': true}` → `"-lg -white"`).

#### Comparación de tamaños

| Size | Container | Border Width | Label Font |
|------|-----------|--------------|------------|
| `''` (medium) | 34px x 34px | 3px | subtitle-s |
| `'sm'` (deprecado) | 20px x 20px | 2px | p |
| `'lg'` | 42px x 42px | 4px | h6 |

**Recomendación**: Usar `size=''` (medium) por defecto, `size='lg'` para casos prominentes.

#### Ejemplo completo (formulario con validación)

```jsx
import React, { useState } from 'react';
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';
import Input from 'eva-main/client/src/components/Input/Input.jsx';
import LabelForm from 'eva-main/client/src/components/LabelForm/LabelForm.jsx';

function RegistrationForm() {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envío
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setSuccess(true);
  };

  if (success) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>¡Registro exitoso!</h2>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="-eva-3-mb-md">
        <LabelForm htmlFor="reg-name" marginBottom="sm">
          Nombre
        </LabelForm>
        <Input
          size="lg"
          id="reg-name"
          value={formData.name}
          onChange={handleChange('name')}
          disabled={isSubmitting}
        />
      </div>

      <div className="-eva-3-mb-md">
        <LabelForm htmlFor="reg-email" marginBottom="sm">
          Email
        </LabelForm>
        <Input
          size="lg"
          type="email"
          id="reg-email"
          value={formData.email}
          onChange={handleChange('email')}
          disabled={isSubmitting}
        />
      </div>

      <button
        type="submit"
        className="eva-3-button -lg -primary"
        disabled={isSubmitting}
        style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}
      >
        {isSubmitting && <Loader style={{ display: 'inline-block' }} />}
        {isSubmitting ? 'Registrando...' : 'Registrarse'}
      </button>

      {isSubmitting && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Loader size="lg" label="Procesando registro..." />
        </div>
      )}
    </form>
  );
}
```

#### Ejemplo avanzado (múltiples estados de carga)

```jsx
import React, { useState } from 'react';
import Loader from 'eva-main/client/src/components/Loader/Loader.jsx';

function MultiStepLoader() {
  const [step, setStep] = useState(0);
  const steps = [
    'Validando datos...',
    'Procesando pago...',
    'Enviando confirmación...',
    'Finalizando...',
  ];

  const handleStart = () => {
    setStep(1);
    const interval = setInterval(() => {
      setStep(prevStep => {
        if (prevStep >= steps.length) {
          clearInterval(interval);
          return 0; // Reset
        }
        return prevStep + 1;
      });
    }, 2000);
  };

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      {step === 0 ? (
        <button onClick={handleStart} className="eva-3-button -lg -primary">
          Iniciar proceso
        </button>
      ) : step <= steps.length ? (
        <Loader size="lg" label={steps[step - 1]} />
      ) : (
        <h2>¡Proceso completado!</h2>
      )}
    </div>
  );
}
```

---

## Logo

### HTML

#### Descripción
Átomo que incluye los logos de Despegar/Decolar. Los logos se sirven como imágenes SVG desde el servicio de Staticontent, versión 0.0.1.

#### Tipo de componente
- **Tipo**: Átomo
- **Categoría**: Illustrations
- **Tags**: decolar, despegar, isologo

#### Estructura HTML

```html
<img 
  src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_primary.svg" 
  alt="isologo_despegar_horizontal_primary"
  class="custom-class" 
/>
```

#### Variantes

##### Logos Despegar

###### Horizontal Primary
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_primary.svg" alt="isologo_despegar_horizontal_primary" />
```

###### Horizontal White
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_white.svg" alt="isologo_despegar_horizontal_white" />
```

###### Horizontal Tagline
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_tagline.svg" alt="isologo_despegar_horizontal_tagline" />
```

###### Vertical Primary
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_vertical_primary.svg" alt="isologo_despegar_vertical_primary" />
```

###### Vertical White
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_vertical_white.svg" alt="isologo_despegar_vertical_white" />
```

###### Symbol Primary
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/symbol_primary.svg" alt="symbol_primary" />
```

###### Symbol White
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/symbol_white.svg" alt="symbol_white" />
```

##### Logos Decolar

###### Horizontal Primary
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_decolar_horizontal_primary.svg" alt="isologo_decolar_horizontal_primary" />
```

###### Horizontal White
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_decolar_horizontal_white.svg" alt="isologo_decolar_horizontal_white" />
```

###### Horizontal Tagline
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_decolar_horizontal_tagline.svg" alt="isologo_decolar_horizontal_tagline" />
```

###### Vertical Primary
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_decolar_vertical_primary.svg" alt="isologo_decolar_vertical_primary" />
```

###### Vertical White
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_decolar_vertical_white.svg" alt="isologo_decolar_vertical_white" />
```

###### Vertical Tagline
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_decolar_vertical_tagline.svg" alt="isologo_decolar_vertical_tagline" />
```

###### Symbol (Decolar y Despegar usan el mismo símbolo)
Ver variantes "Symbol Primary" y "Symbol White" en la sección de Despegar.

#### Estados
No aplica. El componente Logo no tiene estados interactivos.

#### Estilos CSS
El componente **Logo** no tiene estilos CSS propios. Las dimensiones y estilos visuales del logo deben controlarse desde CSS:

```css
img {
  width: auto;
  height: 50px; /* Ajustar según necesidad */
}
```

#### Accesibilidad
- **Alt text**: Siempre incluir el atributo `alt` con el nombre del logo para lectores de pantalla
- **Tamaño**: Asegurar que el logo tenga un tamaño legible (mínimo recomendado 32px de altura)
- **Contraste**: Usar la variante "white" sobre fondos oscuros y "primary" sobre fondos claros

```html
<img 
  src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_primary.svg" 
  alt="Logo Despegar" 
  role="img"
/>
```

#### Descarga e implementación

##### Descargar recursos
Para utilizar los logos localmente, agregar en `eva.manifest.json`:

```json
{
  "dependencies": {
    "components": ["logo"]
  }
}
```

Después de la descarga, los SVGs estarán disponibles en: `eva/resources/images/`

##### Implementación
Hay dos opciones de implementación:

###### 1. Usando Staticontent (Recomendado)
```html
<img src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_primary.svg" alt="Logo Despegar" />
```

###### 2. Usando recursos locales
```html
<img src="/eva/resources/images/isologo_despegar_horizontal_primary.svg" alt="Logo Despegar" />
```

#### Guía de uso

##### Colores
- **Primary**: Para fondos blancos o claros
- **White**: Para fondos oscuros o con color

##### Proporciones
Mantener siempre la proporción original del logo (aspect-ratio). No distorsionar.

```css
img {
  width: 100%;
  height: auto; /* Mantiene proporción */
  max-width: 200px;
}
```

#### Notas adicionales
- Versión actual: **0.0.1**
- Servicio: **Staticontent** (https://www.staticontent.com/eva-core/assets/logos/)
- Formato: **SVG** (escalable sin pérdida de calidad)
- El componente no tiene estilos propios (archivo SCSS vacío)
- Soporta naming legacy para compatibilidad con versiones anteriores

### React

#### Descripción
Componente React para renderizar los logos de Despegar/Decolar. Los logos se sirven como imágenes SVG desde Staticontent (versión 0.0.1).

#### Importación

```jsx
import Logo from '@eva/components/Logo';
```

#### Props

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `name` | `string` | ✅ Sí | - | Nombre del logo a mostrar (14 opciones disponibles) |
| `className` | `string` | ❌ No | `''` | Clases CSS adicionales |

##### Valores permitidos para `name`:

###### Despegar:
- `'isologo_despegar_horizontal_primary'`
- `'isologo_despegar_horizontal_white'`
- `'isologo_despegar_horizontal_tagline'`
- `'isologo_despegar_vertical_primary'`
- `'isologo_despegar_vertical_white'`
- `'symbol_primary'`
- `'symbol_white'`

###### Decolar:
- `'isologo_decolar_horizontal_primary'`
- `'isologo_decolar_horizontal_white'`
- `'isologo_decolar_horizontal_tagline'`
- `'isologo_decolar_vertical_primary'`
- `'isologo_decolar_vertical_white'`
- `'isologo_decolar_vertical_tagline'`
- `'symbol_primary'` (mismo que Despegar)
- `'symbol_white'` (mismo que Despegar)

#### PropTypes

```jsx
Logo.propTypes = {
  className: PropTypes.string,
  name: PropTypes.oneOf([
    'isologo_despegar_horizontal_primary',
    'isologo_despegar_horizontal_white',
    'isologo_despegar_horizontal_tagline',
    'isologo_despegar_vertical_primary',
    'isologo_despegar_vertical_white',
    'isologo_decolar_horizontal_primary',
    'isologo_decolar_horizontal_white',
    'isologo_decolar_horizontal_tagline',
    'isologo_decolar_vertical_primary',
    'isologo_decolar_vertical_white',
    'isologo_decolar_vertical_tagline',
    'symbol_primary',
    'symbol_white'
  ]).isRequired,
};
```

#### Uso básico

##### Logo Despegar Horizontal Primary
```jsx
<Logo name="isologo_despegar_horizontal_primary" />
```

##### Logo Despegar Horizontal White
```jsx
<Logo name="isologo_despegar_horizontal_white" />
```

##### Logo con tagline
```jsx
<Logo name="isologo_despegar_horizontal_tagline" />
```

#### Variantes

##### Logos Despegar

###### Horizontal Primary
```jsx
<Logo name="isologo_despegar_horizontal_primary" />
```

###### Horizontal White (para fondos oscuros)
```jsx
<div style={{ backgroundColor: '#1a1a1a', padding: '20px' }}>
  <Logo name="isologo_despegar_horizontal_white" />
</div>
```

###### Horizontal con Tagline
```jsx
<Logo name="isologo_despegar_horizontal_tagline" />
```

###### Vertical Primary
```jsx
<Logo name="isologo_despegar_vertical_primary" />
```

###### Vertical White
```jsx
<div style={{ backgroundColor: '#1a1a1a', padding: '20px' }}>
  <Logo name="isologo_despegar_vertical_white" />
</div>
```

###### Symbol Primary (solo icono)
```jsx
<Logo name="symbol_primary" />
```

###### Symbol White
```jsx
<div style={{ backgroundColor: '#1a1a1a', padding: '20px' }}>
  <Logo name="symbol_white" />
</div>
```

##### Logos Decolar

###### Horizontal Primary
```jsx
<Logo name="isologo_decolar_horizontal_primary" />
```

###### Horizontal White
```jsx
<div style={{ backgroundColor: '#1a1a1a', padding: '20px' }}>
  <Logo name="isologo_decolar_horizontal_white" />
</div>
```

###### Horizontal con Tagline
```jsx
<Logo name="isologo_decolar_horizontal_tagline" />
```

###### Vertical Primary
```jsx
<Logo name="isologo_decolar_vertical_primary" />
```

###### Vertical White
```jsx
<div style={{ backgroundColor: '#1a1a1a', padding: '20px' }}>
  <Logo name="isologo_decolar_vertical_white" />
</div>
```

###### Vertical con Tagline
```jsx
<Logo name="isologo_decolar_vertical_tagline" />
```

#### Personalización con className

##### Logo con tamaño personalizado
```jsx
<Logo 
  name="isologo_despegar_horizontal_primary" 
  className="custom-logo" 
/>
```

```css
.custom-logo {
  width: auto;
  height: 50px;
}
```

##### Logo en header responsive
```jsx
<Logo 
  name="isologo_despegar_horizontal_primary" 
  className="header-logo" 
/>
```

```css
.header-logo {
  height: 32px;
}

@media (min-width: 768px) {
  .header-logo {
    height: 48px;
  }
}
```

#### Ejemplo completo en Header

```jsx
import React from 'react';
import Logo from '@eva/components/Logo';

const Header = ({ isDarkBackground = false }) => {
  return (
    <header 
      style={{ 
        backgroundColor: isDarkBackground ? '#1a1a1a' : '#ffffff',
        padding: '16px'
      }}
    >
      <Logo 
        name={
          isDarkBackground 
            ? 'isologo_despegar_horizontal_white' 
            : 'isologo_despegar_horizontal_primary'
        }
        className="header-logo"
      />
    </header>
  );
};

export default Header;
```

#### Ejemplo con selección de marca

```jsx
import React from 'react';
import Logo from '@eva/components/Logo';

const BrandLogo = ({ brand = 'despegar', variant = 'primary' }) => {
  const logoName = `isologo_${brand}_horizontal_${variant}`;
  
  return (
    <Logo name={logoName} className="brand-logo" />
  );
};

// Uso:
<BrandLogo brand="despegar" variant="primary" />
<BrandLogo brand="decolar" variant="white" />
```

#### Accesibilidad

El componente automáticamente incluye el atributo `alt` con el valor del `name`:

```jsx
<Logo name="isologo_despegar_horizontal_primary" />
```

Renderiza:
```html
<img 
  src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_primary.svg" 
  alt="isologo_despegar_horizontal_primary"
/>
```

##### Mejorando el alt text
Para un mejor alt text, envolver el componente:

```jsx
<div role="img" aria-label="Logo Despegar">
  <Logo name="isologo_despegar_horizontal_primary" />
</div>
```

#### Implementación interna

El componente renderiza una imagen con la siguiente estructura:

```jsx
const Logo = ({ name, className = '' }) => {
  return (
    <img 
      src={`https://www.staticontent.com/eva-core/assets/logos/0.0.1/${name}.svg`}
      className={className}
      alt={name}
    />
  );
};
```

#### HOC: withUtilities

El componente está envuelto con el HOC `withUtilities`, que proporciona:
- Gestión automática de clases de utilidad
- Props adicionales de espaciado y layout
- Compatibilidad con el sistema de diseño EVA

#### Guía de uso

##### ¿Qué variante usar?

###### Headers y navegación
```jsx
<Logo name="isologo_despegar_horizontal_primary" />
```

###### Páginas de marketing con tagline
```jsx
<Logo name="isologo_despegar_horizontal_tagline" />
```

###### Espacios verticales (sidebars)
```jsx
<Logo name="isologo_despegar_vertical_primary" />
```

###### Favicon o icono de app
```jsx
<Logo name="symbol_primary" />
```

###### Sobre fondos oscuros
```jsx
<Logo name="isologo_despegar_horizontal_white" />
```

##### Reglas de color

**Primary (color):**
- Fondos blancos o claros
- Backgrounds neutros
- Documentos y emails

**White (blanco):**
- Fondos oscuros
- Backgrounds con color corporativo
- Imágenes de hero

#### Comparación de variantes

| Variante | Uso recomendado | Proporción | Incluye tagline |
|----------|----------------|------------|-----------------|
| Horizontal Primary | Headers, navigation | ~3:1 | ❌ |
| Horizontal White | Dark headers | ~3:1 | ❌ |
| Horizontal Tagline | Landing pages | ~3:1 | ✅ |
| Vertical Primary | Sidebars | ~1:2 | ❌ |
| Vertical White | Dark sidebars | ~1:2 | ❌ |
| Vertical Tagline (Decolar) | Marketing vertical | ~1:2 | ✅ |
| Symbol Primary | Favicons | 1:1 | ❌ |
| Symbol White | Dark favicons | 1:1 | ❌ |

#### Buenas prácticas

##### ✅ Hacer
- Usar `primary` sobre fondos claros
- Usar `white` sobre fondos oscuros
- Mantener proporciones originales
- Usar `horizontal` para headers
- Usar `symbol` para favicons

##### ❌ Evitar
- Distorsionar las proporciones del logo
- Usar `primary` sobre fondos oscuros (bajo contraste)
- Usar `white` sobre fondos claros (no se verá)
- Agregar efectos o filtros CSS al logo
- Modificar los colores del SVG

#### Notas técnicas
- **Versión**: 0.0.1
- **Formato**: SVG (escalable)
- **CDN**: Staticontent (https://www.staticontent.com)
- **HOC**: withUtilities
- **Categoría**: Illustrations
- **Tipo**: Atoms
- **Sin estilos propios**: El archivo SCSS está vacío

#### Testing

```jsx
import { render } from '@testing-library/react';
import Logo from '@eva/components/Logo';

describe('Logo Component', () => {
  it('renders with despegar primary logo', () => {
    const { container } = render(
      <Logo name="isologo_despegar_horizontal_primary" />
    );
    
    const img = container.querySelector('img');
    expect(img).toHaveAttribute('src', 
      'https://www.staticontent.com/eva-core/assets/logos/0.0.1/isologo_despegar_horizontal_primary.svg'
    );
    expect(img).toHaveAttribute('alt', 'isologo_despegar_horizontal_primary');
  });

  it('applies custom className', () => {
    const { container } = render(
      <Logo name="symbol_primary" className="custom-class" />
    );
    
    const img = container.querySelector('img');
    expect(img).toHaveClass('custom-class');
  });
});
```

---

## LogoLoyalty

### HTML

#### Descripción
Átomo que incluye los logos de Loyalty / Pasaporte Despegar. Los logos se sirven como imágenes SVG desde recursos locales.

#### Tipo de componente
- **Tipo**: Átomo
- **Categoría**: Loyalty
- **Status**: Loyalty
- **Tags**: pasaporte, isologo

#### Estructura HTML

```html
<img 
  src="/ui/dist/resources/images/loyalty-logo.svg" 
  alt="loyalty-logo"
  class="custom-class" 
/>
```

#### Variantes

##### Loyalty Logo
```html
<img src="/ui/dist/resources/images/loyalty-logo.svg" alt="loyalty-logo" />
```

##### Loyalty Logo White
```html
<img src="/ui/dist/resources/images/loyalty-logo-white.svg" alt="loyalty-logo-white" />
```

##### Loyalty Isologotipo (Despegar)
```html
<img src="/ui/dist/resources/images/loyalty-isologotipo.svg" alt="loyalty-isologotipo" />
```

##### Loyalty Isologotipo White (Despegar)
```html
<img src="/ui/dist/resources/images/loyalty-isologotipo-white.svg" alt="loyalty-isologotipo-white" />
```

##### Loyalty Isologotipo Decolar
```html
<img src="/ui/dist/resources/images/loyalty-isologotipo-decolar.svg" alt="loyalty-isologotipo-decolar" />
```

##### Loyalty Isologotipo Decolar White
```html
<img src="/ui/dist/resources/images/loyalty-isologotipo-decolar-white.svg" alt="loyalty-isologotipo-decolar-white" />
```

#### Ruta personalizada

Puedes cambiar la ruta base de los recursos:

```html
<img src="/custom/path/loyalty-logo.svg" alt="loyalty-logo" />
```

#### Estados
No aplica. El componente LogoLoyalty no tiene estados interactivos.

#### Estilos CSS
El componente **LogoLoyalty** no tiene estilos CSS propios.

#### Accesibilidad
- **Alt text**: Incluir siempre el atributo `alt`
- **Role**: Usar `role="img"` cuando sea necesario
- **Contraste**: Usar variantes "white" sobre fondos oscuros

#### Guía de uso

##### Pasaporte Despegar
Usar las variantes con "loyalty-isologotipo" (sin "-decolar") para marca Despegar.

##### Pasaporte Decolar
Usar las variantes con "loyalty-isologotipo-decolar" para marca Decolar.

##### Logo completo vs Isologotipo
- **loyalty-logo**: Logo completo de Pasaporte Despegar
- **loyalty-isologotipo**: Isologo + logotipo combinado

##### Colores
- **Default**: Para fondos claros
- **White**: Para fondos oscuros

### React

#### Descripción
Componente React para renderizar logos de Loyalty / Pasaporte Despegar desde recursos locales.

#### Importación

```jsx
import LogoLoyalty from '@eva/components/LogoLoyalty';
```

#### Props

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `name` | `string` | ✅ Sí | `'loyalty-logo'` | Nombre del logo |
| `localResourcesPath` | `string` | ✅ Sí | `'/ui/dist/resources/images'` | Ruta a los recursos |
| `className` | `string` | ❌ No | `''` | Clases CSS adicionales |

##### Valores permitidos para `name`:
- `'loyalty-logo'`
- `'loyalty-logo-white'`
- `'loyalty-isologotipo'`
- `'loyalty-isologotipo-white'`
- `'loyalty-isologotipo-decolar'`
- `'loyalty-isologotipo-decolar-white'`

#### Uso básico

```jsx
<LogoLoyalty name="loyalty-logo" />
```

#### Variantes

##### Logo Pasaporte Despegar
```jsx
<LogoLoyalty name="loyalty-logo" />
```

##### Logo White
```jsx
<div style={{ backgroundColor: '#1a1a1a', padding: '20px' }}>
  <LogoLoyalty name="loyalty-logo-white" />
</div>
```

##### Isologotipo Despegar
```jsx
<LogoLoyalty name="loyalty-isologotipo" />
```

##### Isologotipo Despegar White
```jsx
<LogoLoyalty name="loyalty-isologotipo-white" />
```

##### Isologotipo Decolar
```jsx
<LogoLoyalty name="loyalty-isologotipo-decolar" />
```

##### Isologotipo Decolar White
```jsx
<LogoLoyalty name="loyalty-isologotipo-decolar-white" />
```

#### Ruta personalizada

```jsx
<LogoLoyalty 
  name="loyalty-logo" 
  localResourcesPath="/custom/path/images"
/>
```

#### Ejemplo completo

```jsx
import React from 'react';
import LogoLoyalty from '@eva/components/LogoLoyalty';

const LoyaltyHeader = ({ brand = 'despegar', isDark = false }) => {
  const logoName = isDark 
    ? `loyalty-isologotipo${brand === 'decolar' ? '-decolar' : ''}-white`
    : `loyalty-isologotipo${brand === 'decolar' ? '-decolar' : ''}`;

  return (
    <header>
      <LogoLoyalty name={logoName} className="loyalty-header-logo" />
    </header>
  );
};
```

#### PropTypes

```jsx
LogoLoyalty.propTypes = {
  className: PropTypes.string,
  name: PropTypes.oneOf([
    'loyalty-logo',
    'loyalty-logo-white',
    'loyalty-isologotipo',
    'loyalty-isologotipo-white',
    'loyalty-isologotipo-decolar',
    'loyalty-isologotipo-decolar-white'
  ]).isRequired,
  localResourcesPath: PropTypes.string.isRequired,
};
```

#### Accesibilidad

El componente incluye automáticamente el atributo `alt`:

```jsx
<LogoLoyalty name="loyalty-logo" />
// Renderiza: <img alt="loyalty-logo" ... />
```

#### HOC: withUtilities
El componente usa `withUtilities` para props de utilidad adicionales.

#### Notas técnicas
- **Status**: Loyalty
- **Categoría**: Loyalty
- **Tipo**: Atoms
- **Formato**: SVG

---

## LoyaltyIllustrations

### HTML

#### Descripción
Átomo que contiene las ilustraciones definidas para Loyalty / Pasaporte Despegar. Las ilustraciones son imágenes SVG organizadas por categorías temáticas.

#### Tipo de componente
- **Tipo**: Átomo
- **Categoría**: Loyalty
- **Status**: Loyalty
- **Tags**: ilustraciones, pasaporte

#### Estructura HTML

```html
<img 
  src="/ui/dist/resources/sprites/ly-benefits-pay-with-points.svg" 
  alt="benefits-pay-with-points"
  class="loyalty-illustration" 
/>
```

#### Variantes

##### Benefits (Beneficios)

###### Benefits Calendar
```html
<img src="/ui/dist/resources/sprites/ly-benefits-calendar.svg" alt="benefits-calendar" />
```

###### Benefits Discounts
```html
<img src="/ui/dist/resources/sprites/ly-benefits-discounts.svg" alt="benefits-discounts" />
```

###### Benefits Pay with Points
```html
<img src="/ui/dist/resources/sprites/ly-benefits-pay-with-points.svg" alt="benefits-pay-with-points" />
```

###### Benefits Plane
```html
<img src="/ui/dist/resources/sprites/ly-benefits-plane.svg" alt="benefits-plane" />
```

###### Benefits Validity
```html
<img src="/ui/dist/resources/sprites/ly-benefits-validity.svg" alt="benefits-validity" />
```

##### Mechanics (Mecánicas)

###### Mechanics Arrow
```html
<img src="/ui/dist/resources/sprites/ly-mechanics-arrow.svg" alt="mechanics-arrow" />
```

###### Mechanics Check
```html
<img src="/ui/dist/resources/sprites/ly-mechanics-check.svg" alt="mechanics-check" />
```

###### Mechanics Passport
```html
<img src="/ui/dist/resources/sprites/ly-mechanics-passport.svg" alt="mechanics-passport" />
```

###### Mechanics Pay with Points
```html
<img src="/ui/dist/resources/sprites/ly-mechanics-pay-with-points.svg" alt="mechanics-pay-with-points" />
```

###### Mechanics Pending
```html
<img src="/ui/dist/resources/sprites/ly-mechanics-pending.svg" alt="mechanics-pending" />
```

###### Mechanics Travel
```html
<img src="/ui/dist/resources/sprites/ly-mechanics-travel.svg" alt="mechanics-travel" />
```

##### Modal

###### Modal Check
```html
<img src="/ui/dist/resources/sprites/ly-modal-check.svg" alt="modal-check" />
```

###### Modal Map
```html
<img src="/ui/dist/resources/sprites/ly-modal-map.svg" alt="modal-map" />
```

###### Modal Passport
```html
<img src="/ui/dist/resources/sprites/ly-modal-passport.svg" alt="modal-passport" />
```

###### Modal Pending
```html
<img src="/ui/dist/resources/sprites/ly-modal-pending.svg" alt="modal-pending" />
```

##### Feedback

###### Feedback Error
```html
<img src="/ui/dist/resources/sprites/ly-feedback-error.svg" alt="feedback-error" />
```

###### Feedback On Hold
```html
<img src="/ui/dist/resources/sprites/ly-feedback-on-hold.svg" alt="feedback-on-hold" />
```

###### Feedback Success
```html
<img src="/ui/dist/resources/sprites/ly-feedback-success.svg" alt="feedback-success" />
```

#### Ruta personalizada

```html
<img src="/custom/path/sprites/ly-benefits-calendar.svg" alt="benefits-calendar" />
```

#### Estados
No aplica. Las ilustraciones son imágenes estáticas.

#### Estilos CSS
Sin estilos propios. Controlar desde CSS:

```css
.loyalty-illustration {
  width: 64px;
  height: 64px;
}
```

#### Accesibilidad
- **Alt text**: Describir el contenido de la ilustración
- **Role**: Usar `role="img"` para ilustraciones decorativas
- **aria-hidden**: Considerar para ilustraciones puramente decorativas

```html
<img 
  src="/ui/dist/resources/sprites/ly-benefits-plane.svg" 
  alt="Ilustración de avión representando beneficios de viaje"
  role="img"
/>
```

#### Guía de uso

##### Contextos de uso

**Benefits:** Mostrar beneficios del programa Pasaporte Despegar
- Calendar: Beneficios temporales
- Discounts: Descuentos especiales
- Pay with Points: Pago con puntos
- Plane: Viajes y vuelos
- Validity: Vigencia de beneficios

**Mechanics:** Explicar mecánicas del programa
- Arrow: Navegación o progreso
- Check: Confirmación
- Passport: Identidad del programa
- Pay with Points: Proceso de pago
- Pending: Estado pendiente
- Travel: Acción de viajar

**Modal:** Ilustraciones para modales
- Check: Éxito
- Map: Ubicación
- Passport: Programa loyalty
- Pending: Espera

**Feedback:** Estados de feedback
- Error: Error o problema
- On Hold: En espera
- Success: Éxito

#### Tamaños recomendados
- **Small**: 32x32px
- **Medium**: 64x64px
- **Large**: 128x128px

#### Notas adicionales
- Formato: **SVG** (escalable)
- Prefijo: **ly-** (loyalty)
- Ubicación default: `/ui/dist/resources/sprites/`
- Todas las ilustraciones tienen el mismo tamaño base

### React

#### Descripción
Componente React para renderizar ilustraciones de Loyalty / Pasaporte Despegar.

#### Importación

```jsx
import LoyaltyIllustrations from '@eva/components/LoyaltyIllustrations';
```

#### Props

| Prop | Tipo | Requerido | Default | Descripción |
|------|------|-----------|---------|-------------|
| `name` | `string` | ✅ Sí | `'benefits-calendar'` | Nombre de la ilustración (sin prefijo ly-) |
| `localResourcesPath` | `string` | ✅ Sí | `'/ui/dist/resources/sprites'` | Ruta a los sprites |
| `className` | `string` | ❌ No | `''` | Clases CSS adicionales |

##### Valores permitidos para `name`:

**Benefits:**
- `'benefits-calendar'`
- `'benefits-discounts'`
- `'benefits-pay-with-points'`
- `'benefits-plane'`
- `'benefits-validity'`

**Mechanics:**
- `'mechanics-arrow'`
- `'mechanics-check'`
- `'mechanics-passport'`
- `'mechanics-pay-with-points'`
- `'mechanics-pending'`
- `'mechanics-travel'`

**Modal:**
- `'modal-check'`
- `'modal-map'`
- `'modal-passport'`
- `'modal-pending'`

**Feedback:**
- `'feedback-error'`
- `'feedback-on-hold'`
- `'feedback-success'`

#### Uso básico

```jsx
<LoyaltyIllustrations name="benefits-pay-with-points" />
```

#### Variantes por categoría

##### Benefits

```jsx
<LoyaltyIllustrations name="benefits-calendar" />
<LoyaltyIllustrations name="benefits-discounts" />
<LoyaltyIllustrations name="benefits-pay-with-points" />
<LoyaltyIllustrations name="benefits-plane" />
<LoyaltyIllustrations name="benefits-validity" />
```

##### Mechanics

```jsx
<LoyaltyIllustrations name="mechanics-arrow" />
<LoyaltyIllustrations name="mechanics-check" />
<LoyaltyIllustrations name="mechanics-passport" />
<LoyaltyIllustrations name="mechanics-pay-with-points" />
<LoyaltyIllustrations name="mechanics-pending" />
<LoyaltyIllustrations name="mechanics-travel" />
```

##### Modal

```jsx
<LoyaltyIllustrations name="modal-check" />
<LoyaltyIllustrations name="modal-map" />
<LoyaltyIllustrations name="modal-passport" />
<LoyaltyIllustrations name="modal-pending" />
```

##### Feedback

```jsx
<LoyaltyIllustrations name="feedback-error" />
<LoyaltyIllustrations name="feedback-on-hold" />
<LoyaltyIllustrations name="feedback-success" />
```

#### Ejemplo con children (label)

```jsx
<LoyaltyIllustrations name="benefits-pay-with-points">
  Paga con puntos
</LoyaltyIllustrations>
```

Renderiza:
```html
<div class="eva-3-loyalty-illustrations">
  <img src="..." alt="Paga con puntos" />
  Paga con puntos
</div>
```

#### Ruta personalizada

```jsx
<LoyaltyIllustrations 
  name="benefits-plane" 
  localResourcesPath="/custom/sprites"
/>
```

#### Ejemplo completo en tarjeta de beneficios

```jsx
import React from 'react';
import LoyaltyIllustrations from '@eva/components/LoyaltyIllustrations';

const BenefitCard = ({ benefit }) => {
  const illustrationMap = {
    'discounts': 'benefits-discounts',
    'travel': 'benefits-plane',
    'points': 'benefits-pay-with-points',
  };

  return (
    <div className="benefit-card">
      <LoyaltyIllustrations 
        name={illustrationMap[benefit.type]}
        className="benefit-icon"
      />
      <h3>{benefit.title}</h3>
      <p>{benefit.description}</p>
    </div>
  );
};
```

#### Ejemplo con estados de feedback

```jsx
import React from 'react';
import LoyaltyIllustrations from '@eva/components/LoyaltyIllustrations';

const StatusMessage = ({ status, message }) => {
  const statusIllustration = {
    success: 'feedback-success',
    error: 'feedback-error',
    pending: 'feedback-on-hold',
  };

  return (
    <div className="status-message">
      <LoyaltyIllustrations name={statusIllustration[status]} />
      <p>{message}</p>
    </div>
  );
};
```

#### PropTypes

```jsx
LoyaltyIllustrations.propTypes = {
  children: PropTypes.string.isRequired,
  name: PropTypes.oneOf([
    'benefits-calendar',
    'benefits-discounts',
    'benefits-pay-with-points',
    'benefits-plane',
    'benefits-validity',
    'mechanics-arrow',
    'mechanics-check',
    'mechanics-passport',
    'mechanics-pay-with-points',
    'mechanics-pending',
    'mechanics-travel',
    'modal-check',
    'modal-map',
    'modal-passport',
    'modal-pending',
    'feedback-error',
    'feedback-on-hold',
    'feedback-success'
  ]).isRequired,
  className: PropTypes.string,
  localResourcesPath: PropTypes.string.isRequired,
};
```

#### Implementación interna

```jsx
const LoyaltyIllustrations = ({
  name = 'benefits-calendar',
  className = '',
  localResourcesPath = '/ui/dist/resources/sprites',
  children = 'label text',
}) => {
  return (
    <div className={`eva-3-loyalty-illustrations ${className}`}>
      <img 
        className="loyalty-illustrations-img" 
        src={`${localResourcesPath}/ly-${name}.svg`}
        alt={children}
      />
      {children}
    </div>
  );
};
```

**Nota:** El prefijo `ly-` se agrega automáticamente al nombre del archivo.

#### Accesibilidad

El atributo `alt` usa el valor de `children`:

```jsx
<LoyaltyIllustrations name="benefits-plane">
  Beneficios de viaje
</LoyaltyIllustrations>
```

Renderiza:
```html
<img alt="Beneficios de viaje" ... />
```

#### HOC: withUtilities
Envuelto con `withUtilities` para props de utilidad del sistema EVA.

#### Guía de selección

| Contexto | Categoría sugerida |
|----------|-------------------|
| Mostrar beneficios | `benefits-*` |
| Explicar mecánicas | `mechanics-*` |
| Modales informativos | `modal-*` |
| Estados de proceso | `feedback-*` |

#### Buenas prácticas

##### ✅ Hacer
- Usar ilustraciones acordes al contexto
- Proporcionar `children` descriptivo para accesibilidad
- Usar categoría `feedback-*` para estados de proceso

##### ❌ Evitar
- Usar ilustraciones de feedback para decoración
- Omitir el texto descriptivo (`children`)
- Mezclar ilustraciones de diferentes contextos

#### Notas técnicas
- **Status**: Loyalty
- **Categoría**: Loyalty
- **Tipo**: Atoms
- **Formato**: SVG
- **Prefijo automático**: ly-

---

## Luggage

### HTML

#### Descripción
Molécula que muestra información de equipaje de un vuelo. Incluye tipos de equipaje con iconos, títulos y descripciones.

#### Tipo de componente
- **Tipo**: Molécula
- **Categoría**: Clusters
- **Tags**: equipaje, maletas, mochila

#### Estructura HTML

```html
<div class="eva-3-luggage">
  <ul class="luggage-list">
    <li class="luggage-item -included">
      <i class="eva-3-icon -backpack luggage-item-icon"></i>
      <div class="luggage-item-content">
        <div class="luggage-item-title">Incluye una mochila o cartera</div>
        <div class="luggage-item-description">
          <p>Medidas máximas: 45 x 35 x 20 cm.</p>
        </div>
      </div>
    </li>
  </ul>
</div>
```

#### Variantes

##### Básico (sin bordes)
```html
<div class="eva-3-luggage">
  <ul class="luggage-list">
    <li class="luggage-item -included">...</li>
    <li class="luggage-item">...</li>
  </ul>
</div>
```

##### Con bordes
```html
<div class="eva-3-luggage -border">
  <ul class="luggage-list">
    <li class="luggage-item -included">...</li>
  </ul>
</div>
```

##### Con título
```html
<div class="eva-3-luggage">
  <div class="luggage-title">Equipaje</div>
  <ul class="luggage-list">...</ul>
</div>
```

##### Layout en columnas
```html
<div class="eva-3-luggage -column-layout">
  <div class="luggage-title">Equipaje</div>
  <ul class="luggage-list">...</ul>
</div>
```

#### Tipos de equipaje

##### Backpack (Mochila/Cartera)
```html
<li class="luggage-item -included">
  <i class="eva-3-icon -backpack luggage-item-icon"></i>
  <div class="luggage-item-content">
    <div class="luggage-item-title">Incluye una mochila o cartera</div>
    <div class="luggage-item-description">
      <p>Debe caber bajo el asiento delantero.</p>
    </div>
  </div>
</li>
```

##### Carryon (Equipaje de mano)
```html
<li class="luggage-item -included">
  <i class="eva-3-icon -handbag luggage-item-icon"></i>
  <div class="luggage-item-content">
    <div class="luggage-item-title">Incluye equipaje de mano</div>
    <div class="luggage-item-description">
      <p>1 valija de hasta 8 kilos.</p>
      <p>Medidas máximas: 55 x 35 x 25 cm.</p>
    </div>
  </div>
</li>
```

##### Baggage (Equipaje despachado)
```html
<li class="luggage-item">
  <i class="eva-3-icon -suitecase luggage-item-icon"></i>
  <div class="luggage-item-content">
    <div class="luggage-item-title">No incluye equipaje para despachar</div>
    <div class="luggage-item-description">
      <p>Podrás comprar valijas por un precio exclusivo online.</p>
    </div>
  </div>
</li>
```

#### Estados

##### Incluido
Agrega la clase `-included` para indicar que el equipaje está incluido (estilo success):
```html
<li class="luggage-item -included">...</li>
```

##### No incluido
Sin la clase `-included`:
```html
<li class="luggage-item">...</li>
```

#### Estilos CSS

##### Clases principales
- `.eva-3-luggage`: Contenedor principal
- `.-border`: Agrega bordes entre items
- `.-column-layout`: Layout en dos columnas

##### Clases de items
- `.luggage-item`: Item de equipaje
- `.-included`: Estado incluido (verde)
- `.luggage-item-icon`: Icono del tipo de equipaje
- `.luggage-item-title`: Título del item
- `.luggage-item-description`: Descripción del item

##### Variables CSS
```css
.luggage-title {
  color: var(--color-neutral-600);
  margin-bottom: var(--spacing-3);
}

.luggage-item-icon {
  color: var(--color-neutral-300);
}

.luggage-item.-included .luggage-item-icon,
.luggage-item.-included .luggage-item-title {
  color: var(--color-success-500);
}
```

#### Accesibilidad
- Usar listas semánticas (`<ul>`, `<li>`)
- Iconos con clases descriptivas
- Textos claros y concisos

#### Uso en Tooltip

```html
<div class="eva-3-tooltip">
  <div class="eva-3-luggage -border">
    <ul class="luggage-list">...</ul>
  </div>
</div>
```

#### Notas adicionales
- Los items de equipaje tienen padding top/bottom para espaciado
- Con `-border`, se agrega una línea divisoria entre items (excepto el primero)
- En `-column-layout`, el título va en una columna y el listado en otra

### React

#### Importación
```jsx
import Luggage from '@eva/components/Luggage';
```

#### Props del componente Luggage

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `border` | `boolean` | `false` | Agrega líneas separadoras entre items |
| `columnLayout` | `boolean` | `false` | Layout en columnas |
| `title` | `string` | `''` | Título sobre los items |
| `className` | `string` | `''` | Clases adicionales |
| `children` | `array` | - | Array de `Luggage.Item` |

#### Props de Luggage.Item

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `type` | `string` | - | **Requerido**. `'backpack'`, `'carryon'` o `'baggage'` |
| `included` | `boolean` | `false` | Si está incluido (estilo success) |
| `title` | `string` | `''` | Título del item |
| `children` | `node` | - | Descripción del equipaje |

#### Uso básico

```jsx
<Luggage border>
  <Luggage.Item type="backpack" included title="Incluye una mochila">
    <p>Medidas máximas: 45 x 35 x 20 cm.</p>
  </Luggage.Item>
  <Luggage.Item type="carryon" title="Incluye equipaje de mano">
    <p>1 valija de hasta 8 kilos.</p>
  </Luggage.Item>
  <Luggage.Item type="baggage" title="No incluye equipaje para despachar">
    <p>Podrás comprar valijas por un precio exclusivo.</p>
  </Luggage.Item>
</Luggage>
```

#### Variantes

##### Con título y column layout
```jsx
<Luggage columnLayout title="Equipaje">
  <Luggage.Item type="backpack" included title="Mochila incluida">
    <p>Debe caber bajo el asiento.</p>
  </Luggage.Item>
</Luggage>
```

##### Dentro de Tooltip
```jsx
<Tooltip title="Equipaje" position="top-center" white>
  <Luggage border>
    <Luggage.Item type="backpack" included title="Mochila">
      <p>45 x 35 x 20 cm</p>
    </Luggage.Item>
  </Luggage>
</Tooltip>
```

#### Ejemplo completo

```jsx
import Luggage from '@eva/components/Luggage';

const FlightLuggage = ({ luggageData }) => {
  return (
    <Luggage border title="Información de equipaje">
      {luggageData.map((item, index) => (
        <Luggage.Item
          key={index}
          type={item.type}
          included={item.included}
          title={item.title}
        >
          {item.details.map((detail, i) => (
            <p key={i}>{detail}</p>
          ))}
        </Luggage.Item>
      ))}
    </Luggage>
  );
};
```

#### Mapeo de tipos a iconos

```javascript
const luggageToIcon = {
  backpack: 'backpack',
  carryon: 'handbag',
  baggage: 'suitecase',
};
```

#### PropTypes

```jsx
Luggage.propTypes = {
  className: PropTypes.string,
  title: PropTypes.string,
  border: PropTypes.bool,
  columnLayout: PropTypes.bool,
  children: PropTypes.arrayOf(instanceOfFunctional(Luggage.Item)),
};

Luggage.Item.propTypes = {
  title: PropTypes.string,
  children: PropTypes.any,
  type: PropTypes.oneOf(['backpack', 'carryon', 'baggage']).isRequired,
  included: PropTypes.bool,
};
```

#### HOC: withUtilities
Envuelto con `withUtilities`.

#### Notas
- `Luggage.Item` es un subcomponente de `Luggage`
- Por default se muestran 3 items de ejemplo si no se pasan children

---

## Marker

### HTML

#### Descripción
Molécula para marcar puntos específicos en mapas (Google Maps, etc). Soporta múltiples variantes: common, POI, location, minimarker.

#### Tipo de componente
- **Tipo**: Molécula
- **Categoría**: Labels
- **Tags**: mapa, poi, punto, etiqueta

#### Estructura HTML

```html
<div class="eva-3-marker eva-3-shadow-1">
  <div class="marker-container">
    <i class="eva-3-icon -rentals-ui"></i>
    <span class="marker-tip"></span>
  </div>
</div>
```

#### Variantes

##### Marker común
```html
<div class="eva-3-marker eva-3-shadow-1">
  <div class="marker-container">
    <i class="eva-3-icon -rentals-ui"></i>
    <span class="marker-tip"></span>
  </div>
</div>
```

##### Marker activo
```html
<div class="eva-3-marker eva-3-shadow-1 -active">
  <div class="marker-container">
    <i class="eva-3-icon -rentals-ui"></i>
    <span class="marker-tip"></span>
  </div>
</div>
```

##### Marker visitado
```html
<div class="eva-3-marker eva-3-shadow-1 -visited">
  <div class="marker-container">
    <i class="eva-3-icon -rentals-ui"></i>
    <span class="marker-tip"></span>
  </div>
</div>
```

##### Marker secundario (background)
```html
<div class="eva-3-marker eva-3-shadow-1 -secondary">
  <div class="marker-container">
    <i class="eva-3-icon -rentals-ui"></i>
    <span class="marker-tip"></span>
  </div>
</div>
```

##### Con precio
```html
<div class="eva-3-marker eva-3-shadow-1">
  <div class="marker-container">
    <i class="eva-3-icon -rentals-ui"></i>
    <span class="marker-text">$100.000</span>
    <span class="marker-tip"></span>
  </div>
</div>
```

##### Minimarker
```html
<div class="eva-3-marker eva-3-shadow-1 -minimarker">
  <div class="marker-container">
    <span class="marker-tip"></span>
  </div>
</div>
```

##### Minimarker expandible (con precio)
```html
<div class="eva-3-marker eva-3-shadow-1 -minimarker -expand">
  <div class="marker-container">
    <span class="marker-text">$100</span>
    <span class="marker-tip"></span>
  </div>
</div>
```

##### POI Marker
```html
<div class="eva-3-marker eva-3-shadow-1 -poi-marker">
  <div class="marker-container">
    <i class="eva-3-icon -poi"></i>
  </div>
</div>
```

##### Location Marker
```html
<div class="eva-3-marker -location-marker">
  <div class="marker-container"></div>
</div>
```

##### Con logo (34x30)
```html
<div class="eva-3-marker eva-3-shadow-1">
  <div class="marker-container">
    <img src="/path/to/logo.png" alt="marker logo" />
    <span class="marker-tip"></span>
  </div>
</div>
```

##### Con imagen (64x30)
```html
<div class="eva-3-marker eva-3-shadow-1">
  <div class="marker-container">
    <img src="/path/to/image.png" alt="marker" />
    <span class="marker-text">$100.000</span>
    <span class="marker-tip"></span>
  </div>
</div>
```

#### Estados

##### Normal
Sin clases adicionales

##### Activo
```html
<div class="eva-3-marker -active">...</div>
```
Borde y color primario

##### Visitado
```html
<div class="eva-3-marker -visited">...</div>
```
Borde e icono en neutral (gris)

##### Secundario
```html
<div class="eva-3-marker -secondary">...</div>
```
Opacidad 50% (segundo plano)

##### Hover
```html
<div class="eva-3-marker -hover">...</div>
```
Estado hover ejecutado con clase

#### Estilos CSS

##### Variables
```css
$marker-height: 36px;
$marker-poi-width: 28px;
$minimarker-width: 28px;
$marker-location-width: 28px;
$marker-tip-width: 12px;
$marker-tip-height: 14px;
```

##### Clases principales
- `.eva-3-marker`: Contenedor principal
- `.-poi-marker`: Formato POI (circular)
- `.-location-marker`: Marker de ubicación (circular azul)
- `.-minimarker`: Versión mini (28x28px)
- `.-expand`: Minimarker expandible en hover
- `.-active`: Estado activo
- `.-visited`: Estado visitado
- `.-secondary`: Opacidad reducida
- `.-hover`: Hover con clase

#### Accesibilidad
- Usar dentro de un contenedor para evitar conflictos con Google Maps
- Incluir alt text en imágenes
- El marker debe ser clickeable (cursor: pointer)

#### Notas de implementación

**Importante**: Cualquier marker debe usarse dentro de un contenedor para que sus estilos no se vean afectados por Google Maps:

```html
<div class="marker-wrapper">
  <div class="eva-3-marker">...</div>
</div>
```

##### Minimarker expandible
El cambio de tamaño en hover puede mover la posición del marker en el mapa. Considerar esto en la implementación.

### React

#### Importación
```jsx
import Marker from '@eva/components/Marker';
```

#### Descripción
Marcador para mapas/listados con variantes (secondary), estados (active/visited), versiones POI/location, mini y opción de precio o ícono/imágen.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | `string` | `''` | `''` o `'secondary'` |
| `poi` | `boolean` | `false` | Formato POI (circular) |
| `location` | `boolean` | `false` | Marker de ubicación |
| `active` | `boolean` | `false` | Estado activo |
| `visited` | `boolean` | `false` | Estado visitado |
| `minimarker` | `boolean` | `false` | Versión mini |
| `expand` | `boolean` | `false` | Minimarker expandible en hover |
| `price` | `string` | `false` | Precio a mostrar |
| `icon` | `string` | `'rentals-ui'` | Icono a usar |
| `image` | `string` | `''` | URL de imagen/logo |
| `className` | `string` | `''` | Clases adicionales |

#### Uso básico

```jsx
<Marker icon="rentals-ui" />
```

#### Variantes

##### Marker común
```jsx
<Marker icon="rentals-ui" />
```

##### Marker activo
```jsx
<Marker icon="rentals-ui" active />
```

##### Marker visitado
```jsx
<Marker icon="rentals-ui" visited />
```

##### Marker secundario (background)
```jsx
<Marker icon="rentals-ui" variant="secondary" />
```

##### Con precio
```jsx
<Marker icon="rentals-ui" price="$100.000" />
```

##### Minimarker
```jsx
<Marker minimarker />
```

##### Minimarker expandible
```jsx
<Marker minimarker expand price="$100" />
```

##### POI Marker
```jsx
<Marker poi />
```

##### Location Marker
```jsx
<Marker location />
```

##### Con logo (34x30)
```jsx
<Marker image="/ui/inc/images/demo/marker-logo.png" />
```

##### Con imagen y precio (64x30)
```jsx
<Marker
  image="/ui/inc/images/demo/marker-image.png"
  price="$100.000"
/>
```

#### Ejemplo completo en mapa

```jsx
import Marker from '@eva/components/Marker';

const MapWithMarkers = ({ properties }) => {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <GoogleMap>
      {properties.map(property => (
        <div key={property.id} className="marker-wrapper">
          <Marker
            icon="rentals-ui"
            price={property.price}
            active={selectedId === property.id}
            onClick={() => setSelectedId(property.id)}
          />
        </div>
      ))}
    </GoogleMap>
  );
};
```

#### PropTypes

```jsx
Marker.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf(['', 'secondary']),
  poi: PropTypes.bool,
  location: PropTypes.bool,
  active: PropTypes.bool,
  visited: PropTypes.bool,
  price: PropTypes.string,
  image: PropTypes.string,
  icon: PropTypes.string,
  minimarker: PropTypes.bool,
  expand: PropTypes.bool,
};
```

#### Estados interactivos

```jsx
const [isActive, setIsActive] = useState(false);

<Marker
  icon="rentals-ui"
  price="$500"
  active={isActive}
  onClick={() => setIsActive(!isActive)}
/>
```

#### Ejemplo con hover controlado

```jsx
<Marker
  icon="rentals-ui"
  className={isHovered ? '-hover' : ''}
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
/>
```

#### HOC: withUtilities
Envuelto con `withUtilities`.

#### Notas importantes
- **Usar dentro de contenedor** para evitar conflictos con Google Maps
- **Minimarker expandible**: El cambio de tamaño puede afectar la posición en el mapa
- Location marker no tiene shadow
- POI marker es circular

---

## Mealplans

### HTML

#### Descripción
Átomo que contiene ilustraciones SVG de planes de comida (mealplans). Las ilustraciones miden 32x32px por defecto.

#### Tipo de componente
- **Tipo**: Átomo
- **Categoría**: Illustrations
- **Tags**: comida, amenity, amenidad, planes de comida

#### Estructura HTML

```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-all-inclusive.svg" alt="All inclusive" />
  All inclusive
</div>
```

#### Variantes

##### All Inclusive
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-all-inclusive.svg" alt="All inclusive" />
  All inclusive
</div>
```

##### Breakfast
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-breakfast.svg" alt="Breakfast" />
  Breakfast
</div>
```

##### American Breakfast
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-american-breakfast.svg" alt="American breakfast" />
  American breakfast
</div>
```

##### Continental Breakfast
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-continental-breakfast.svg" alt="Continental breakfast" />
  Continental breakfast
</div>
```

##### Buffet Breakfast
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-buffet-breakfast.svg" alt="Buffet breakfast" />
  Buffet breakfast
</div>
```

##### Full Board
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-full-board.svg" alt="Full board" />
  Full board
</div>
```

##### Half Board
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-half-board.svg" alt="Half board" />
  Half board
</div>
```

##### Magic
```html
<div class="eva-3-mealplans">
  <img class="mealplans-img" src="/ui/dist/resources/sprites/ic-magic.svg" alt="Magic plan" />
  Magic plan
</div>
```

#### Estados
No aplica. Las ilustraciones son estáticas.

#### Estilos CSS

```css
.eva-3-mealplans {
  display: inline-block;
  position: relative;
  padding: 6px 8px 6px 36px;
  border: 1px solid var(--color-neutral-300);
  border-radius: 4px;
  background-color: var(--color-white);
  color: var(--color-neutral-800);
  font-size: 12px;
  font-weight: 400;
}

.mealplans-img {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 32px;
  height: 32px;
}
```

#### Implementación

##### Opción 1: Tag img
```html
<img src="/ui/dist/resources/sprites/ic-all-inclusive.svg" alt="All inclusive" width="32" height="32" />
```

##### Opción 2: SVG inline
Insertar el código SVG directamente en el HTML (mejor performance, no requiere request adicional).

[Más información sobre uso de SVG](https://css-tricks.com/using-svg/)

#### Accesibilidad
- Incluir siempre el atributo `alt` con descripción del plan de comida
- El texto debe ser legible (min 12px)

#### Cambiar tamaño

Por ser SVG, se puede cambiar el tamaño:

```css
.mealplans-img {
  width: 64px;
  height: 64px;
}
```

#### Descarga
Agregar en `eva.manifest.json`:

```json
{
  \"dependencies\": {
    \"components\": [\"mealplans\"]
  }
}
```

Recursos disponibles en: `eva/resources/sprites/`

#### Notas
- Tamaño default: 32x32px
- Formato: SVG (escalable)
- Solución temporal hasta documentación oficial de moléculas de mealplans

### React

#### Importación
```jsx
import Mealplans from '@eva/components/Mealplans';
```

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `illustration` | `string` | `'all-inclusive'` | **Requerido**. Tipo de plan de comida |
| `children` | `string` | `'label text'` | **Requerido**. Texto del label |
| `localResourcesPath` | `string` | `'/ui/dist/resources/sprites'` | **Requerido**. Ruta a sprites |
| `className` | `string` | `''` | Clases adicionales |

##### Valores permitidos para `illustration`:
- `'all-inclusive'`
- `'breakfast'`
- `'american-breakfast'`
- `'continental-breakfast'`
- `'buffet-breakfast'`
- `'full-board'`
- `'half-board'`
- `'magic'`

#### Uso básico

```jsx
<Mealplans illustration=\"all-inclusive\">
  All inclusive
</Mealplans>
```

#### Variantes

##### All Inclusive
```jsx
<Mealplans illustration=\"all-inclusive\">All inclusive</Mealplans>
```

##### Breakfast
```jsx
<Mealplans illustration=\"breakfast\">Breakfast</Mealplans>
```

##### American Breakfast
```jsx
<Mealplans illustration=\"american-breakfast\">American breakfast</Mealplans>
```

##### Continental Breakfast
```jsx
<Mealplans illustration=\"continental-breakfast\">Continental breakfast</Mealplans>
```

##### Buffet Breakfast
```jsx
<Mealplans illustration=\"buffet-breakfast\">Buffet breakfast</Mealplans>
```

##### Full Board
```jsx
<Mealplans illustration=\"full-board\">Full board</Mealplans>
```

##### Half Board
```jsx
<Mealplans illustration=\"half-board\">Half board</Mealplans>
```

##### Magic
```jsx
<Mealplans illustration=\"magic\">Magic plan</Mealplans>
```

#### Ruta personalizada

```jsx
<Mealplans 
  illustration=\"all-inclusive\"
  localResourcesPath=\"/custom/sprites\"
>
  All inclusive
</Mealplans>
```

#### Ejemplo con lista

```jsx
const mealPlans = [
  { id: 'ai', type: 'all-inclusive', label: 'All inclusive' },
  { id: 'fb', type: 'full-board', label: 'Full board' },
  { id: 'hb', type: 'half-board', label: 'Half board' },
];

<div className=\"meal-plans-list\">
  {mealPlans.map(plan => (
    <Mealplans key={plan.id} illustration={plan.type}>
      {plan.label}
    </Mealplans>
  ))}
</div>
```

#### PropTypes

```jsx
Mealplans.propTypes = {
  children: PropTypes.string.isRequired,
  illustration: PropTypes.oneOf([
    'all-inclusive',
    'breakfast',
    'american-breakfast',
    'continental-breakfast',
    'buffet-breakfast',
    'full-board',
    'half-board',
    'magic'
  ]).isRequired,
  className: PropTypes.string,
  localResourcesPath: PropTypes.string.isRequired,
};
```

#### Implementación interna

```jsx
const Mealplans = ({
  children = 'label text',
  illustration = 'all-inclusive',
  localResourcesPath = '/ui/dist/resources/sprites',
  className = '',
}) => {
  return (
    <div className={`eva-3-mealplans ${className}`}>
      <img 
        className=\"mealplans-img\" 
        src={`${localResourcesPath}/ic-${illustration}.svg`}
        alt={children}
      />
      {children}
    </div>
  );
};
```

**Nota:** El prefijo `ic-` se agrega automáticamente.

#### Accesibilidad

El atributo `alt` usa el valor de `children`:

```jsx
<Mealplans illustration=\"breakfast\">Desayuno</Mealplans>
// Renderiza: <img alt=\"Desayuno\" ... />
```

#### HOC: withUtilities
Envuelto con `withUtilities`.

#### Notas
- Tamaño default de ilustración: 32x32px
- Formato SVG (escalable)
- Incluye borde y padding por defecto

---

## Message

### HTML

#### Descripción
Molécula para comunicación con el usuario. Cada tipo está acompañado por un color para reforzar el mensaje: informativo, éxito, advertencia o error.

#### Tipo de componente
- **Tipo**: Molécula
- **Categoría**: Messages
- **Tags**: mensajes, alertas, alert, info, success, error, secondary, warning

#### Estructura HTML

```html
<div class="eva-3-message -info">
  <div class="message-icon-container">
    <i class="eva-3-icon -info-circle-filled message-icon"></i>
  </div>
  <div class="message-header">
    <h5 class="eva-3-heading -h5 message-title">Título del mensaje</h5>
  </div>
  <div class="message-body">
    <div class="eva-3-heading -body-2 message-text">
      Texto del mensaje con <a href="#" class="eva-3-heading -link message-link">enlace</a>.
    </div>
  </div>
</div>
```

#### Variantes principales

##### Info
```html
<div class="eva-3-message -info">
  <div class="message-icon-container">
    <i class="eva-3-icon -info-circle-filled message-icon"></i>
  </div>
  <div class="message-header">
    <h5 class="message-title">Título del mensaje</h5>
  </div>
  <div class="message-body">
    <div class="message-text">Mensaje informativo...</div>
  </div>
</div>
```

##### Success
```html
<div class="eva-3-message -success">
  <div class="message-icon-container">
    <i class="eva-3-icon -checkmark-circle-filled message-icon"></i>
  </div>
  ...
</div>
```

##### Warning
```html
<div class="eva-3-message -warning">
  <div class="message-icon-container">
    <i class="eva-3-icon -warning-filled message-icon"></i>
  </div>
  ...
</div>
```

##### Error
```html
<div class="eva-3-message -error">
  <div class="message-icon-container">
    <i class="eva-3-icon -error-circle-filled message-icon"></i>
  </div>
  ...
</div>
```

#### Variantes secundarias (fondo blanco)

##### Info Secondary
```html
<div class="eva-3-message -info-secondary">...</div>
```

##### Success Secondary
```html
<div class="eva-3-message -success-secondary">...</div>
```

##### Warning Secondary
```html
<div class="eva-3-message -warning-secondary">...</div>
```

##### Error Secondary
```html
<div class="eva-3-message -error-secondary">...</div>
```

#### Sin título
```html
<div class="eva-3-message -info -no-title">
  <div class="message-icon-container">...</div>
  <div class="message-body">
    <div class="message-text">Mensaje sin título...</div>
  </div>
</div>
```

#### Colapsable

```html
<div class="eva-3-message -info -collapsible">
  <div class="message-icon-container">...</div>
  <div class="message-header">...</div>
  <div class="message-body">...</div>
  <div class="eva-3-heading -link message-collapsible">
    <div class="collapsible-false">
      <span class="collapsible-text">Ver más</span>
      <i class="eva-3-icon -chevron-down collapsible-icon"></i>
    </div>
    <div class="collapsible-true">
      <span class="collapsible-text">Ver menos</span>
      <i class="eva-3-icon -chevron-down collapsible-icon"></i>
    </div>
  </div>
</div>
```

##### Activo (expandido)
```html
<div class="eva-3-message -info -collapsible -active">...</div>
```

#### Con CTA's (Call to Actions)

```html
<div class="eva-3-message -info">
  <div class="message-icon-container">...</div>
  <div class="message-header">...</div>
  <div class="message-body">
    <div class="message-text">Texto...</div>
    <div class="message-action">
      <a href="#" class="eva-3-heading -link message-link">Link</a>
      <button class="eva-3-button-ghost -md -darken">Ver solicitudes</button>
    </div>
  </div>
</div>
```

#### Estilos CSS

##### Colores por variante

**Info:**
- Background: `--color-neutral-800`
- Texto: `--color-white`

**Success:**
- Background: `--color-success-300`
- Icono: `--color-success-500`

**Warning:**
- Background: `--color-warning-300`
- Icono: `--color-warning-500`

**Error:**
- Background: `--color-error-300`
- Icono: `--color-error-500`

**Secondary (todas):**
- Background: `--color-white`
- Border: `1px solid var(--color-neutral-300)`

##### Clases principales
- `.eva-3-message`: Contenedor
- `.-info/-success/-warning/-error`: Variantes principales
- `.-info-secondary/-success-secondary/-warning-secondary/-error-secondary`: Variantes secundarias
- `.-no-title`: Sin título
- `.-collapsible`: Colapsable
- `.-active`: Estado activo (expandido)

#### Accesibilidad
- Usar `role="presentation"` en elementos clickeables
- Links con textos descriptivos
- Iconos con significado semántico

#### Mapeo de iconos por variante

```javascript
const variationToIcon = {
  'info': 'info-circle-filled',
  'info-secondary': 'info-circle-filled',
  'warning': 'warning-filled',
  'warning-secondary': 'warning-filled',
  'success': 'checkmark-circle-filled',
  'success-secondary': 'checkmark-circle-filled',
  'error': 'error-circle-filled',
  'error-secondary': 'error-circle-filled',
};
```

#### Notas
- Height mínimo del header: 56px
- Padding left con icono: 56px
- Max height colapsable: 150px
- Border radius: 4px

### React

#### Importación
```jsx
import Message from '@eva/components/Message';
```

#### Descripción
Alerta informativa con variantes (info/success/warning/error y secundarias), soporte de colapsado, ícono opcional, CTA y cierre.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variation` | `string` | `'info'` | **Requerido**. Variante del message |
| `title` | `string` | `'Título del mensaje'` | Título |
| `noTitle` | `boolean` | `false` | Oculta el título |
| `collapsible` | `boolean` | `false` | Hace el message colapsable |
| `icon` | `string` | `null` | Icono personalizado (opcional) |
| `onCloseClick` | `function` | `() => {}` | Callback al cerrar (para toast) |
| `className` | `string` | `''` | Clases adicionales |
| `children` | `node` | - | Contenido (Text, Link, Action) |

##### Valores para `variation`:
- `'info'`
- `'info-secondary'`
- `'success'`
- `'success-secondary'`
- `'warning'`
- `'warning-secondary'`
- `'error'`
- `'error-secondary'`

#### Subcomponentes

- `Message.Text`: Para texto del cuerpo
- `Message.Link`: Para enlaces
- `Message.Action`: Para CTAs

#### Uso básico

```jsx
<Message title="Título del mensaje" variation="info">
  <Message.Text>
    Suspendisse eleifend at nisi. 
    <Message.Link href="#">pulvinar</Message.Link> ultricies.
  </Message.Text>
</Message>
```

#### Variantes

##### Info
```jsx
<Message title="Información" variation="info">
  <Message.Text>Mensaje informativo...</Message.Text>
</Message>
```

##### Success
```jsx
<Message title="¡Éxito!" variation="success">
  <Message.Text>Operación exitosa.</Message.Text>
</Message>
```

##### Warning
```jsx
<Message title="Advertencia" variation="warning">
  <Message.Text>Revisa la información.</Message.Text>
</Message>
```

##### Error
```jsx
<Message title="Error" variation="error">
  <Message.Text>Ocurrió un problema.</Message.Text>
</Message>
```

##### Variantes secundarias
```jsx
<Message title="Info secundario" variation="info-secondary" border>
  <Message.Text>Fondo blanco con borde...</Message.Text>
</Message>
```

#### Sin título

```jsx
<Message noTitle variation="info">
  <Message.Text>Mensaje sin título...</Message.Text>
</Message>
```

#### Colapsable

```jsx
<Message collapsible title="Ver más información" variation="info">
  <Message.Text>Primer párrafo...</Message.Text>
  <Message.Text>Segundo párrafo...</Message.Text>
  <Message.Text>Tercer párrafo...</Message.Text>
</Message>
```

#### Con CTAs

```jsx
<Message title="Acción requerida" variation="info">
  <Message.Text>
    Necesitas completar tu perfil.
  </Message.Text>
  <Message.Action>
    <Message.Link href="/perfil">Ir a perfil</Message.Link>
    <ButtonGhost size="md" variant="lighten" href="#">Ver detalles</ButtonGhost>
  </Message.Action>
</Message>
```

#### Subcomponentes Props

##### Message.Text

| Prop | Tipo | Default |
|------|------|---------|
| `tag` | `string` | `'div'` |
| `children` | `node` | `''` |

```jsx
<Message.Text tag="p">Párrafo de texto</Message.Text>
```

##### Message.Link

| Prop | Tipo | Default |
|------|------|---------|
| `href` | `string` | `'#'` |
| `target` | `string` | `''` |
| `underline` | `boolean` | `false` |
| `children` | `string` | `''` |

```jsx
<Message.Link href="/ayuda" target="_blank" underline>
  Ver ayuda
</Message.Link>
```

##### Message.Action

| Prop | Tipo | Default |
|------|------|---------|
| `children` | `node` | - |

```jsx
<Message.Action>
  <Message.Link href="#">Link</Message.Link>
  <ButtonGhost>Botón</ButtonGhost>
</Message.Action>
```

#### Ejemplo completo

```jsx
import React from 'react';
import Message from '@eva/components/Message';
import ButtonGhost from '@eva/components/ButtonGhost';

const PaymentConfirmation = ({ booking }) => {
  return (
    <Message 
      title="¡Reserva confirmada!" 
      variation="success"
    >
      <Message.Text>
        Tu reserva #{booking.id} ha sido confirmada exitosamente.
        Recibirás un email con los detalles.
      </Message.Text>
      <Message.Action>
        <Message.Link href={`/bookings/${booking.id}`}>
          Ver detalles
        </Message.Link>
        <ButtonGhost size="md" variant="lighten" href="/bookings">
          Mis reservas
        </ButtonGhost>
      </Message.Action>
    </Message>
  );
};
```

#### Con estado colapsable controlado

```jsx
const [isExpanded, setIsExpanded] = useState(false);

<Message 
  collapsible
  title="Términos y condiciones" 
  variation="info"
>
  <Message.Text>Contenido largo...</Message.Text>
  <Message.Text>Más contenido...</Message.Text>
</Message>
```

#### Icono personalizado

```jsx
<Message 
  title="Notificación especial" 
  variation="info"
  icon="smile-circle"
>
  <Message.Text>Usa un icono diferente...</Message.Text>
</Message>
```

#### PropTypes

```jsx
Message.propTypes = {
  className: PropTypes.string,
  variation: PropTypes.oneOf([
    'info', 'info-secondary',
    'warning', 'warning-secondary',
    'success', 'success-secondary',
    'error', 'error-secondary'
  ]).isRequired,
  title: PropTypes.string,
  icon: PropTypes.string,
  noTitle: PropTypes.bool,
  collapsible: PropTypes.bool,
  onCloseClick: PropTypes.func,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.oneOfType([
      instanceOfFunctional(Text),
      instanceOfFunctional(Link),
      instanceOfFunctional(Action)
    ])),
    instanceOfFunctional(Text),
    instanceOfFunctional(Link),
    instanceOfFunctional(Action),
  ]),
};
```

#### HOC: withUtilities
Envuelto con `withUtilities`.

#### Notas
- Por default incluye 2 children de ejemplo si no se pasan
- El mensaje colapsable tiene un max-height de 150px cuando está colapsado
- Los subcomponentes se acceden como `Message.Text`, `Message.Link`, `Message.Action`

---

## MessageToast

### HTML

#### Descripción
Organismo Toast Message para mostrar contenido contextual temporal. Extiende del componente Message. Se usa para notificaciones efímeras.

#### Tipo de componente
- **Tipo**: Molécula
- **Categoría**: Messages
- **Tags**: mensajes, alertas, alert, info, success, error, secondary, warning, snackbar

#### Estructura HTML

```html
<div class="eva-3-message eva-3-message--toast eva-3-shadow-static -success">
  <i class="eva-3-icon -cross message-close"></i>
  <div class="message-icon-container">
    <i class="eva-3-icon -checkmark-circle-filled message-icon"></i>
  </div>
  <div class="message-header">
    <h5 class="eva-3-heading -h6 message-title">Título del mensaje</h5>
  </div>
  <div class="message-body">
    <div class="eva-3-heading -body-2 message-text">
      Mensaje toast...
    </div>
  </div>
</div>
```

#### Variantes de estado

##### Info
```html
<div class="eva-3-message eva-3-message--toast -info">
  <i class="eva-3-icon -cross message-close"></i>
  <div class="message-icon-container">
    <i class="eva-3-icon -info-circle-filled message-icon"></i>
  </div>
  <div class="message-header">
    <h5 class="message-title">Título</h5>
  </div>
  <div class="message-body">
    <div class="message-text">Información...</div>
  </div>
</div>
```

##### Success
```html
<div class="eva-3-message eva-3-message--toast -success">...</div>
```

##### Warning
```html
<div class="eva-3-message eva-3-message--toast -warning">...</div>
```

##### Error
```html
<div class="eva-3-message eva-3-message--toast -error">...</div>
```

#### Variantes secundarias

##### Info Secondary
```html
<div class="eva-3-message eva-3-message--toast -info-secondary">...</div>
```

##### Success Secondary
```html
<div class="eva-3-message eva-3-message--toast -success-secondary">...</div>
```

#### Opciones de contenido

##### Sin título
```html
<div class="eva-3-message eva-3-message--toast -success -no-title">
  <i class="eva-3-icon -cross message-close"></i>
  <div class="message-icon-container">...</div>
  <div class="message-body">
    <div class="message-text">Solo contenido...</div>
  </div>
</div>
```

##### Sin contenido (solo título)
```html
<div class="eva-3-message eva-3-message--toast -success -no-content">
  <i class="eva-3-icon -cross message-close"></i>
  <div class="message-icon-container">...</div>
  <div class="message-header">
    <h5 class="message-title">Solo título</h5>
  </div>
</div>
```

#### Con accionable (botón)

```html
<div class="eva-3-message eva-3-message--toast -info -with-button">
  <div class="message-icon-container">...</div>
  <div class="message-header">
    <h5 class="message-title">Título</h5>
  </div>
  <div class="message-body">
    <div class="message-text">Texto...</div>
    <div class="message-action">
      <a href="#" class="eva-3-heading -link message-link">Action</a>
    </div>
  </div>
</div>
```

**Nota**: Con `-with-button`, el ícono de cerrar (×) no se muestra.

#### Con loading (barra de progreso)

```html
<div class="eva-3-message eva-3-message--toast -success -loading">
  <i class="eva-3-icon -cross message-close"></i>
  <div class="message-icon-container">...</div>
  <div class="message-header">
    <h5 class="message-title">Cargando...</h5>
  </div>
  <div class="message-body">
    <div class="message-text">Procesando...</div>
    <span class="message-loader"></span>
  </div>
</div>
```

#### Estilos CSS

##### Dimensiones
```css
.eva-3-message--toast {
  max-width: 350px;
  overflow: hidden;
}
```

##### Botón de cerrar
```css
.message-close {
  position: absolute;
  top: 20px;
  right: 16px;
  padding: 0 4px;
  cursor: pointer;
}
```

##### Loader (barra de progreso)
```css
.-loading .message-loader {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 2%;
  height: 4px;
  animation: eva-message-toast-loading 5s infinite;
}
```

##### Colores de loader por variante
- **Info**: `--color-white` (sobre fondo oscuro)
- **Info Secondary**: `--color-info-500`
- **Success**: `--color-success-300`
- **Success Secondary**: `--color-success-500`
- **Warning**: `--color-warning-300`
- **Error**: `--brand-secondary-2`

##### Clases principales
- `.eva-3-message--toast`: Contenedor toast
- `.-loading`: Estado cargando con barra
- `.-no-content`: Sin contenido
- `.-no-title`: Sin título
- `.-with-button`: Con botón de acción (sin close button)

#### Accesibilidad
- El botón cerrar tiene `tabIndex="0"` y `role="presentation"`
- Click en el ícono de cerrar ejecuta `onCloseClick`
- Textos claros y concisos
- Tiempo de auto-cierre recomendado: 5 segundos

#### Diferencias con Message

| Feature | Message | MessageToast |
|---------|---------|--------------|
| Max width | Sin límite | 350px |
| Botón cerrar | ❌ | ✅ |
| Loading bar | ❌ | ✅ |
| Collapsible | ✅ | ❌ |
| Shadow | Opcional | Static siempre |
| Uso | Contenido estático | Notificaciones temporales |

#### Animación de loading

La barra de loading se anima de 0% a 100% en 5 segundos:

```scss
@keyframes eva-message-toast-loading {
  0% { width: 2%; }
  100% { width: 100%; }
}
```

#### Responsive

En pantallas large (≥1024px):
```css
@media (min-width: 1024px) {
  .eva-3-message--toast .message-title {
    font-size: 18px; /* h5 en lugar de h6 */
  }
}
```

#### Notas
- Max width fijo: 350px
- Sombra estática siempre aplicada
- No soporta modo colapsable
- Ideal para notificaciones de 3-5 segundos

### React

#### Importación
```jsx
import MessageToast from '@eva/components/MessageToast';
```

#### Descripción
Toast desestimable con variantes (info/success/warning/error y secundarias), soporte de loading, CTA/link y cierre.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variation` | `string` | - | **Requerido**. Variante del toast |
| `title` | `string` | - | Título del mensaje |
| `noTitle` | `boolean` | `false` | Oculta el título |
| `noContent` | `boolean` | `false` | Oculta el contenido |
| `loading` | `boolean` | `false` | Muestra barra de loading |
| `withButton` | `boolean` | `false` | Muestra variante con link/botón |
| `onCloseClick` | `function` | - | Callback al cerrar |
| `className` | `string` | `''` | Clases adicionales |
| `children` | `node` | - | Contenido |

##### Valores para `variation`:
- `'info'`
- `'info-secondary'`
- `'success'`
- `'success-secondary'`
- `'warning'`
- `'warning-secondary'`
- `'error'`
- `'error-secondary'`

#### Subcomponentes
Hereda de Message:
- `MessageToast.Text`
- `MessageToast.Link`
- `MessageToast.Action`

#### Uso básico

```jsx
<MessageToast title="Título del mensaje" variation="success">
  <MessageToast.Text>
    Operación exitosa.
    <MessageToast.Link href="#">Ver detalles</MessageToast.Link>
  </MessageToast.Text>
</MessageToast>
```

#### Variantes

##### Info
```jsx
<MessageToast title="Información" variation="info">
  <MessageToast.Text>Mensaje informativo...</MessageToast.Text>
</MessageToast>
```

##### Success
```jsx
<MessageToast title="¡Éxito!" variation="success">
  <MessageToast.Text>Operación completada.</MessageToast.Text>
</MessageToast>
```

##### Warning
```jsx
<MessageToast title="Advertencia" variation="warning">
  <MessageToast.Text>Revisa los datos...</MessageToast.Text>
</MessageToast>
```

##### Error
```jsx
<MessageToast title="Error" variation="error">
  <MessageToast.Text>Algo salió mal...</MessageToast.Text>
</MessageToast>
```

##### Variantes secundarias
```jsx
<MessageToast title="Info secundario" variation="info-secondary">
  <MessageToast.Text>Fondo blanco...</MessageToast.Text>
</MessageToast>

<MessageToast title="Success secundario" variation="success-secondary">
  <MessageToast.Text>Acción completada.</MessageToast.Text>
</MessageToast>
```

#### Sin título

```jsx
<MessageToast noTitle variation="success">
  <MessageToast.Text>Solo contenido, sin título.</MessageToast.Text>
</MessageToast>
```

#### Sin contenido (solo título)

```jsx
<MessageToast 
  noContent 
  variation="success" 
  title="Guardado correctamente" 
/>
```

#### Con accionable

```jsx
<MessageToast 
  variation="info" 
  title="Acción pendiente" 
  withButton
>
  <MessageToast.Text>
    Completa tu perfil para continuar.
  </MessageToast.Text>
  <MessageToast.Action>
    <MessageToast.Link href="/profile">
      Completar ahora
    </MessageToast.Link>
  </MessageToast.Action>
</MessageToast>
```

**Nota**: Con `withButton={true}`, el botón de cerrar (×) no se muestra.

#### Con loading

```jsx
<MessageToast 
  variation="success" 
  title="Procesando" 
  loading
>
  <MessageToast.Text>
    Tu solicitud está siendo procesada...
  </MessageToast.Text>
</MessageToast>
```

#### Ejemplo completo con auto-cierre

```jsx
import React, { useState, useEffect } from 'react';
import MessageToast from '@eva/components/MessageToast';

const ToastNotification = () => {
  const [showToast, setShowToast] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(false);
    }, 5000); // Auto-cierra en 5 segundos

    return () => clearTimeout(timer);
  }, []);

  if (!showToast) return null;

  return (
    <MessageToast
      variation="success"
      title="¡Reserva confirmada!"
      onCloseClick={() => setShowToast(false)}
    >
      <MessageToast.Text>
        Tu reserva ha sido procesada exitosamente.
      </MessageToast.Text>
    </MessageToast>
  );
};
```

#### Sistema de notificaciones toast

```jsx
import React, { useState } from 'react';
import MessageToast from '@eva/components/MessageToast';

const ToastManager = () => {
  const [toasts, setToasts] = useState([]);

  const addToast = (toast) => {
    const id = Date.now();
    setToasts(prev => [...prev, { ...toast, id }]);
    
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <MessageToast
          key={toast.id}
          variation={toast.variation}
          title={toast.title}
          onCloseClick={() => removeToast(toast.id)}
        >
          <MessageToast.Text>{toast.message}</MessageToast.Text>
        </MessageToast>
      ))}
    </div>
  );
};

// Uso:
// addToast({ variation: 'success', title: '¡Listo!', message: 'Cambios guardados' });
```

#### Con loading y transición

```jsx
const [isLoading, setIsLoading] = useState(true);
const [variation, setVariation] = useState('info');

useEffect(() => {
  // Simula una operación async
  setTimeout(() => {
    setIsLoading(false);
    setVariation('success');
  }, 3000);
}, []);

<MessageToast
  variation={variation}
  title={isLoading ? 'Procesando...' : '¡Completado!'}
  loading={isLoading}
>
  <MessageToast.Text>
    {isLoading ? 'Espera un momento...' : 'Todo listo.'}
  </MessageToast.Text>
</MessageToast>
```

#### PropTypes

```jsx
MessageToast.propTypes = {
  className: PropTypes.string,
  loading: PropTypes.bool,
  onCloseClick: PropTypes.func,
  title: PropTypes.string,
  variation: PropTypes.oneOf([
    'info', 'info-secondary',
    'warning', 'warning-secondary',
    'success', 'success-secondary',
    'error', 'error-secondary'
  ]).isRequired,
  noContent: PropTypes.bool,
  noTitle: PropTypes.bool,
  withButton: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.oneOfType([
      instanceOfFunctional(MessageToast.Text),
      instanceOfFunctional(MessageToast.Link),
      instanceOfFunctional(MessageToast.Action)
    ])),
    instanceOfFunctional(MessageToast.Text),
    instanceOfFunctional(MessageToast.Link),
    instanceOfFunctional(MessageToast.Action),
  ]),
};
```

#### Implementación interna

MessageToast extiende Message:

```jsx
const MessageToast = ({
  className = '',
  loading = false,
  noContent = false,
  noTitle = false,
  children = [<Message.Text key={0}>Texto...</Message.Text>],
  withButton = false,
  ...rest
}) => {
  const classes = classResolver({
    '-loading': loading,
    '-no-content': noContent,
    '-with-button': withButton,
  });

  return (
    <Message
      {...rest}
      className={`eva-3-message--toast ${classes} ${className}`}
      noTitle={noTitle}
      noContent={noContent}
      shadow="static"
    >
      {!noContent ? children : null}
    </Message>
  );
};
```

#### HOC: withUtilities
Envuelto con `withUtilities`.

#### Diferencias con Message

| Feature | Message | MessageToast |
|---------|---------|--------------|
| Max width | Ilimitado | 350px fijo |
| Auto-cierre | ❌ | ✅ Recomendado |
| Loading bar | ❌ | ✅ |
| Botón cerrar | ❌ | ✅ |
| Collapsible | ✅ | ❌ |
| Shadow | Opcional | Static siempre |

#### Buenas prácticas

##### ✅ Hacer
- Auto-cerrar después de 3-5 segundos
- Usar `onCloseClick` para permitir cierre manual
- Posicionar en esquina superior derecha o inferior
- Limitar a 3 toasts visibles simultáneos
- Usar loading para operaciones async

##### ❌ Evitar
- Toasts que no se cierran automáticamente
- Más de 3 toasts apilados
- Contenido muy largo (usa Message en su lugar)
- Toasts críticos sin botón de cerrar

#### Posicionamiento recomendado

```css
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
```

#### Notas
- Max width: 350px (no modificable)
- Shadow estático siempre aplicado
- Duración recomendada: 5 segundos
- Loading bar: animación de 5 segundos

---

## Modal

### HTML

#### Descripción
La molécula modal la usamos para agregar contenido adicional. Este contenido puede ser meramente informativo o bien, requerir una acción por parte del usuario.

#### Estructura HTML

```html
<div class="eva-3-modal -show-modal">
  <!-- Overlay/Backdrop -->
  <div class="modal-overlay"></div>
  
  <!-- Modal Header -->
  <div class="modal-header">
    <div class="modal-title-container">
      <h4 class="modal-title">Titulo del modal</h4>
    </div>
    <i class="eva-3-icon -cross modal-close" role="button" tabindex="0" aria-label="Close modal"></i>
  </div>
  
  <!-- Modal Content -->
  <div class="modal-content">
    <p>Contenido del modal</p>
  </div>
  
  <!-- Modal Footer (opcional) -->
  <div class="modal-footer">
    <button>Aceptar</button>
  </div>
</div>
```

#### Tamaños

##### Default (690px)
El modal por defecto tiene un ancho máximo de 690px en desktop y se vuelve fullscreen en mobile (< 768px).

```html
<div class="eva-3-modal -show-modal">
  <!-- contenido -->
</div>
```

##### Small (400px)
El modal pequeño tiene un ancho máximo de 400px y se mantiene centrado incluso en mobile.

```html
<div class="eva-3-modal -show-modal -sm">
  <!-- contenido -->
</div>
```

#### Variantes

##### Close on Left
Variante con el botón de cerrar a la izquierda, útil para navegación en mobile mostrando un ícono de flecha hacia atrás.

```html
<div class="eva-3-modal -show-modal -close-on-left">
  <!-- El ícono de cerrar se muestra a la izquierda -->
  <!-- En mobile muestra arrow-bold-left, en desktop muestra cross -->
</div>
```

##### Close on Left with Title
Similar a close-on-left pero con título incluido.

```html
<div class="eva-3-modal -show-modal -close-on-left">
  <div class="modal-header">
    <i class="eva-3-icon -arrow-bold-left modal-close"></i>
    <h4 class="modal-title">Título</h4>
  </div>
</div>
```

##### Image Header
Modal con imagen en el header y botón de cerrar con color blanco para contraste.

```html
<div class="eva-3-modal -show-modal -image-header -close-icon-white">
  <div class="modal-header">
    <img src="imagen.jpg" class="header-image" alt="Header">
    <i class="eva-3-icon -cross modal-close"></i>
  </div>
  <div class="modal-content">
    <!-- contenido -->
  </div>
</div>
```

##### Image in Content
Modal con imagen a ancho completo en el contenido.

```html
<div class="eva-3-modal -show-modal">
  <div class="modal-header">
    <h4 class="modal-title">Título</h4>
  </div>
  <div class="modal-content">
    <img src="imagen.jpg" class="modal-image-full" alt="Contenido">
    <p>Texto adicional</p>
  </div>
</div>
```

##### Border Bottom
Agrega un borde inferior al header.

```html
<div class="eva-3-modal -show-modal -border-bottom">
  <!-- contenido -->
</div>
```

##### No Padding
Remueve el padding del contenido.

```html
<div class="eva-3-modal -show-modal -no-padding">
  <!-- contenido -->
</div>
```

##### Smooth Scroll
Habilita scroll suave con soporte webkit.

```html
<div class="eva-3-modal -show-modal -smooth-scroll">
  <!-- contenido con scroll -->
</div>
```

##### Title Large
Permite títulos de 2 líneas con ellipsis.

```html
<div class="eva-3-modal -show-modal -title-lg">
  <div class="modal-header">
    <h4 class="modal-title">Título largo que puede ocupar hasta dos líneas completas</h4>
  </div>
</div>
```

##### Sticky Footer
Footer pegado al fondo del modal.

```html
<div class="eva-3-modal -show-modal -show-sticky-footer">
  <div class="modal-header">
    <h4 class="modal-title">Título</h4>
  </div>
  <div class="modal-content">
    <!-- contenido -->
  </div>
  <div class="modal-footer">
    <button>Aceptar</button>
  </div>
</div>
```

##### Hide Header
Oculta completamente el header.

```html
<div class="eva-3-modal -show-modal -hide-header">
  <div class="modal-content">
    <!-- contenido sin header -->
  </div>
</div>
```

#### Comportamiento Responsive

##### Desktop (≥ 768px)
- Modal default: 690px max-width, centrado con margin-top de 80px
- Modal small: 400px max-width, centrado
- Background con overlay rgba(0,0,0,0.8)
- Border-radius en las esquinas

##### Mobile (< 768px)
- Modal default: fullscreen (100% width y height), sin border-radius
- Modal small: mantiene 400px max-width centrado con margin
- Header sticky en la parte superior
- Footer fixed en la parte inferior (cuando no es -sm)

#### Mostrar/Ocultar Modal

Para mostrar el modal, agregar la clase `-show-modal`:

```html
<div class="eva-3-modal -show-modal">
  <!-- contenido -->
</div>
```

También se puede agregar al elemento `<html>` para bloquear scroll del body:

```html
<html class="-show-modal">
  <body>
    <div class="eva-3-modal -show-modal">
      <!-- contenido -->
    </div>
  </body>
</html>
```

#### Overlay Pattern

El modal incluye un overlay/backdrop automático que:
- Cubre toda la pantalla
- Tiene fondo semi-transparente
- Permite cerrar el modal al hacer click fuera del contenido

#### Accesibilidad

- Botón de cerrar con `role="button"`, `tabindex="0"` y `aria-label="Close modal"`
- Soporte de teclado: tecla ESC cierra el modal
- Focus visible con outline en elementos interactivos
- ARIA labels apropiados en iconos

#### Iconos Requeridos
- `cross` (cerrar)
- `close` (alternativo)
- `arrow-bold-left` (variante close-on-left en mobile)

#### Estilos CSS

##### Variables Principales
- `$modal-max_width: 690px` - Ancho máximo default
- `$modal-sm-max_width: 400px` - Ancho máximo small
- `$modal-margin-top: 80px` - Margen superior en desktop
- `$modal-close-width: 24px` - Tamaño del botón cerrar
- Border-radius: 4px en esquinas
- Z-index: 200 para el modal

##### Colores
- Background: `white`
- Title: `neutral-800`
- Border: `neutral-300`
- Overlay: `rgba(0, 0, 0, 0.8)`

##### Transiciones
- Opacity y visibility con transition
- Color del botón cerrar con transition 0.2s
- Smooth scroll en contenido cuando está habilitado

### React

#### Importación

```jsx
import Modal from '@despegar/eva-ui/Modal';
```

#### Descripción
Modal estándar con header opcional, tamaños (`sm/default`), variantes de close, sticky footer, y opciones de padding y fondo.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `show` | `boolean` | `false` | Controla la visibilidad del modal |
| `toggleModal` | `function` | - | **Requerido**. Callback que se ejecuta al cerrar el modal |
| `title` | `string` | `"Titulo del modal"` | Título que se muestra en el header |
| `titleLg` | `boolean` | `false` | Permite títulos de 2 líneas con ellipsis |
| `size` | `'' \| 'sm'` | `''` | Tamaño del modal. `'sm'` para 400px, default para 690px |
| `variant` | `'' \| 'close-on-left' \| 'close-on-left-with-title'` | `''` | Variante del modal |
| `noPadding` | `boolean` | `false` | Remueve el padding del contenido |
| `showStickyFooter` | `boolean` | `false` | Muestra el footer pegado al fondo |
| `footer` | `node` | `''` | Contenido del footer |
| `borderBottom` | `boolean` | `false` | Agrega borde inferior al header |
| `hideHeader` | `boolean` | `false` | Oculta completamente el header |
| `noHeader` | `boolean` | `false` | Alternativa a `hideHeader` |
| `smoothScroll` | `boolean` | `false` | Habilita scroll suave webkit |
| `closeOnClickOutside` | `boolean` | `true` | Permite cerrar haciendo click en el overlay |
| `noCloseIcon` | `boolean` | `false` | Oculta el ícono de cerrar |
| `headerImage` | `node` | - | Imagen para mostrar en el header |
| `closeIconColor` | `'' \| 'white'` | `''` | Color del ícono de cerrar. `'white'` para contraste en imágenes |
| `tiers` | `boolean` | `false` | Variante especial para loyalty tiers |
| `color` | `boolean` | `false` | Variante con color de fondo especial |
| `className` | `string` | `''` | Clases CSS adicionales |
| `children` | `node` | - | Contenido del modal |

#### Uso Básico

```jsx
import React, { useState } from 'react';
import Modal from '@despegar/eva-ui/Modal';

function MyComponent() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button onClick={() => setShowModal(true)}>Abrir Modal</button>
      <Modal
        show={showModal}
        toggleModal={() => setShowModal(false)}
        title="Mi Modal"
      >
        <p>Este es el contenido del modal.</p>
      </Modal>
    </>
  );
}
```

#### Ejemplos

##### Modal con Footer
```jsx
<Modal
  show={showModal}
  toggleModal={() => setShowModal(false)}
  title="Confirmar acción"
  showStickyFooter
  footer={
    <>
      <button onClick={() => setShowModal(false)}>Cancelar</button>
      <button onClick={handleConfirm}>Confirmar</button>
    </>
  }
>
  <p>¿Estás seguro de que quieres continuar?</p>
</Modal>
```

##### Modal Small
```jsx
<Modal
  show={showModal}
  toggleModal={() => setShowModal(false)}
  title="Confirmación"
  size="sm"
>
  <p>Mensaje breve</p>
</Modal>
```

##### Modal con Header Image
```jsx
<Modal
  show={showModal}
  toggleModal={() => setShowModal(false)}
  headerImage={<img src="/promo.jpg" alt="Promoción" />}
  closeIconColor="white"
>
  <h2>¡Oferta Especial!</h2>
  <p>Aprovecha nuestras promociones.</p>
</Modal>
```

##### Close on Left (navegación mobile)
```jsx
<Modal
  show={showModal}
  toggleModal={() => setShowModal(false)}
  title="Navegación"
  variant="close-on-left"
>
  <p>Modal con navegación tipo mobile</p>
</Modal>
```

#### Notas Importantes

- El modal es un componente controlado, debes manejar el estado `show` externamente
- Automáticamente previene el scroll del body cuando está abierto
- Soporte de tecla ESC para cerrar
- En mobile (< 768px), el modal default se vuelve fullscreen automáticamente
- El modal small mantiene su tamaño incluso en mobile

---

## Modal Bottom Sheet

### HTML

#### Descripción
Modal desde abajo específico para mobile. Se desliza desde la parte inferior de la pantalla ocupando 50% del viewport por defecto, expandible a 90%.

#### Estructura HTML

```html
<div class="eva-3-modal-bottom-sheet -show-modal-bottom-sheet">
  <div class="sheet-container">
    <!-- Handler visual (barra de swipe) -->
    <!-- Se crea automáticamente con ::before -->
    
    <!-- Título (opcional) -->
    <h4 class="sheet-title">Título</h4>
    
    <!-- Contenido -->
    <div class="sheet-content">
      <p>Contenido del modal</p>
    </div>
    
    <!-- Footer sticky (opcional) -->
    <div class="sheet-footer">
      <button>Acción</button>
    </div>
  </div>
</div>
```

#### Variantes

##### Básico (50% altura)
```html
<div class="eva-3-modal-bottom-sheet -show-modal-bottom-sheet">
  <div class="sheet-container">
    <h4 class="sheet-title">Título</h4>
    <div class="sheet-content">
      <p>Contenido</p>
    </div>
  </div>
</div>
```

##### Expandido (90% altura)
```html
<div class="eva-3-modal-bottom-sheet -show-modal-bottom-sheet -expanded">
  <div class="sheet-container">
    <h4 class="sheet-title">Título</h4>
    <div class="sheet-content">
      <!-- Contenido largo con scroll -->
    </div>
  </div>
</div>
```

##### Sin Título
```html
<div class="eva-3-modal-bottom-sheet -show-modal-bottom-sheet -no-title">
  <div class="sheet-container">
    <div class="sheet-content">
      <!-- Contenido sin título -->
    </div>
  </div>
</div>
```

##### Con Footer Sticky
```html
<div class="eva-3-modal-bottom-sheet -show-modal-bottom-sheet">
  <div class="sheet-container">
    <h4 class="sheet-title">Título</h4>
    <div class="sheet-content">
      <p>Contenido</p>
    </div>
    <div class="sheet-footer">
      <button>Confirmar</button>
    </div>
  </div>
</div>
```

#### Características

##### Handler Visual
El componente incluye automáticamente una barra indicadora (handler) en la parte superior:
- Ancho: 40px
- Alto: 4px
- Color: neutral-400
- Se crea con pseudo-elemento `::before`
- Indica que el modal es arrastrable

##### Alturas
- **Default:** max-height 50% del viewport
- **Expandido:** min-height 90% del viewport

##### Border Radius
- 20px en las esquinas superiores
- Esquinas inferiores sin radius (pegado al borde)

##### Comportamiento de Scroll
- Estado default (50%): overflow hidden, sin scroll
- Estado expandido (90%): overflow-y auto, scroll habilitado

#### Mostrar/Ocultar

Para mostrar:
```html
<div class="eva-3-modal-bottom-sheet -show-modal-bottom-sheet">
  <!-- contenido -->
</div>
```

También bloquea scroll del body:
```html
<html class="-show-modal-bottom-sheet">
  <body>
    <div class="eva-3-modal-bottom-sheet -show-modal-bottom-sheet">
      <!-- contenido -->
    </div>
  </body>
</html>
```

#### Overlay
- Fondo semi-transparente que cubre toda la pantalla
- Click en overlay cierra el modal (si está habilitado)
- Transición suave de 0.3s

#### Estilos CSS

##### Variables
- `$sheet-border-radius: 20px`
- `$sheet-handler-width: 40px` (spacing-10)
- `$sheet-handler-height: 4px` (spacing-1)
- `$default-transition: all 0.3s ease-in-out`

##### Colores
- Background: white
- Handler: neutral-400
- Border footer: neutral-300

##### Transiciones
- Entrada/salida: 0.3s ease-in-out
- Expansión: 0.3s ease-in-out

#### Accesibilidad
- `role="presentation"` en el contenedor
- Click en overlay para cerrar (si está habilitado)
- Gestos táctiles para cerrar arrastrando

#### Iconos
- Listados en metadata: `cross`, `close` (pero no usados en el componente)

### React

#### Importación

```jsx
import ModalBottomSheet from '@despegar/eva-ui/ModalBottomSheet';
```

#### Descripción
Bottom sheet para mobile que aparece desde el borde inferior, con título opcional, expansión al 90%, y footer sticky.

#### Props

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `show` | `boolean` | `false` | Controla la visibilidad del modal |
| `onClose` | `function` | `() => {}` | Callback que se ejecuta al cerrar. Recibe `(event, 'overlay')` |
| `title` | `string` | `''` | Título del modal. Si está vacío, no se muestra |
| `expanded` | `boolean` | `false` | Expande el modal a 90% de altura |
| `showStickyFooter` | `boolean` | `false` | Muestra footer sticky en la parte inferior |
| `footer` | `node` | `''` | Contenido del footer |
| `closeOnClickOutside` | `boolean` | `false` | Permite cerrar haciendo click en el overlay |
| `className` | `string` | `''` | Clases CSS adicionales |
| `children` | `any` | `''` | Contenido del modal |

#### Uso Básico

```jsx
import React, { useState } from 'react';
import ModalBottomSheet from '@despegar/eva-ui/ModalBottomSheet';

function MyComponent() {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(true)}>
        Abrir Bottom Sheet
      </button>

      <ModalBottomSheet
        show={show}
        onClose={() => setShow(false)}
        title="Selecciona una opción"
      >
        <ul>
          <li>Opción 1</li>
          <li>Opción 2</li>
          <li>Opción 3</li>
        </ul>
      </ModalBottomSheet>
    </>
  );
}
```

#### Ejemplos

##### Modal Expandido

```jsx
<ModalBottomSheet
  show={show}
  onClose={() => setShow(false)}
  title="Contenido Largo"
  expanded
>
  <div style={{ height: '1000px' }}>
    <p>Contenido largo con scroll...</p>
  </div>
</ModalBottomSheet>
```

##### Con Footer Sticky

```jsx
<ModalBottomSheet
  show={show}
  onClose={() => setShow(false)}
  title="Formulario"
  showStickyFooter
  footer={
    <button onClick={handleSubmit}>
      Guardar
    </button>
  }
>
  <form>
    <input type="text" placeholder="Nombre" />
    <input type="email" placeholder="Email" />
  </form>
</ModalBottomSheet>
```

##### Sin Título

```jsx
<ModalBottomSheet
  show={show}
  onClose={() => setShow(false)}
  title=""
>
  <p>Contenido sin título</p>
</ModalBottomSheet>
```

##### Con Cierre por Click Fuera

```jsx
<ModalBottomSheet
  show={show}
  onClose={(event, source) => {
    console.log('Cerrado desde:', source); // 'overlay'
    setShow(false);
  }}
  title="Opciones"
  closeOnClickOutside
>
  <p>Click fuera para cerrar</p>
</ModalBottomSheet>
```

##### Modal con Lista de Opciones

```jsx
function OptionsSheet() {
  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState(null);

  const options = [
    { id: 1, label: 'Opción 1' },
    { id: 2, label: 'Opción 2' },
    { id: 3, label: 'Opción 3' }
  ];

  const handleSelect = (option) => {
    setSelected(option);
    setShow(false);
  };

  return (
    <>
      <button onClick={() => setShow(true)}>
        Seleccionar: {selected?.label || 'Ninguna'}
      </button>

      <ModalBottomSheet
        show={show}
        onClose={() => setShow(false)}
        title="Selecciona una opción"
      >
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {options.map(option => (
            <li
              key={option.id}
              onClick={() => handleSelect(option)}
              style={{
                padding: '16px',
                borderBottom: '1px solid #eee',
                cursor: 'pointer'
              }}
            >
              {option.label}
            </li>
          ))}
        </ul>
      </ModalBottomSheet>
    </>
  );
}
```

##### Control Dinámico de Expansión

```jsx
function DynamicSheet() {
  const [show, setShow] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <ModalBottomSheet
      show={show}
      onClose={() => setShow(false)}
      title="Contenido Dinámico"
      expanded={expanded}
      showStickyFooter
      footer={
        <button onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Contraer' : 'Expandir'}
        </button>
      }
    >
      <p>Este modal se puede expandir dinámicamente</p>
      {expanded && (
        <div>
          <p>Contenido adicional cuando está expandido...</p>
        </div>
      )}
    </ModalBottomSheet>
  );
}
```

#### Manejo del Callback onClose

El callback `onClose` recibe dos parámetros:
1. `event`: El evento original
2. `source`: String indicando el origen del cierre. Actualmente: `'overlay'`

```jsx
const handleClose = (event, source) => {
  console.log('Evento:', event);
  console.log('Origen:', source); // 'overlay' si se cerró clickeando fuera
  
  // Lógica personalizada
  if (source === 'overlay') {
    console.log('Usuario cerró clickeando fuera');
  }
  
  setShow(false);
};

<ModalBottomSheet
  show={show}
  onClose={handleClose}
  closeOnClickOutside
>
  Contenido
</ModalBottomSheet>
```

#### Características Especiales

##### Handler Visual
El componente incluye automáticamente un indicador visual (barra) en la parte superior que sugiere que el modal puede cerrarse arrastrando hacia abajo. Este elemento se crea automáticamente con CSS.

##### Sin Botón de Cerrar
A diferencia del Modal estándar, este componente NO incluye un botón X de cerrar. El cierre debe manejarse mediante:
- Click en el overlay (si `closeOnClickOutside` es `true`)
- Botones dentro del contenido
- Gestos de arrastre (implementación de usuario)

##### Comportamiento de Scroll
- **Default (50%):** El contenido no tiene scroll
- **Expandido (90%):** El contenido tiene scroll automático si es necesario

#### Notas Importantes

1. **Mobile Only:** Este componente está diseñado específicamente para dispositivos móviles
2. **State Controlado:** Debes manejar el estado `show` externamente
3. **No Close Button:** No hay botón X, el cierre es por overlay o botones en el contenido
4. **StopPropagation:** Los clicks en el sheet-container no cierran el modal
5. **Status New:** Este es un componente nuevo en la librería
6. **Título Opcional:** Si no pasas `title` o pasas string vacío, no se muestra el header

#### Con Otros Componentes

##### Con Checkbox/Radio
```jsx
<ModalBottomSheet
  show={show}
  onClose={() => setShow(false)}
  title="Selecciona opciones"
  showStickyFooter
  footer={<button onClick={handleApply}>Aplicar</button>}
>
  <Checkbox label="Opción 1" />
  <Checkbox label="Opción 2" />
  <Checkbox label="Opción 3" />
</ModalBottomSheet>
```

##### Con Input
```jsx
<ModalBottomSheet
  show={show}
  onClose={() => setShow(false)}
  title="Buscar"
>
  <Input
    placeholder="Escribe para buscar..."
    onChange={handleSearch}
  />
</ModalBottomSheet>
```

#### Accesibilidad

- ✅ `role="presentation"` en contenedores
- ✅ Handler visual indica interactividad
- ✅ Transiciones suaves
- ⚠️ No incluye soporte de teclado por defecto (mobile-focused)

#### Performance

- Transiciones CSS optimizadas (0.3s ease-in-out)
- Lazy rendering: contenido solo se renderiza cuando `show` es `true`
- Stop propagation evita re-renders innecesarios

---

## Modal Coachmark

### HTML

#### Descripción
Versión de modal enfocada en onboarding/presentación de nuevas funcionalidades. Usa tamaño small por defecto, sin título propio y con pasos navegables.

#### Estructura Base
```html
<div class="eva-3-modal--coachmark -sm -show-modal">
  <ul class="modal-coachmark-steps-container">
    <li class="modal-coachmark-step-content -active">
      <div class="modal-coachmark-img-container">
        <img src="imagen.svg" alt="Ilustración" />
      </div>
      <div class="modal-coachmark-title"><h4>Paso 1</h4></div>
      <div class="modal-coachmark-description"><p>Descripción</p></div>
    </li>
    <!-- más pasos -->
  </ul>

  <div class="modal-coachmark-nav-dots">
    <!-- NavDots indicadores de paso -->
  </div>

  <div class="modal-coachmark-actions">
    <div class="modal-coachmark-actions-container">
      <button>Anterior</button>
      <button>Siguiente</button>
    </div>
  </div>
</div>
```

#### Variantes y Estados
- `-sm` (default) o `-lg` para tamaño grande.
- `-info` aplica fondo de color (cuando `color` es true y `noColor` es false).
- Con pasos (`steps=true`): renderiza lista de pasos y botones anterior/siguiente.
- Con nav dots (`withNavDots`): muestra indicadores de progreso, dentro o fuera según tamaño.

#### Subcomponentes (markup sugerido)
- **Step** (`modal-coachmark-step-content`): bloque de un paso, recibe `-active`.
- **ImgContainer**: imagen ilustrativa.
- **Title**: título del paso (usa `Heading` h3/h4).
- **Description**: texto descriptivo (puede incluir headings/body).
- **NavDots**: indicadores de paso (`eva-3-nav-dots`).
- **Actions**: contenedor de botones (Anterior/Siguiente/Finalizar).

#### Props Clave (comportamiento esperado)
- `show`: muestra/oculta el modal (añade `-show-modal`).
- `toggleModal`: callback de cierre.
- `size`: 'sm' | 'lg'.
- `color`: habilita fondo coloreado; `noColor` lo desactiva.
- `steps`: modo pasos (agrega botones prev/next y nav dots opcional).
- `withNavDots`: muestra nav dots (en sm dentro del bloque central; en lg junto a acciones).
- `step`: índice inicial activo.
- `prevStepText` / `nextStepText` / `finishStepText`: textos de botones.
- `onEndModal`: callback al finalizar (último paso).
- `closeOnClickOutside`: permite cierre por overlay.
- `tiers`: ajusta colores para loyalty tiers.
- `children`: pasos (Step/ImgContainer/Title/Description).

#### Flujo de Pasos (recomendado)
1. Definir array de pasos como `children`.
2. Controlar estado de paso activo (prop `step` inicial, interno maneja `tab`).
3. Botones: "Anterior" disponible desde paso > 0. "Siguiente" avanza; en último paso muestra `finishStepText` y ejecuta `onEndModal` + `toggleModal`.
4. NavDots reflejan el paso activo.

#### Accesibilidad
- Mantener focus en botones de navegación.
- Proveer `aria-label` en botones de cierre heredados del modal base.
- Evitar textos solo en imágenes; incluir `alt` descriptivo.

#### Iconos
- Usa los íconos de cierre del modal base (cross/close) según plataforma.

### React

#### Importación
```jsx
import ModalCoachmark from '@despegar/eva-ui/ModalCoachmark';
```

#### Descripción
Variante de modal para onboarding paso a paso, con soporte de imágenes, dots de navegación y fondo coloreado opcional.

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `show` | bool | false | Muestra el modal |
| `toggleModal` | func | () => {} | **Requerido.** Cierra el modal |
| `size` | 'sm' \| 'lg' | 'sm' | Tamaño del coachmark |
| `color` | bool | false | Fondo coloreado |
| `noColor` | bool | false | Fuerza fondo sin color aun con `color` |
| `steps` | bool | false | Activa modo pasos (prev/next) |
| `withNavDots` | bool | false | Muestra indicadores de pasos |
| `step` | number | 0 | Paso inicial (0-index) |
| `prevStepText` | string | 'Anterior' | Texto botón previo |
| `nextStepText` | string | 'Siguiente' | Texto botón siguiente |
| `finishStepText` | string | 'Entendido' | Texto botón final |
| `onEndModal` | func | () => {} | Callback al finalizar (último paso) |
| `closeOnClickOutside` | bool | true | Cierra al clickear overlay |
| `tiers` | bool | false | Ajustes de color para loyalty |
| `className` | string | '' | Clases adicionales |
| `children` | nodes | pasos/elementos | Pasos o contenido custom |

##### Subcomponentes exportados
- `ModalCoachmark.Step`
- `ModalCoachmark.ImgContainer`
- `ModalCoachmark.Title`
- `ModalCoachmark.Description`

#### Uso Básico (un paso)
```jsx
const [show, setShow] = useState(false);

<ModalCoachmark
  show={show}
  toggleModal={() => setShow(false)}
>
  <ModalCoachmark.Step active>
    <ModalCoachmark.ImgContainer src="/demo.svg" alt="Onboarding" />
    <ModalCoachmark.Title>
      <h4>Nueva funcionalidad</h4>
    </ModalCoachmark.Title>
    <ModalCoachmark.Description>
      <p>Te mostramos cómo usarla.</p>
    </ModalCoachmark.Description>
  </ModalCoachmark.Step>
</ModalCoachmark>
```

#### Múltiples Pasos con NavDots
```jsx
const steps = [
  {
    img: '/s1.svg',
    title: 'Paso 1',
    desc: 'Intro',
  },
  {
    img: '/s2.svg',
    title: 'Paso 2',
    desc: 'Acción',
  },
  {
    img: '/s3.svg',
    title: 'Paso 3',
    desc: 'Listo',
  }
];

const [show, setShow] = useState(false);
const [tab, setTab] = useState(0);

<ModalCoachmark
  show={show}
  toggleModal={() => setShow(false)}
  steps
  withNavDots
  step={0}
  prevStepText="Atrás"
  nextStepText="Siguiente"
  finishStepText="Entendido"
  onEndModal={() => console.log('Fin')}
>
  {steps.map((s, i) => (
    <ModalCoachmark.Step key={i} active={tab === i}>
      <ModalCoachmark.ImgContainer src={s.img} alt={s.title} />
      <ModalCoachmark.Title>
        <h4>{s.title}</h4>
      </ModalCoachmark.Title>
      <ModalCoachmark.Description>
        <p>{s.desc}</p>
      </ModalCoachmark.Description>
    </ModalCoachmark.Step>
  ))}
</ModalCoachmark>
```

#### Variante con Color de Fondo
```jsx
<ModalCoachmark
  show={show}
  toggleModal={() => setShow(false)}
  color
  steps
  withNavDots
>
  <ModalCoachmark.Step active>
    <ModalCoachmark.Title>
      <h4>Título</h4>
    </ModalCoachmark.Title>
    <ModalCoachmark.Description>
      <p>Descripción</p>
    </ModalCoachmark.Description>
  </ModalCoachmark.Step>
</ModalCoachmark>
```

#### Manejo de Finalización
El componente internamente llama `onEndModal()` y luego `toggleModal()` cuando se presiona el botón final en el último paso.

```jsx
const handleEnd = () => {
  track('coachmark_finished');
};

<ModalCoachmark
  show={show}
  toggleModal={() => setShow(false)}
  steps
  onEndModal={handleEnd}
/>
```

#### Consejos
- Máximo 3-5 pasos para no fatigar al usuario.
- Mantener textos breves y con acción clara.
- Usar imágenes/ilustraciones livianas.
- Permitir cierre rápido (overlay / ESC heredado del modal base).

---

## Modal Fullscreen

### HTML

#### Descripción
Pantalla intermedia tipo modal a fullscreen para dashboards. Incluye header con breadcrumb opcional y botón de cierre; cuerpo para contenido flexible.

#### Estructura HTML
```html
<div class="eva-3-modal-fullscreen -show-modal">
  <div class="modal-fullscreen-header">
    <i class="modal-fullscreen-close" role="button" aria-label="Close modal"></i>
    <div class="modal-fullscreen-header-container">
      <!-- Breadcrumb opcional -->
      <nav class="breadcrumb">Inicio / Sección</nav>
      <!-- Título -->
      <h4 class="modal-fullscreen-title">Tus productos</h4>
    </div>
  </div>
  <div class="modal-fullscreen-content">
    <div>
      <!-- Contenido principal -->
    </div>
  </div>
</div>
```

#### Variantes
- `-no-padding`: quita padding del contenedor de contenido.
- `-close-on-left`: mueve el botón de cierre a la izquierda en mobile (<768px) para patrón de navegación.
- Sin título: ocultar `<h4>` si no se pasa `title` o se usa prop `noTitle`.

#### Accesibilidad
- Botón de cerrar con `role="button"`, `tabIndex=0`, `aria-label="Close modal"`.
- Soporte de teclado: tecla ESC cierra.

#### Iconos
- `cross` (close), `close` (alias)

### React

#### Importación
```jsx
import ModalFullscreen from '@despegar/eva-ui/ModalFullscreen';
```

#### Descripción
Modal de pantalla completa para flujos complejos, con header, soporte de breadcrumb y opción de mover el cierre a la izquierda en mobile.

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `show` | bool | false | Muestra el modal fullscreen |
| `toggleModal` | func | — (req) | Callback de cierre (X, ESC) |
| `title` | string | 'Tus productos' | Título en header |
| `noPadding` | bool | false | Quita padding del contenido |
| `closeOnLeftMobile` | bool | false | Mueve botón de cierre a la izquierda en mobile (<768px) |
| `Breadcrumb` | node | undefined | Breadcrumb opcional en header |
| `className` | string | '' | Clases extra |
| `children` | any | <> </> | Contenido principal |

#### Uso Básico
```jsx
const [open, setOpen] = useState(false);

<ModalFullscreen
  show={open}
  toggleModal={() => setOpen(false)}
  title="Detalle"
>
  <p>Contenido fullscreen</p>
</ModalFullscreen>
```

#### Con Breadcrumb y close a la izquierda (mobile)
```jsx
const bc = (
  <Breadcrumb>
    <Breadcrumb.Item>Inicio</Breadcrumb.Item>
    <Breadcrumb.Item>Dashboard</Breadcrumb.Item>
    <Breadcrumb.Item active>Detalle</Breadcrumb.Item>
  </Breadcrumb>
);

<ModalFullscreen
  show={open}
  toggleModal={() => setOpen(false)}
  title="Dashboard"
  Breadcrumb={bc}
  closeOnLeftMobile
>
  <YourContent />
</ModalFullscreen>
```

#### Sin padding
```jsx
<ModalFullscreen
  show={open}
  toggleModal={() => setOpen(false)}
  noPadding
>
  <FullWidthGrid />
</ModalFullscreen>
```

#### Notas
- Controlado externamente con `show`.
- ESC y click en X disparan `toggleModal`.
- `closeOnLeftMobile` aplica pattern back en mobile.
- Si no se pasa `title` (o se gestiona internamente), ocultar el `<h4>` según diseño.

---

## Modal Side Sheet

### HTML

#### Descripción
Modal lateral deslizable desde izquierda o derecha. Incluye header con título y botón de cierre, contenido scrollable y footer sticky opcional.

#### Estructura HTML
```html
<div class="eva-3-modal-side-sheet -show-modal-side-sheet -right -sm">
  <div class="sheet-container">
    <div class="sheet-header">
      <h4 class="sheet-title">Título</h4>
      <i class="modal-close" role="button" aria-label="Close modal"></i>
    </div>
    <div class="sheet-content">
      <!-- contenido -->
    </div>
    <div class="sheet-footer">
      <!-- footer sticky opcional -->
    </div>
  </div>
</div>
```

#### Variantes
- Tamaños: `-sm`, `-md`, `-lg`.
- Posición: `-right` (default) o `-left`.
- `-white`: fondo blanco.
- `-fixed-header`: header fijo.
- `-no-padding`: sin padding en contenido.
- `-no-title`: oculta el título.
- Footer sticky: `-show-sticky-footer` cuando hay footer.

#### Props clave (referencia de comportamiento)
- `show`: muestra/oculta (`-show-modal-side-sheet`).
- `toggleModal`: callback de cierre (ícono X, ESC).
- `white`: aplica fondo blanco.
- `fixedHeader`: hace sticky el header.
- `noPadding`: remueve padding del contenido.
- `noTitle`: oculta el título.
- `size`: 'sm' | 'md' | 'lg'.
- `position`: 'right' | 'left'.
- `showStickyFooter`: muestra footer fijo.
- `footer`: contenido del footer.
- `title`: texto del título.
- `children`: contenido principal.

#### Accesibilidad
- Botón de cerrar con `role="button"`, `tabIndex=0`, `aria-label`.
- Soporte ESC para cierre.

#### Iconos
- `cross` / `close` (botón de cierre)

### React

#### Importación
```jsx
import ModalSideSheet from '@despegar/eva-ui/ModalSideSheet';
```

#### Descripción
Side sheet deslizable desde izquierda/derecha, con header opcional, tamaños (`sm/md/lg`) y footer sticky.

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `show` | bool | false | Muestra el side sheet |
| `toggleModal` | func | — (req) | Callback de cierre (X, ESC) |
| `title` | string | 'Titulo...' | Texto del header |
| `white` | bool | false | Fondo blanco |
| `fixedHeader` | bool | false | Header sticky |
| `noTitle` | bool | false | Oculta título |
| `noPadding` | bool | false | Sin padding en contenido |
| `size` | 'sm' \| 'md' \| 'lg' | 'sm' | Tamaño |
| `position` | 'right' \| 'left' | 'right' | Lado de despliegue |
| `showStickyFooter` | bool | false | Muestra footer fijo |
| `footer` | node | '' | Contenido del footer sticky |
| `className` | string | '' | Clases extra |
| `children` | any | demo | Contenido principal |

#### Uso Básico
```jsx
const [open, setOpen] = useState(false);

<ModalSideSheet
  show={open}
  toggleModal={() => setOpen(false)}
  title="Filtros"
>
  <p>Contenido de filtros...</p>
</ModalSideSheet>
```

#### Con Footer Sticky
```jsx
<ModalSideSheet
  show={open}
  toggleModal={() => setOpen(false)}
  title="Acción"
  showStickyFooter
  footer={
    <div className="actions">
      <button onClick={() => setOpen(false)}>Cancelar</button>
      <button onClick={handleApply}>Aplicar</button>
    </div>
  }
>
  <LongList />
</ModalSideSheet>
```

#### Posición Izquierda y Header Fijo
```jsx
<ModalSideSheet
  show={open}
  toggleModal={() => setOpen(false)}
  title="Menu"
  position="left"
  fixedHeader
>
  <MenuItems />
</ModalSideSheet>
```

#### Sin Título y Sin Padding
```jsx
<ModalSideSheet
  show={open}
  toggleModal={() => setOpen(false)}
  noTitle
  noPadding
>
  <FullBleedContent />
</ModalSideSheet>
```

#### Notas
- Controlado externamente con `show`.
- Click en X y tecla ESC disparan `toggleModal`.
- Si `noTitle` es true, el `<h4>` no se renderiza.
- `fixedHeader` útil para contenidos largos.

---

## Modal Tiers

### HTML

#### Descripción
Variante de modal para procesos de onboarding de Loyalty (tiers). Basado en ModalCoachmark, tamaño grande, con contenido rico (timeline, breakdown, cards) y estilo loyalty.

#### Estructura General
Usa `ModalCoachmark` internamente con `size="lg"`, `steps={false}`, `noColor`, `tiers`, `className="... -show-sticky-footer -tier-header"`.

```html
<div class="eva-3-modal--tiers -show-modal -show-sticky-footer -tier-header">
  <!-- Contenido compuesto por subcomponentes -->
</div>
```

#### Subcomponentes Exportados (markup sugerido)
- `ModalTiers.Title`: Título principal (usa `ModalCoachmark.Title` + clases de color según `type`).
- `ModalTiers.Description`: Contenedor principal con timeline.
- `Timeline`: Lista de eventos.
- `TimelineItem`: Ítems del timeline.
  - `TimelineItem.Title` / `ItemTitle`: contiene `Image` + `Message`.
  - `TimelineItem.Detail` / `Detail`: tarjetas de detalle (usa `Card`).
    - `Detail.Row` (DetailRow): filas de resumen.
    - `Detail.Breakdown` (Breakdown): lista de conceptos/valores.
      - `Breakdown.Cell` (Cell): fila simple (concepto/valor).
- `Message`: texto de evento.
- `Image`: ilustración (por default URLs estáticas de loyalty).

#### Props Clave
- `show`: muestra/oculta.
- `toggleModal`: callback de cierre.
- `type`: 'traveler' | 'global' | 'explorer' (define esquema de color/ilustraciones).
- `children`: permite inyectar Title/Description personalizados.
- `className`: clases extra.

#### Ejemplo Simple
```html
<div class="eva-3-modal--tiers -show-modal">
  <!-- Title -->
  <div class="modal-coachmark-title">Pasaporte Viajero</div>
  <!-- Description con Timeline -->
  <ul class="modal-tiers-timeline">
    <li class="modal-tiers-timeline-item">
      <div class="modal-tiers-timeline-title">
        <img src=".../ly-modal-passport.svg" alt="" />
        <p>Compró un alojamiento por USD 1.000</p>
      </div>
      <div class="modal-tiers-timeline-detail">
        <!-- Breakdown -->
      </div>
    </li>
  </ul>
</div>
```

#### Uso Sugerido (semántico)
- `Title`: texto principal + subtítulo + descripción de programa.
- `Description`: contiene un `Timeline` con `TimelineItem`s.
- Cada `TimelineItem` puede tener `ItemTitle` (Image + Message) y `Detail` (tarjeta con Breakdown/Rows).
- `Breakdown`: lista de conceptos/valores (Cell).
- `DetailRow`: filas adicionales (totales, multiplicadores, puntos, etc.).

#### Iconos
- No usa íconos propios; se apoya en ilustraciones/sprites de loyalty.

#### Sprites
- `ly-background-dashline.svg`
- `ly_modal_explorador.svg`
- `ly_modal_global.svg`
- `ly_modal_viajero.svg`

### React

#### Importación
```jsx
import ModalTiers from '@despegar/eva-ui/ModalTiers';
```

#### Descripción
Variante loyalty basada en coachmark para mostrar niveles/timeline de acumulación con estilos según tipo de viajero.

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `show` | bool | false | Muestra el modal |
| `toggleModal` | func | — (req) | Callback de cierre |
| `type` | 'traveler' \| 'global' \| 'explorer' | 'traveler' | Tipo de viajero (colores/ilustraciones) |
| `className` | string | '' | Clases extra |
| `children` | nodes | Title + Description por defecto | Contenido personalizado |

> Internamente: `size="lg"`, `steps={false}`, `noColor`, `tiers`, `closeOnClickOutside` propagado.

#### Subcomponentes
- `ModalTiers.Title`
- `ModalTiers.Description`
- `ModalTiers.Timeline`
- `ModalTiers.Timeline.Item` (alias TimelineItem)
- `ModalTiers.ItemTitle` (Title del item)
- `ModalTiers.ItemTitle.Image`
- `ModalTiers.ItemTitle.Message`
- `ModalTiers.Detail`
  - `Detail.Row`
  - `Detail.Breakdown`
    - `Breakdown.Cell`
- `ModalTiers.Message`
- `ModalTiers.Image`

#### Uso Básico
```jsx
const [open, setOpen] = useState(false);

<ModalTiers
  show={open}
  toggleModal={() => setOpen(false)}
  type="traveler"
>
  <ModalTiers.Title>
    <Heading variant="overline-1">Pasaporte</Heading>
    <Heading variant="h3">Viajero</Heading>
    <Heading variant="body-1">Registrate y sumá puntos.</Heading>
  </ModalTiers.Title>

  <ModalTiers.Description>
    <ModalTiers.Timeline>
      <ModalTiers.Timeline.Item>
        <ModalTiers.ItemTitle>
          <ModalTiers.Image src="https://.../ly-modal-passport.svg" />
          <ModalTiers.Message>Compró un alojamiento por USD 1.000</ModalTiers.Message>
        </ModalTiers.ItemTitle>
        <ModalTiers.Detail shadow>
          <ModalTiers.Detail.Breakdown>
            <ModalTiers.Detail.Breakdown.Cell>
              <span>Hotel</span><span>USD 800</span>
            </ModalTiers.Detail.Breakdown.Cell>
            <ModalTiers.Detail.Breakdown.Cell>
              <span>Impuestos</span><span>USD 200</span>
            </ModalTiers.Detail.Breakdown.Cell>
          </ModalTiers.Detail.Breakdown>
          <ModalTiers.Detail.Row separator>
            <Heading variant="p">TOTAL</Heading>
            <span><Heading variant="caption">USD</Heading><Heading variant="h4">1000</Heading></span>
          </ModalTiers.Detail.Row>
        </ModalTiers.Detail>
      </ModalTiers.Timeline.Item>
    </ModalTiers.Timeline>
  </ModalTiers.Description>
</ModalTiers>
```

#### Tipos (type)
- `traveler` | `global` | `explorer`: ajusta colores y sprites de loyalty.

#### Notas
- Marcado como `toBeDeprecated`; usar solo si no hay reemplazo.
- Basado en `ModalCoachmark`, hereda cierre por overlay si se pasa `closeOnClickOutside`.
- Footer sticky proviene de clases `-show-sticky-footer` en className base.

---

## Mosaic Gallery

### HTML

#### Descripción
Galería en mosaico (máx 4 imágenes) con botón opcional "Ver galería". Distribuye imágenes en grilla responsive con proporciones predefinidas.

#### Estructura HTML
```html
<div class="eva-3-mosaic-gallery">
  <div class="mosaic-gallery-actions-container">
    <button class="mosaic-gallery-button">Ver galería</button>
  </div>
  <ul class="mosaic-gallery-list -no-gutter">
    <li class="mosaic-gallery-item -lg-8 -md-6">
      <img class="mosaic-gallery-image" src="img1.jpg" alt="img 1" />
    </li>
    <li class="mosaic-gallery-item -lg-4 -md-6">
      <img class="mosaic-gallery-image" src="img2.jpg" alt="img 2" />
    </li>
    <li class="mosaic-gallery-item -lg-2 -md-3">
      <img class="mosaic-gallery-image" src="img3.jpg" alt="img 3" />
    </li>
    <li class="mosaic-gallery-item -lg-2 -md-3">
      <img class="mosaic-gallery-image" src="img4.jpg" alt="img 4" />
    </li>
  </ul>
</div>
```

#### Reglas de Layout
- Hasta 4 imágenes.
- Clases por posición:
  - 1ra: `-lg-8 -md-6` (o `-md-12` si es única)
  - 2da: `-lg-4 -md-6`
  - 3ra: `-lg-4 -md-6` si hay 3; `-lg-2 -md-3` si hay 4.
  - 4ta: `-lg-2 -md-3`.
- Usa `Grid` sin gutter (`noGutter`).

#### Variantes
- Botón a la izquierda: `-loyalty` (cuando `buttonOnLeft` es true).
- Sin botón: ocultar acciones (`showButton=false`).

#### Iconos
- No usa iconos.

### React

#### Importación
```jsx
import MosaicGallery from '@despegar/eva-ui/MosaicGallery';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `showButton` | bool | true | Muestra botón "Ver galería" |
| `buttonOnLeft` | bool | false | Variante leal/izquierda (`-loyalty`) |
| `onButtonClick` | func | () => {} | Callback al click del botón |
| `className` | string | '' | Clases extra |
| `children` | `MosaicGallery.Image[]` | 4 demo | Imágenes a renderizar |

##### Subcomponente
- `MosaicGallery.Image` con props `src`, `alt`.

#### Uso Básico
```jsx
<MosaicGallery>
  <MosaicGallery.Image src="/img1.jpg" alt="Principal" />
  <MosaicGallery.Image src="/img2.jpg" alt="Secundaria 1" />
  <MosaicGallery.Image src="/img3.jpg" alt="Secundaria 2" />
  <MosaicGallery.Image src="/img4.jpg" alt="Secundaria 3" />
</MosaicGallery>
```

#### Botón a la izquierda (loyalty)
```jsx
<MosaicGallery
  buttonOnLeft
  onButtonClick={() => openLightbox()}
>
  {images.map((src, i) => (
    <MosaicGallery.Image key={i} src={src} alt={`Foto ${i+1}`} />
  ))}
</MosaicGallery>
```

#### Sin botón
```jsx
<MosaicGallery showButton={false}>
  {/* imágenes */}
</MosaicGallery>
```

#### Notas
- Máximo 4 imágenes (el layout asigna spans según índice). Si se pasa Fragment, se leen sus children.
- Usa Grid interno sin gutter; no requiere NavDots.
- El botón dispara `onButtonClick`; sin esa prop no hace nada.

---

## Nav Dots

### HTML

#### Descripción
Átomo de bullets/steps para navegación (carouseles o steps). Soporta variantes de color, tamaño y modo carousel que asigna clases de proximidad.

#### Estructura HTML
```html
<ul class="eva-3-nav-dots -center -sm">
  <li class="nav-dot -active"></li>
  <li class="nav-dot"></li>
  <li class="nav-dot"></li>
</ul>
```

#### Variantes
- Tamaños: `-sm`, `-lg`, default sin sufijo.
- Posición: `-left`, `-center`, `-right`.
- Colores: `-lighten` (variant lighten) o default.
- Modo carousel (`-carousel`): cada dot recibe clases `-active`, `-nearest`, `-near`, `-far` según distancia al activo.

### React

#### Importación
```jsx
import NavDots from '@despegar/eva-ui/NavDots';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | '' \| 'lighten' | '' | Variante de color |
| `position` | '' \| 'left' \| 'center' \| 'right' | '' | Alineación |
| `size` | '' \| 'sm' \| 'lg' | '' | Tamaño (requerido en PropTypes) |
| `carousel` | bool | false | Asigna clases según distancia al activo |
| `className` | string | '' | Clases extra |
| `children` | `NavDots.Dot[]` | demo | Dots a renderizar |

##### Subcomponente Dot
Props: `className`, `active`, `onClick`.

#### Uso Básico
```jsx
<NavDots size="sm" position="center">
  <NavDots.Dot active />
  <NavDots.Dot />
  <NavDots.Dot />
</NavDots>
```

#### Modo Carousel (clases de proximidad)
```jsx
<NavDots size="sm" carousel>
  <NavDots.Dot active />
  <NavDots.Dot />
  <NavDots.Dot />
  <NavDots.Dot />
</NavDots>
```
Las clases aplicadas por distancia al activo: `-active`, `-nearest`, `-near`, `-far`.

#### Con Handler de Click
```jsx
const [index, setIndex] = useState(0);

<NavDots size="lg" position="right">
  {[0,1,2].map(i => (
    <NavDots.Dot
      key={i}
      active={i === index}
      onClick={() => setIndex(i)}
    />
  ))}
</NavDots>
```

#### Notas
- El componente clona los children para asignar `key` y clases; pasar `active` en el Dot que corresponda.
- En modo `carousel`, solo un dot debe tener `active` para que el cálculo de proximidad funcione.

---

## Nav Slider

### HTML

#### Descripción
Controles de navegación con flechas (prev/next) para carouseles o listados. Soporta tamaños, variantes de color y estados deshabilitado.

#### Estructura HTML
```html
<div class="eva-3-nav-slider -md -white -left">
  <i class="nav-slider-icon -chevron-left"></i>
</div>
<div class="eva-3-nav-slider -md -white -right">
  <i class="nav-slider-icon -chevron-right"></i>
</div>
```

#### Variantes
- Tamaños: `-sm`, `-md`, `-lg`, `-xlg`.
- Colores: `-white`, `-negative`, default.
- Estados: `-disabled`.
- Visibilidad: se puede ocultar izquierda (`hideLeft`) o derecha (`hideRight`).

#### Iconos
- `chevron-left`, `chevron-right` (renderizados en el componente)
- Metadata incluye `arrow-left`, `arrow-right` (no usados en JSX)

### React

#### Importación
```jsx
import NavSlider from '@despegar/eva-ui/NavSlider';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | 'sm' \| 'md' \| 'lg' \| 'xlg' | 'md' | Tamaño |
| `variant` | 'white' \| 'negative' \| '' | 'white' | Estilo de color |
| `disabled` | bool | false | Estado deshabilitado |
| `hideLeft` | bool | false | Oculta flecha izquierda |
| `hideRight` | bool | false | Oculta flecha derecha |
| `onClick` | func | — | Handler para ambas flechas (fallback) |
| `onLeftClick` | func | `onClick` | Handler específico izquierda |
| `onRightClick` | func | `onClick` | Handler específico derecha |
| `className` | string | '' | Clases extra |

#### Uso Básico
```jsx
<NavSlider
  size="md"
  variant="white"
  onLeftClick={prev}
  onRightClick={next}
/>
```

#### Solo flecha derecha
```jsx
<NavSlider
  hideLeft
  onRightClick={next}
/>
```

#### Deshabilitado
```jsx
<NavSlider disabled onLeftClick={prev} onRightClick={next} />
```

#### Notas
- En desktop: left click => keyCode 37, right click => keyCode 39 en onKeyPress.
- Si `onLeftClick`/`onRightClick` no se pasan, usa `onClick` (uno para ambos lados).
- Añade clase `-eva-3-shadow-line-hover` cuando `variant === 'white'`.

---

## Nav View More

### HTML

#### Descripción
Molécula para ver más elementos (abrir galería o listado). Dos variantes: elements (círculo con flecha) e images (ícono picture grande).

#### Estructura HTML
```html
<div class="eva-3-nav-view-more -eva-3-tc-blue-3">
  <div class="view-more-circle -eva-3-shadow-static-hover">
    <i class="view-more-icon -arrow-bold-right"></i>
  </div>
  <span class="view-more-label">Ver más</span>
</div>
```

#### Variantes
- `variant="elements"` (default): círculo con flecha `arrow-bold-right`, texto coloreado azul.
- `variant="images"`: ícono `picture` grande, texto en blanco.

#### Iconos
- `arrow-bold-right`, `arrow-bold-left`, `picture` (según variante y metadatos)

### React

#### Importación
```jsx
import NavViewMore from '@despegar/eva-ui/NavViewMore';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `variant` | 'elements' \| 'images' | 'elements' | Tipo de visual |
| `label` | string | 'Ver más' | Texto debajo del ícono |
| `onClick` | func | () => {} | Acción al click |
| `className` | string | '' | Clases extra |

#### Uso Básico
```jsx
<NavViewMore onClick={() => openGallery()} />
```

#### Variante Imágenes
```jsx
<NavViewMore
  variant="images"
  label="Ver todas las fotos"
  onClick={openGallery}
/>
```

#### Notas
- Añade clases de color según `variant`: `-eva-3-tc-blue-3` (elements) o `-eva-3-tc-white` (images).
- Incluye sombra hover en el círculo (`-eva-3-shadow-static-hover`) en variant elements.

---

## NPS

### HTML

#### Descripción
Módulo para capturar Net Promoter Score (0-10) con labels, slider y tooltip para cada valor.

#### Estructura HTML
```html
<div class="eva-3-nps -selected-7">
  <div class="nps-title">¿Qué tan probable...?</div>
  <p class="nps-status">7: Probable</p>
  <div class="nps-container">
    <ul class="nps-options">
      <span class="nps-option -eva-3-hide-large -eva-3-hide-medium">N/A</span>
      <li class="nps-option" data-value="0">Nada Probable</li>
      ...
      <li class="nps-option -active" data-value="7">Probable</li>
    </ul>
    <div class="nps-input-container">
      <input type="range" min="-1" max="10" class="nps-input" />
      <span class="nps-input-help-caption -eva-3-fl">Poco probable</span>
      <span class="nps-input-help-caption -eva-3-fr">Muy probable</span>
    </div>
  </div>
</div>
```

#### Comportamiento
- Muestra título (heading h5).
- Estado seleccionado refleja en clase `-selected-{score}` y texto de estado.
- Lista de opciones 0-10 con tooltip (en React).
- Slider range -1 a 10 (incluye N/A via -1 o click en N/A en mobile).

#### Iconos
- No usa iconos.

### React

#### Importación
```jsx
import Nps from '@despegar/eva-ui/Nps';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `setScore` | func | — (req) | Callback al seleccionar un valor (recibe número/string) |
| `title` | string | "¿Qué tan probable..." | Título mostrado (Heading h5) |
| `npsScale` | shape {0-10:string} | mapa por defecto | Texto por score |
| `currentScore` | number \| string | 0 | Valor actual (-1 para N/A) |
| `className` | string | '' | Clases extra |

#### Uso Básico
```jsx
const [score, setScore] = useState(0);

<Nps
  currentScore={score}
  setScore={(value) => setScore(Number(value))}
  title="¿Qué tan probable es que recomiendes...?"
/>
```

#### Con escala custom
```jsx
const scale = {
  0: 'Nada probable',
  1: 'Nada probable',
  2: 'Poco probable',
  3: 'Poco probable',
  4: 'Neutral',
  5: 'Neutral',
  6: 'Probable',
  7: 'Probable',
  8: 'Muy probable',
  9: 'Muy probable',
  10: 'Extremadamente probable',
};

<Nps
  npsScale={scale}
  setScore={handleScore}
  currentScore={score}
/>
```

#### Notas
- `setScore` se dispara al click en un valor o al mover el slider.
- Los tooltips de las opciones muestran el número; el texto interno muestra la etiqueta.
- Incluye opción "N/A" (visible sólo en mobile mediante clases hide-content). Usa valor -1.
- La clase `-selected-{score}` se aplica según `currentScore` para estilos.

---

## NPS Smileys

### HTML

#### Descripción
Molécula de calificación con cinco caritas (mad, sad, neutral, happy, very-happy) + opción "No aplica". Pensado para estandarizar calificación en PV.

#### Estructura HTML
```html
<div class="eva-3-nps-smileys">
  <p class="nps-label">La confianza que te brindamos</p>
  <div class="nps-scores">
    <div class="smileys-container">
      <label class="smile-score" title="Muy Satisfecho">
        <input type="radio" name="nps-score" data-value="very-happy" />
        <i class="smile-icon -smiley-very-happy"></i>
        <span class="smile-value">Muy Satisfecho</span>
      </label>
      <!-- más smileys -->
    </div>
    <label class="nps-not-apply">
      <input type="checkbox" value="no-aplica" />
      <span>No aplica</span>
    </label>
  </div>
</div>
```

#### Escala por defecto
- `mad`: Nada Satisfecho
- `sad`: Poco Satisfecho
- `neutral`: Indiferente
- `happy`: Satisfecho
- `very-happy`: Muy Satisfecho

#### Comportamiento
- Selección por radio (un valor a la vez) + checkbox "No aplica".
- Íconos: `smiley-{score}` con tamaño `xlg`.
- Texto debajo de cada ícono muestra la etiqueta.

#### Iconos
- `smiley-very-happy`, `smiley-happy`, `smiley-neutral`, `smiley-sad`, `smiley-mad`

### React

#### Importación
```jsx
import NpsSmileys from '@despegar/eva-ui/NpsSmileys';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `setScore` | func | — (req) | Callback al seleccionar valor (string) |
| `npsSmileysScale` | shape | mapa por defecto | Etiquetas por smiley key |
| `currentScore` | number \| string | '' | Valor actual ('mad'...'very-happy' o 'no-aplica') |
| `title` | string | 'La confianza que te brindamos' | Texto superior |
| `className` | string | '' | Clases extra |

#### Uso Básico
```jsx
const [score, setScore] = useState('');

<NpsSmileys
  currentScore={score}
  setScore={setScore}
/>
```

#### Con etiquetas personalizadas
```jsx
const scale = {
  mad: 'Muy disconforme',
  sad: 'Disconforme',
  neutral: 'Neutral',
  happy: 'Conforme',
  'very-happy': 'Muy conforme',
};

<NpsSmileys
  npsSmileysScale={scale}
  currentScore={score}
  setScore={setScore}
  title="¿Cómo te sentiste con el servicio?"
/>
```

#### Manejo de "No aplica"
```jsx
<NpsSmileys
  currentScore={score}
  setScore={(val) => setScore(val)}
/>
```
Seleccionar el checkbox "No aplica" envía `"no-aplica"`. Gestiona en tu estado para limpiar radios si corresponde.

#### Notas
- Cada smiley es un `input radio` con `data-value` y `checked` según `currentScore`.
- Ícono: `smiley-{score}` (size `xlg`).
- El checkbox "No aplica" usa `Checkbox` EVA y comparte el mismo `setScore`.

---

## Order

### HTML

#### Descripción
Molécula de pastillas de ordenamiento/acción rápida: permite cambiar sorting, filtros o vista. Cada ítem puede tener ícono o badge numérico.

#### Estructura HTML
```html
<div class="eva-3-order -eva-3-shadow-static">
  <ul class="order-container">
    <li class="order-item">
      <span class="order-link">
        <i class="order-item-icon -filter"></i>
        <span class="order-text">Filtros</span>
      </span>
    </li>
    <li class="order-item">
      <span class="order-link">
        <span class="order-item-badge">8</span>
        <span class="order-text">Alertas</span>
      </span>
    </li>
  </ul>
</div>
```

#### Características
- Cada item puede mostrar ícono (`order-item-icon`) o badge numérico (`order-item-badge`).
- Wrapper con sombra estática (`-eva-3-shadow-static`).
- Lista horizontal de acciones táctiles.

#### Iconos
- `filter`, `budget`, `order`, `list`, `notification`, `location`, `time` (según ítem configurado)

### React

#### Importación
```jsx
import Order from '@despegar/eva-ui/Order';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | '' | Clases extra |
| `children` | `Order.Item[]` | demo | Items a renderizar |

##### Subcomponente Item
Props: `children` (string/node, requerido), `feedback` (number, opcional badge), `icon` (string, default 'filter'), `onClick` (func requerido).

#### Uso Básico
```jsx
<Order>
  <Order.Item icon="filter" onClick={openFilters}>Filtros</Order.Item>
  <Order.Item icon="order" onClick={sortByPrice}>Ordenar</Order.Item>
</Order>
```

#### Con Badge
```jsx
<Order>
  <Order.Item feedback={8} onClick={openAlerts}>Alertas</Order.Item>
  <Order.Item icon="time" onClick={openRecent}>Recientes</Order.Item>
</Order>
```

#### Solo texto (sin icono)
```jsx
<Order>
  <Order.Item onClick={switchView}>Cambiar vista</Order.Item>
</Order>
```

#### Notas
- Cada `Order.Item` se renderiza como `<li>` clickable (role="presentation").
- Si `feedback` tiene valor truthy, se muestra badge y no el ícono.
- Iconos disponibles: `filter`, `budget`, `order`, `list`, `notification`, `location`, `time`.

---

## Overlay

### HTML

#### Descripción
Átomo de backdrop/opacidad para oscurecer o cubrir secciones de la UI. Útil como capa detrás de modals, loaders o estados de bloqueo.

#### Estructura HTML
```html
<div class="eva-3-overlay -show-overlay">
  <!-- Contenido opcional dentro del overlay -->
  <p>Soy un Overlay</p>
</div>

<!-- Variante blanca sobre fondos oscuros -->
<div class="eva-3-overlay -show-overlay -white"></div>
```

#### Características
- Base `eva-3-overlay`.
- Muestra/oculta con `-show-overlay`.
- Variante clara para fondos oscuros: `-white`.
- Acepta cualquier contenido como children.

#### Iconos
- No aplica.

### React

#### Importación
```jsx
import Overlay from '@despegar/eva-ui/Overlay';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `show` | bool | `false` | Controla visibilidad (`-show-overlay`). |
| `white` | bool | `false` | Variante clara para fondos oscuros (`-white`). |
| `className` | string | `''` | Clases extra. |
| `children` | node | placeholder | Contenido dentro del overlay. |

#### Uso Básico
```jsx
<Overlay show onClick={closeModal} />
```

#### Con Contenido Personalizado
```jsx
<Overlay show>
  <Loader size="lg" stop={false} />
</Overlay>
```

#### Variante Blanca
```jsx
<Overlay show white />
```

#### Notas
- Renderiza un `div` con clase base `eva-3-overlay`.
- Añade `-show-overlay` cuando `show=true`; oculto por defecto.
- Usa `-white` para overlays sobre fondos oscuros.

---

## Pagination

### HTML

#### Descripción
Molécula de navegación que permite recorrer páginas de resultados mostrando el estado actual y acciones Anterior/Siguiente.

#### Estructura HTML
```html
<div class="eva-3-pagination">
  <ul class="pagination-container">
    <li class="pagination-item-container page-prev">
      <a class="pagination-item" href="#">Anterior</a>
    </li>
    <li class="pagination-item-container">
      <a class="pagination-item -active" href="#">1</a>
    </li>
    <li class="pagination-item-container">
      <a class="pagination-item" href="#">2</a>
    </li>
    <li class="pagination-item-container page-next">
      <a class="pagination-item" href="#">Siguiente</a>
    </li>
  </ul>
</div>
```

#### Características
- Clase base `eva-3-pagination` y lista `pagination-container`.
- Ítems prev/next con clases `page-prev` / `page-next` e íconos de flecha.
- Ítem activo usa modificador `-active` sobre `.pagination-item`.
- Texto configurable para Anterior/Siguiente.

#### Iconos
- `arrow-left`, `arrow-right` (en ítems prev/next).

### React

#### Importación
```jsx
import Pagination from '@despegar/eva-ui/Pagination';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases extra. |
| `children` | `Pagination.Item[]` | demo | Ítems de página a renderizar. |
| `active` | number | `2` | Página activa (1-based). |
| `onPreviousClick` | func | `() => {}` | Handler botón anterior. |
| `onNextClick` | func | `() => {}` | Handler botón siguiente. |
| `previousText` | string | `'Anterior'` | Texto botón anterior. |
| `nextText` | string | `'Siguiente'` | Texto botón siguiente. |

##### `Pagination.Item`
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `icon` | `'' | 'left' | 'right'` | `''` | Define ítem de navegación previa/siguiente. |
| `children` | string \| number | — | Etiqueta del ítem (requerido). |
| `href` | string | — | URL opcional. |
| `onClick` | func | — | Handler click. |

#### Uso Básico
```jsx
<Pagination active={3} onPreviousClick={goPrev} onNextClick={goNext}>
  <Pagination.Item>1</Pagination.Item>
  <Pagination.Item>2</Pagination.Item>
  <Pagination.Item>3</Pagination.Item>
  <Pagination.Item>4</Pagination.Item>
</Pagination>
```

#### Con Texto Personalizado
```jsx
<Pagination
  active={1}
  previousText="Back"
  nextText="Next"
  onNextClick={goNext}
>
  <Pagination.Item>1</Pagination.Item>
  <Pagination.Item>2</Pagination.Item>
</Pagination>
```

#### Notas
- Si `active` es la primera página no se renderiza el botón Anterior; lo mismo para Siguiente en la última.
- Los ítems se clonan para marcar activo según posición en el array.
- Ítems prev/next incluyen íconos `arrow-left`/`arrow-right`.

---

## PriceDetail

### HTML

#### Descripción
Desglose de precios con cabecera y lista de ítems (una o dos columnas). Permite resaltar totales, descuentos, impuestos y beneficios Loyalty.

#### Estructura HTML
```html
<div class="eva-3-price-detail">
  <div class="-price-detail-item h4">Desglose de precio</div>
  <div class="-price-detail-item body-1">Viaje a Cancún</div>
  <div class="-price-detail-item -price-main-title">Precio por persona</div>
  <div class="-price-detail-item -price-main">
    <em class="-price-detail-currency">$</em>
    <span>20.000</span>
  </div>

  <div class="-price-detail-item -double-col">
    <div class="-price-detail-item-title">Tarifa base</div>
    <div class="-price-detail-item-description">$ 100.000</div>
  </div>

  <div class="-price-detail-item -double-col -border-top">
    <div class="-price-detail-item-title">Impuestos</div>
    <div class="-price-detail-item-description">$ 20.000</div>
  </div>

  <div class="-price-detail-item -border-top -eva-3-tc-green-3">
    Descuento aplicado -$ 5.000
  </div>
  <div class="-price-detail-item -border-top">
    <div class="eva-3-pricing-points">Sumás <span class="-eva-3-bold">300 puntos</span></div>
  </div>
</div>
```

#### Características
- Clase base `eva-3-price-detail`.
- Ítems libres (`-price-detail-item`) y formato doble columna (`-double-col`).
- Modificador `-border-top` para separar filas.
- Bloque principal de precio con moneda y monto (`-price-main`).
- Opción de padding interno: `-inner-padding`.

#### Iconos
- Opcionales en el contenido (ej. `checkmark`).# PriceDetail

#### Descripción
Molécula de desglose de precio: muestra título, descripción y lista de items con totales, subtotales o mensajes.

#### Estructura HTML
```html
<div class="eva-3-price-detail -inner-padding">
  <div class="-price-detail-item eva-3-h4">Desglose de precio</div>
  <div class="-price-detail-item">Viaje a Cancún</div>
  <div class="-price-detail-item -price-main-title">Precio por persona</div>
  <div class="-price-detail-item -price-main">
    <em>$</em>
    <span>20.000</span>
  </div>

  <div class="-price-detail-item -double-col">
    <div class="-price-detail-item-title">Precio por persona</div>
    <div class="-price-detail-item-description">$ 999.999</div>
  </div>

  <div class="-price-detail-item -double-col -border-top eva-3-tc-green-3">
    <div class="-price-detail-item-title">99% descuentos</div>
    <div class="-price-detail-item-description">- $ 999.999</div>
  </div>

  <div class="-price-detail-item -border-top eva-3-p eva-3-tc-gray-2">
    Texto libre o adicionales
  </div>
</div>
```

#### Características
- Clase base `eva-3-price-detail`; padding opcional `-inner-padding`.
- Ítems libres `-price-detail-item` y de dos columnas `-double-col`.
- Borde opcional por ítem con `-border-top`.
- Permite resaltar valores con utilidades de color/tipografía.

#### Iconos
- Puede incluir íconos según contenido (ej. `checkmark` en listas de inclusiones).

### React

#### Importación
```jsx
import PriceDetail from '@despegar/eva-ui/PriceDetail';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `title` | string | `'Desglose de precio'` | Encabezado principal. |
| `description` | string | `'Viaje a Cancún'` | Subtítulo opcional. |
| `mainTitle` | string | `'Precio por persona'` | Título del bloque principal. |
| `mainCurrency` | string | `'$'` | Moneda del precio principal. |
| `mainAmmount` | string | `'20.000'` | Monto principal. |
| `children` | `PriceDetail.Item[]` \| `PriceDetail.Double[]` | demo | Lista de ítems debajo del encabezado. |
| `innerPadding` | bool | `false` | Agrega padding interno (`-inner-padding`). |
| `className` | string | `''` | Clases extra. |

##### Subcomponentes
**`PriceDetail.Item`**
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `borderTop` | bool | `false` | Muestra borde superior. |
| `className` | string | `''` | Clases extra. |
| `children` | string \| node | `'Some content'` | Contenido libre. |

**`PriceDetail.Double`**
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `title` | string | `'Title'` | Texto columna izquierda. |
| `description` | string | `'Description'` | Texto columna derecha. |
| `borderTop` | bool | `false` | Borde superior. |
| `className` | string | `''` | Clases extra (útil para color). |

#### Uso Básico
```jsx
<PriceDetail
  title="Detalle de precio"
  description="Hotel en Cancún"
  mainTitle="Precio por noche"
  mainCurrency="$"
  mainAmmount="120.000"
>
  <PriceDetail.Double title="Tarifa base" description="$ 100.000" />
  <PriceDetail.Double title="Impuestos" description="$ 20.000" borderTop />
  <PriceDetail.Item className="-eva-3-tc-gray-2" borderTop>
    Tasas sujetas a cambios al check-in.
  </PriceDetail.Item>
</PriceDetail>
```

#### Con Puntos de Loyalty
```jsx
<PriceDetail mainAmmount="240.000">
  <PriceDetail.Double title="Tarifa" description="$ 220.000" />
  <PriceDetail.Item borderTop>
    <PricingPoints>Sumás <span className="-eva-3-bold">300 puntos</span></PricingPoints>
  </PriceDetail.Item>
</PriceDetail>
```

#### Notas
- Aplica clases utilitarias para resaltar ítems (ej. `-eva-3-tc-green-3` para descuentos).
- `innerPadding` agrega espacio alrededor del bloque.
- `children` acepta mezcla de `Item` y `Double` para flexibilidad.

---

## PriceboxCluster

### HTML

#### Descripción
Pricebox para clusters/listados: muestra precio, descripción, botón de acción y variantes Loyalty (acumulación/canje) con opción responsive.

#### Estructura HTML
```html
<div class="eva-3-pricebox-cluster -responsive -loyalty">
  <div class="pricebox-top-container">
    <div class="pricebox-value-container">
      <div class="pricebox-small-text">Precio por adulto desde</div>
      <div class="pricebox-value">
        <div class="pricebox-strikethrough-text">$ 250.000</div>
        <span class="pricebox-info-icon"><i class="eva-3-icon-info"></i></span>
        <span class="pricebox-currency">$</span>
        <span class="pricebox-big-text">222.539</span>
        <span class="pricebox-cents">00</span>
      </div>
      <div class="pricebox-small-text -description">Total por 10 días $20.000</div>
      <div class="pricebox-small-text -loyalty-description -eva-3-tc-bubblegum-1">
        Usando 4.058 puntos ($4.000)
      </div>
    </div>
    <div class="pricebox-action">
      <button class="eva-3-btn -md -primary -fullwidth">Comprar</button>
    </div>
  </div>
  <div class="pricebox-loyalty-container eva-3-pricing-points">
    <img class="pricing-points-logo" ... />
    <span>Sumás <span class="-eva-3-bold">300 puntos</span></span>
  </div>
  <div class="pricebox-bottom-container">cuotas</div>
</div>
```

#### Características
- Base `eva-3-pricebox-cluster`.
- Modificadores: `-responsive` (layout adaptable) y `-loyalty` (mostrar acumulación/canje).
- Soporta precio tachado (`pricebox-strikethrough-text`), ícono info, currency/centavos separados.
- Acción principal en `pricebox-action` con botón full width.
- Zona inferior `pricebox-bottom-container` para cuotas/extra info.

#### Iconos
- `info` (detalle del precio) y los que se agreguen dentro del contenido.

### React

#### Importación
```jsx
import PriceboxCluster from '@despegar/eva-ui/PriceboxCluster';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases extra. |
| `responsive` | bool | `false` | Layout adaptable (`-responsive`). |
| `loyaltyAccumulation` | bool | `false` | Muestra bloque de acumulación de puntos. |
| `loyaltyRedemption` | bool | `false` | Muestra bloque de canje (puntos usados). |
| `smallText` | string | `'Precio por adulto desde'` | Texto pequeño superior. |
| `bigText` | number \| string | `222.539` | Parte entera del precio. |
| `cents` | number \| string | `'00'` | Centavos. |
| `description` | string | `'Total por 10 días $20.000'` | Texto bajo el precio. |
| `currency` | string | `'$'` | Símbolo de moneda. |
| `strikethroughText` | string | `''` | Precio tachado anterior. |
| `loyaltyNewPoints` | number | `300` | Puntos a acumular. |
| `usingPoints` | number | `4058` | Puntos a canjear (redemption). |
| `usingPrice` | number | `4000` | Equivalente monetario del canje. |
| `onClick` | func | `() => {}` | Handler del botón “Comprar”. |

#### Uso Básico
```jsx
<PriceboxCluster onClick={goCheckout} />
```

#### Con Acumulación de Puntos
```jsx
<PriceboxCluster loyaltyAccumulation loyaltyNewPoints={450} description="Total por noche" />
```

#### Con Canje (Redemption)
```jsx
<PriceboxCluster
  loyaltyRedemption
  usingPoints={8000}
  usingPrice={7600}
  strikethroughText="$ 250.000"
  onClick={goCheckout}
/> 
```

#### Notas
- `-loyalty` se activa si `loyaltyAccumulation` o `loyaltyRedemption` es true.
- Precio principal se arma con `currency`, `bigText` y `cents`; se puede tachar con `strikethroughText`.
- Envuelve el contenido en `Container` dentro de la implementación.

---

## PriceboxSticky

### HTML

#### Descripción
Molécula fija (sticky) que mantiene visible el precio y beneficios mientras el usuario navega. Soporta descuentos, info extra y variantes Loyalty.

#### Estructura HTML
```html
<div class="eva-3-pricebox-sticky eva-3-shadow -with-info -with-label -loyalty -green">
  <div class="pricebox-content-container">
    <div class="pricebox-sticky-more-info">
      <h4 class="pricebox-sticky-message">San Pedro, una escapada con energía rural</h4>
      <div class="pricebox-sticky-discount-container">
        <span class="eva-3-label -md -green"></span>
      </div>
      <div class="pricebox-sticky-loyalty-container eva-3-pricing-points">
        Podrías sumar <span class="-eva-3-bold">300 puntos</span>
      </div>
      <div class="pricebox-sticky-info-container">
        <p class="pricebox-sticky-description">Precio final por noche</p>
        <div class="pricebox-sticky-price">
          <span class="pricebox-sticky-icon-container"><i class="eva-3-icon-info-circle"></i></span>
          <p class="pricebox-sticky-currency">$</p>
          100.000<sup class="pricebox-sticky-cents">00</sup>
        </div>
        <p class="pricebox-sticky-description">Total 2 personas $24.894</p>
      </div>
    </div>
    <button class="eva-3-btn -primary -lg pricebox-sticky-button">Comprar</button>
  </div>
  <div class="pricebox-sticky-footer-loyalty-container eva-3-pricing-points -eva-3-hide-medium-up">
    Podrías sumar <span class="-eva-3-bold">300 puntos</span>
  </div>
</div>
```

#### Características
- Base `eva-3-pricebox-sticky` con sombra `eva-3-shadow`.
- Variantes: `-with-info`, `-with-label`, `-loyalty`, color `-green`/`-purple`/`-desktop-white`.
- Muestra mensaje, descuento (`Label`), info icon, precio largo (`-long`), y beneficios Loyalty (acumulación o canje).
- Puede incluir `Driver` promocional en layout Disney.
- Botón de acción principal pegado al bloque.

#### Iconos
- `info-circle` (precio), `info`, `gift`, `pig-offer` según promoción.

### React

#### Importación
```jsx
import PriceboxSticky from '@despegar/eva-ui/PriceboxSticky';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases extra. |
| `message` | string | `'San Pedro, una escapada con energía rural'` | Mensaje principal. |
| `typeDiscount` | `'green' \| 'purple' \| 'desktop-white'` | `'green'` | Variante de color de descuento/label. |
| `loyaltyVersion` | `'' \| 'accumulation' \| 'redemption'` | `'accumulation'` | Controla bloque Loyalty. |
| `discount` | bool | `false` | Muestra label de descuento. |
| `infoIcon` | bool | `false` | Muestra ícono info junto al precio. |
| `largePrice` | bool | `false` | Adapta layout para precios largos. |
| `disneyDriver` | bool | `false` | Muestra `Driver` promocional (Disney). |
| `driverText` | string | `'6 días al precio de 4'` | Texto del driver. |
| `onClick` | func | `() => {}` | Handler del botón “Comprar”. |

#### Uso Básico
```jsx
<PriceboxSticky onClick={goCheckout} />
```

#### Con Descuento e Info
```jsx
<PriceboxSticky
  discount
  infoIcon
  typeDiscount="purple"
  message="Aprovechá 20% OFF"
  onClick={goCheckout}
/> 
```

#### Con Loyalty Redención
```jsx
<PriceboxSticky
  loyaltyVersion="redemption"
  message="Usá tus puntos para ahorrar"
  largePrice
/>
```

#### Notas
- `typeDiscount="desktop-white"` setea `Label` en estilo púrpura sobre fondos claros.
- `loyaltyVersion=''` oculta bloques Loyalty.
- `disneyDriver` posiciona un `Driver` en la esquina superior.

---

## PricingPoints

### HTML

#### Descripción
Átomo para mostrar puntos a acumular o canjear junto al logo de Loyalty.

#### Estructura HTML
```html
<div class="eva-3-pricing-points">
  <img class="pricing-points-logo" src="https://www.staticontent.com/eva-core/assets/logos/0.0.1/loyalty-logo.svg" alt="Logo del programa de Loyalty" />
  <span>Sumás <span class="-eva-3-bold">300 puntos</span></span>
</div>
```

#### Características
- Clase base `eva-3-pricing-points`.
- Incluye logo de loyalty a la izquierda y texto libre a la derecha.
- Pensado para acompañar priceboxes (acumulación/canje).

#### Iconos
- No aplica (usa imagen de logo).

### React

#### Importación
```jsx
import PricingPoints from '@despegar/eva-ui/PricingPoints';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | string \| node | `'Podrías sumar xxx puntos'` | Texto junto al logo (requerido). |
| `className` | any | `''` | Clases extra. |

#### Uso Básico
```jsx
<PricingPoints>
  Sumás <span className="-eva-3-bold">300 puntos</span>
</PricingPoints>
```

#### Como Beneficio en Pricebox
```jsx
<PriceboxCluster loyaltyAccumulation>
  {/* ... */}
  <PricingPoints className="pricebox-loyalty-container">
    Podrías sumar <span className="-eva-3-bold">450 puntos</span>
  </PricingPoints>
</PriceboxCluster>
```

#### Notas
- Renderiza el logo de Loyalty a la izquierda y el `children` a la derecha.
- Se usa en acumulación/canje; texto puede ser JSX.

---

## ProgressBar

### HTML

#### Descripción
Átomo de barra de progreso configurable por porcentaje, con soporte de colores personalizados.

#### Estructura HTML
```html
<div class="eva-3-progress-bar">
  <div
    class="progress-bar-content -eva-3-bc-green-3"
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow="65"
    style="width: 65%;"
  ></div>
</div>
```

#### Características
- Clase base `eva-3-progress-bar` y relleno `progress-bar-content`.
- Control por props: `minValue`, `maxValue`, `progressValue`; ancho calculado en `%`.
- Permite clase de color (`colorClass`) para variantes.
- Accesible con atributos `role="progressbar"` y `aria-*`.

#### Iconos
- No aplica.

### React

#### Importación
```jsx
import ProgressBar from '@despegar/eva-ui/ProgressBar';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `progressValue` | number | `50` | Valor actual (0 a 100 por default). |
| `maxValue` | number | `100` | Máximo. |
| `minValue` | number | `0` | Mínimo. |
| `colorClass` | string | `''` | Clase de color para el relleno. |
| `className` | string | `''` | Clases extra. |

#### Uso Básico
```jsx
<ProgressBar progressValue={65} colorClass="-eva-3-bc-green-3" />
```

#### Con Rango Personalizado
```jsx
<ProgressBar
  minValue={0}
  maxValue={1000}
  progressValue={420}
  colorClass="-eva-3-bc-orange-3"
/>
```

#### Notas
- Calcula `width` en porcentaje según min/max/value.
- Incluye `role="progressbar"` y atributos `aria-valuemin/max/now` para accesibilidad.
- `colorClass` permite usar utilidades de color del design system.

---

## RadioButton

### HTML

#### Descripción
Átomo de opción única en formularios. Permite elegir un valor dentro de un grupo.

#### Estructura HTML
```html
<span class="eva-3-radio -md">
  <label class="radio-label-container" for="eva-radio-1">
    <input class="radio-tag" id="eva-radio-1" type="radio" name="example" />
    <i class="radio-circle"></i>
  </label>
</span>

<!-- Variante lighten -->
<span class="eva-3-radio -md -lighten">
  <label class="radio-label-container" for="eva-radio-2">
    <input class="radio-tag" id="eva-radio-2" type="radio" name="example" />
    <i class="radio-circle"></i>
  </label>
</span>
```

#### Características
- Clase base `eva-3-radio` con modificadores: `-md` (tamaño) y `-lighten` (uso en fondos oscuros).
- Input tipo `radio` con `name` compartido para agrupar opciones.
- Estado `disabled` heredado desde el input.

#### Iconos
- No aplica.

### React

#### Importación
```jsx
import RadioButton from '@despegar/eva-ui/RadioButton';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'' \| 'md'` | `'md'` | Tamaño. |
| `disabled` | bool | `false` | Deshabilita el input. |
| `lighten` | bool | `false` | Variante para fondos oscuros. |
| `name` | string | `'eva-radio'` | Nombre de grupo (requerido). |
| `id` | string | `'eva-radio'` | ID del input (requerido). |
| `className` | string | `''` | Clases extra. |
| `...rest` | — | — | Props extra para el `<input>` (ej. `checked`, `onChange`). |

#### Uso Básico
```jsx
<RadioButton name="contact" id="contact-email" value="email" />
<RadioButton name="contact" id="contact-phone" value="phone" />
```

#### Con Variante Lighten y Controlado
```jsx
<RadioButton
  name="theme"
  id="theme-dark"
  value="dark"
  lighten
  checked={value === 'dark'}
  onChange={(e) => setValue(e.target.value)}
/>
```

#### Notas
- Usa span contenedor y `input type="radio"`; el estado visual depende de `checked`.
- `lighten` ajusta estilos para fondos oscuros.

---

## RangeSlider

### HTML

#### Descripción
Átomo para seleccionar rangos (dos handlers) o un solo valor (una bola) sobre un track continuo.

#### Estructura HTML
```html
<div
  class="eva-3-range-slider"
  style="--eva-slider-range-left-handler-position: 20%; --eva-slider-range-right-handler-position: 80%;"
  role="slider"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="20"
>
  <div class="slider-bar">
    <div class="slider-range"></div>
    <div class="slider-handler -left" draggable="true"></div>
    <div class="slider-handler -right" draggable="false"></div>
  </div>
</div>
```

#### Características
- Clase base `eva-3-range-slider`.
- Usa variables CSS para posicionar handlers izquierdo/derecho (en %).
- Soporta modo simple (`single=true`) para ocultar handler izquierdo.
- Handlers disparan callbacks `onDragEnd` provistos (`setLeftBallPosition`, `setRightBallPosition`).

#### Iconos
- No aplica.

### React

#### Importación
```jsx
import RangeSlider from '@despegar/eva-ui/RangeSlider';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `single` | bool | `false` | Modo de un solo handler (oculta el izquierdo). |
| `minValue` | number | `0` | Valor mínimo (accesibilidad). |
| `maxValue` | number | `100` | Valor máximo (accesibilidad). |
| `leftBallPosition` | number | `minValue` | Posición izquierda en %. |
| `rightBallPosition` | number | `maxValue` | Posición derecha en %. |
| `setLeftBallPosition` | func | `() => {}` | Callback `onDragEnd` handler izquierdo. |
| `setRightBallPosition` | func | `() => {}` | Callback `onDragEnd` handler derecho. |
| `className` | string | `''` | Clases extra. |

#### Uso Básico (rango)
```jsx
<RangeSlider
  minValue={0}
  maxValue={100}
  leftBallPosition={20}
  rightBallPosition={80}
  setLeftBallPosition={handleLeft}
  setRightBallPosition={handleRight}
/>
```

#### Modo Single
```jsx
<RangeSlider
  single
  minValue={0}
  maxValue={10}
  rightBallPosition={6}
  setRightBallPosition={handleChange}
/>
```

#### Notas
- Posiciones se expresan en porcentaje (0–100) y se aplican vía CSS vars.
- Los handlers usan `onDragEnd`; si se requiere drag continuo, manejar eventos adicionales externamente.
- `role="slider"` + `aria-valuenow/min/max` mejoran accesibilidad.

---

## Rating

### HTML

#### Descripción
Átomo para mostrar puntajes numéricos con estilo de badge coloreado según la calidad.

#### Estructura HTML
```html
<div class="eva-3-rating -good -lg">
  <span class="rating-text">8.5</span>
</div>

<!-- Variantes -->
<div class="eva-3-rating -regular -md">
  <span class="rating-text">6.0</span>
</div>
```

#### Características
- Clase base `eva-3-rating` con modificadores de estado (`-good`, `-regular`) y tamaño (`-sm`, `-md`, `-lg`).
- Determina score automáticamente si no se pasa `score` usando el valor numérico (<=7 regular, >7 good).
- Contenido libre (texto/número) dentro de `rating-text`.

#### Iconos
- No aplica.

### React

#### Importación
```jsx
import Rating from '@despegar/eva-ui/Rating';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | number \| string | `'8'` | Valor mostrado. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'lg'` | Tamaño. |
| `score` | `'good' \| 'regular'` | auto | Color según calidad; si no se pasa, se calcula por número. |
| `className` | string | `''` | Clases extra. |

#### Uso Básico
```jsx
<Rating size="lg">8.7</Rating>
```

#### Forzando Estado
```jsx
<Rating size="md" score="regular">6.0</Rating>
```

#### Notas
- Si no se define `score`, se infiere: `<=7` regular, `>7` good.
- Usa clases `-good`/`-regular` más el tamaño para estilo.

---

## ReSearch

### HTML

#### Descripción
Molécula de “rebúsqueda” que resume datos ingresados y permite reabrir/editar la búsqueda. Soporta columnas múltiples con switch de Loyalty.

#### Estructura HTML
```html
<div class="eva-3-re-search -eva-3-shadow-static-hover -show">
  <ul class="re-search-container">
    <li class="re-search-item">
      <i class="eva-3-icon-location re-search-item-icon"></i>
      <span class="origin">Buenos Aires</span>
      <span>|</span>
      <span class="destination">Bariloche</span>
    </li>
    <li class="re-search-item">
      <i class="eva-3-icon-calendar re-search-item-icon"></i>
      <span class="item-date-container">Sab, 18 Ago 2019</span>
    </li>
    <li class="re-search-item re-search-action">
      <button class="eva-3-btn-ghost -md">
        <i class="eva-3-icon-search"></i>Buscar
      </button>
    </li>
  </ul>
  <div class="re-search-content -eva-3-shadow-bottom">
    <div class="eva-3-transition"><span>searchbox!</span></div>
  </div>
</div>

<!-- Variante multiple-columns con switch loyalty -->
<div class="eva-3-re-search -multiple-columns -show">
  <div class="re-search-container">
    <div class="re-search-main-col">...items...</div>
    <div class="re-search-aside">
      <div class="re-search-loyalty">
        <!-- RedemptionSwitch variant collapsedReSearch -->
      </div>
    </div>
  </div>
</div>
```

#### Características
- Clase base `eva-3-re-search`; sombras `-shadow-static-hover` y `-shadow-bottom` en content.
- Modificadores: `-show-content`, `-with-inputs`, `-multiple-columns`, `-purple`, `-sticky`, `-sticky-animated`, `-show`, `-hide`.
- Items con clase `re-search-item`; pueden ser acción (`re-search-action`) o contener tooltips.
- Contenido desplegable `re-search-content` se muestra al click.

#### Iconos
- Según contenido: `location`, `calendar`, `user`, `search`, etc.

### React

#### Importación
```jsx
import ReSearch from '@despegar/eva-ui/ReSearch';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases extra. |
| `withInputs` | bool | `false` | Estilo de campos tipo input. |
| `sticky` | `'' \| 'sticky' \| 'sticky-animated'` | `''` | Posicionamiento sticky y animado. |
| `show` | bool | `false` | Controla visibilidad (solo con `sticky-animated`). |
| `multipleColumns` | bool | `false` | Layout dos columnas con switch Loyalty. |
| `purple` | bool | `false` | Variante púrpura. |
| `switchActive` | bool | `false` | Estado inicial de `RedemptionSwitch`. |
| `redemptionOnClick` | func | `() => {}` | Callback para el switch. |
| `children` | `ReSearch.Item[]` | demo | Ítems de resumen. |

##### `ReSearch.Item`
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `showTooltip` | bool | `false` | Muestra tooltip. |
| `tooltipText` | string | `'Tooltip de ejemplo...'` | Texto del tooltip. |
| `action` | bool | `false` | Ítem de acción (no envuelve en tooltip). |
| `tooltip` | bool | `false` | Habilita tooltip. |
| `children` | node | demo | Contenido. |

#### Uso Básico
```jsx
<ReSearch>
  <ReSearch.Item>
    <Icon icon="location" className="re-search-item-icon" />
    Buenos Aires | Bariloche
  </ReSearch.Item>
  <ReSearch.Item>
    <Icon icon="calendar" className="re-search-item-icon" />
    Sab, 18 Ago 2019
  </ReSearch.Item>
  <ReSearch.Item action>
    <ButtonGhost size="md" icon="search">Buscar</ButtonGhost>
  </ReSearch.Item>
</ReSearch>
```

#### Variante Multiple Columns + Switch
```jsx
<ReSearch multipleColumns switchActive redemptionOnClick={onToggleLoyalty}>
  {/* items */}
</ReSearch>
```

#### Notas
- El contenedor agrega/quita `-show-content` al hacer click (control interno); puede combinarse con `show` en sticky animado.
- `ReSearch.Item` puede incluir `Tooltip` interno si `tooltip=true`.
- Layout sticky usa clases `-sticky`/`-sticky-animated` y `-show/-hide` según prop `show`.

---

## RedemptionSwitch

### HTML

#### Descripción
Molécula para activar/desactivar uso de puntos Loyalty o incentivar registro. Variantes horizontales, pill y cards colapsables para ReSearch.

#### Estructura HTML
```html
<div class="eva-3-redemption-switch -loyalty">
  <img class="redemption-logo" src=".../loyalty-logo.svg" alt="redemption logo" />
  <div class="redemption-content">
    <div class="redemption-title -eva-3-bold">Empezá a sumar puntos</div>
    <div class="redemption-subtitle">Registrate</div>
  </div>
  <div class="redemption-switch">
    <label class="switch-label" for="example-switch">
      <input class="switch-input" type="checkbox" id="example-switch" />
      <span class="switch-container"><span class="switch-circle"></span></span>
    </label>
  </div>
</div>

<!-- Variante horizontal/pill usa icono loyalty en vez de logo -->
```

#### Características
- Clase base `eva-3-redemption-switch`; modificadores: `-horizontal`, `-collapsed`, `-highlighted`, `-card`, `-desktop`, `-pill`, `-loyalty`.
- Distintas configuraciones según `variant` (switch visible u oculto, layout card o pill).
- Logo loyalty o ícono según variante.

#### Iconos
- `loyalty-filled`, `chevron-right` (card), según variante.

### React

#### Importación
```jsx
import RedemptionSwitch from '@despegar/eva-ui/RedemptionSwitch';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases extra. |
| `desktop` | bool | `false` | Variante desktop. |
| `onClick` | func | `() => {}` | Handler cuando no hay switch visible (card/arrow). |
| `switchId` | string | `'example-switch-redemption-switch'` | ID para el input del switch. |
| `title` | string | `'Empezá a sumar puntos'` | Título. |
| `subtitle` | string | `'Registrate'` | Subtítulo. |
| `variant` | enum | `''` | Cambia layout/comportamiento. |
| `...rest` | — | — | Props cascada al `Switch` cuando corresponde. |

##### Variantes (`variant`)
- `''` (default): Logo + switch md.
- `horizontal`: Layout horizontal con icono loyalty.
- `pill`: Chip compacto con icono loyalty.
- `reSearch`: Switch destacado.
- `collapsedReSearch`: Switch colapsado (ReSearch).
- `unregisteredUser`: Card sin switch, clickable (setea `card`).
- `reSearchUnregisteredUser`: Card destacada con arrow.
- `reSearchCollapsedUnregisteredUser`: Card colapsada.

#### Uso Básico
```jsx
<RedemptionSwitch switchId="loyalty-switch" onClick={onToggle} />
```

#### Variante Pill
```jsx
<RedemptionSwitch variant="pill" subtitle="Ver beneficios" />
```

#### Card para usuario no registrado
```jsx
<RedemptionSwitch
  variant="unregisteredUser"
  title="Unite y sumá"
  subtitle="Crear cuenta"
  onClick={openSignup}
/> 
```

#### Notas
- Cuando la variante incluye switch, lo renderiza y pasa `...rest` al `Switch` (ej. `checked`, `onChange`).
- Card variants no renderizan switch; usan `onClick` para navegar o abrir modal.

---

## ReviewsCards

### HTML

#### Descripción
Molécula de card de review con avatar, título, subtítulo y texto. Puede plegar/expandir con ViewMore.

#### Estructura HTML
```html
<div class="eva-3-reviews-cards">
  <div class="eva-3-card -shadow-line -padding-lg">
    <div class="reviews-cards-profile">
      <div class="eva-3-avatar -image">
        <img src="https://bit.ly/33f5I7M" alt="" />
      </div>
      <div class="reviews-cards-text-container">
        <h5 class="reviews-cards-name">Gabriela Ferreira</h5>
        <span class="reviews-cards-date">Viajó en pareja - Jun 2018</span>
      </div>
    </div>
    <div class="reviews-cards-review">
      <p class="reviews-cards-text">Cama muy cómoda... (texto)</p>
    </div>
  </div>
</div>

<!-- Con ViewMore -->
<div class="reviews-cards-review -expanded">...</div>
<button class="reviews-more-button">Ver más</button>
```

#### Características
- Usa `Card` con sombra `line` y padding `lg`.
- Avatar soporta tipos `image`, `icon`, `letter`.
- Texto plegable opcional mediante `ViewMore` (prop `useViewMore`).

#### Iconos
- Según avatar tipo `icon` (por defecto `user`).

### React

#### Importación
```jsx
import ReviewsCards from '@despegar/eva-ui/ReviewsCards';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases extra. |
| `avatarType` | `'image' \| 'icon' \| 'letter'` | `'image'` | Tipo de avatar. |
| `avatarImg` | string | `'https://bit.ly/33f5I7M'` | Imagen para avatar tipo image. |
| `avatarLetter` | string | `'L'` | Letra para avatar tipo letter. |
| `avatarIcon` | string | `'user'` | Ícono para avatar tipo icon. |
| `title` | string | `'Gabriela Ferreira'` | Título del review. |
| `subtitle` | string | `'Viajó en pareja - Jun 2018'` | Subtítulo. |
| `useViewMore` | bool | `false` | Activa ViewMore para texto largo. |
| `children` | string | lorem | Texto del review. |

#### Uso Básico
```jsx
<ReviewsCards
  title="Luis"
  subtitle="Viajó solo - Ene 2024"
  avatarType="letter"
  avatarLetter="L"
>
  Excelente ubicación y atención.
</ReviewsCards>
```

#### Con ViewMore
```jsx
<ReviewsCards useViewMore>
  Texto largo del comentario...
</ReviewsCards>
```

#### Notas
- Cuando `useViewMore` es true, controla estado interno `expanded` para mostrar/ocultar el texto.
- `children` es requerido y debe ser string.

---

## ReviewsSummary

### HTML

#### Descripción
Molécula que resume puntajes de usuarios: muestra score general, avatares y barras por aspecto, con opción de ver más.

#### Estructura HTML
```html
<div class="eva-3-reviews-summary">
  <div class="reviews-summary-header">
    <div class="summary-rating-container">
      <div class="eva-3-rating -good -lg"><span class="rating-text">7.5</span></div>
      <div class="summary-text-container">
        <div class="h4">Muy bueno</div>
        <div class="body-1 -eva-3-tc-green-3">Excelente ubicación</div>
        <a class="link">Ver 95 comentarios</a>
      </div>
    </div>
    <div class="summary-avatar-container">...avatars...</div>
    <div class="summary-comment-content">Puntuación basada en 95 comentarios</div>
  </div>

  <div class="reviews-summary-rating-bar">
    <div class="eva-3-progress-bar">
      <div class="progress-bar-content -eva-3-bc-green-3" style="width:81%"></div>
    </div>
    <div class="summary-rating-bar-container">
      <span class="button">Servicios</span>
      <span class="button -eva-3-tc-green-3">8.1</span>
    </div>
  </div>
  <!-- más barras -->
</div>
```

#### Características
- Usa `Rating` para score general y `ProgressBar` para aspectos.
- Avatares opcionales en header (tipos image/letter).
- Botón “Ver más” en mobile via `ViewMore` (props `double`, `showMore`).
- Colores de barra/texto según score (`good` verde, `regular` naranja, `bad` rojo).

#### Iconos
- No aplica (usa componentes internos).

### React

#### Importación
```jsx
import ReviewsSummary from '@despegar/eva-ui/ReviewsSummary';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases extra. |
| `ratingNumber` | number \| string | `7.5` | Score general. |
| `ratingScore` | `'good' \| 'regular' \| 'bad'` | `'good'` | Estado de color. |
| `ratingTitle` | string | `'Muy bueno'` | Título del score. |
| `ratingSubtitle` | string | `'Excelente ubicación'` | Subtítulo. |
| `reviewBarsArray` | array | demo | Items con aspecto y score. |
| `commentsNumber` | number | `95` | Cantidad de comentarios. |
| `linkHref` | string | `'#'` | Link “Ver comentarios”. |
| `avatarsArray` | array | demo | Avatares a mostrar. |
| `showMore` | bool | `false` | Abre ViewMore por defecto en mobile. |
| `onClick` | func | — | Handler del botón ver más (mobile). |

##### `reviewBarsArray` item
`{ item: string, scoreNumber: number, scoreDesc: 'good' | 'regular' | 'bad' }`

##### `avatarsArray` item
`{ type: 'image' | 'letter' | 'icon', content: string }`

#### Uso Básico
```jsx
<ReviewsSummary
  ratingNumber={8.3}
  ratingScore="good"
  ratingTitle="Excelente"
  ratingSubtitle="Ubicación y limpieza"
  commentsNumber={120}
  linkHref="/reviews"
  reviewBarsArray={[
    { item: 'Servicios', scoreNumber: 8.7, scoreDesc: 'good' },
    { item: 'Atención', scoreNumber: 7.2, scoreDesc: 'regular' },
  ]}
/> 
```

#### Notas
- Usa `ViewMore` con `double` para controlar expansión en mobile; `showMore` forza abierto.
- Colores de barras/textos se determinan por `scoreDesc` usando utilidades de color.

---

## SegmentedControl

### HTML

#### Descripción
Átomo de botones segmentados (2 a 4 opciones) para alternar vistas o filtros rápidos.

#### Estructura HTML
```html
<ul class="eva-3-segmented-control -segments-3">
  <li class="segmented-item">
    <button class="segmented-button -active" type="button" id="seg-1">Opción 1</button>
  </li>
  <li class="segmented-item">
    <button class="segmented-button" type="button" id="seg-2">Opción 2</button>
  </li>
  <li class="segmented-item">
    <button class="segmented-button" type="button" id="seg-3">
      <i class="segmented-button-icon eva-3-icon-heart"></i>
      Con ícono
    </button>
  </li>
</ul>

<!-- Variante darken -->
<ul class="eva-3-segmented-control -segments-2 -darken">...</ul>
```

#### Características
- Clase base `eva-3-segmented-control` con modificador `-segments-{n}` según cantidad (2 a 4).
- Botones usan clase `segmented-button`; activo agrega `-active`.
- Íconos opcionales dentro del botón con clase `segmented-button-icon`.
- Variante `-darken` para fondo neutro.

#### Iconos
- Cualquiera según necesidad (ej. `heart`, `map`, `list`).

### React

#### Importación
```jsx
import SegmentedControl from '@despegar/eva-ui/SegmentedControl';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | `SegmentedControl.Item[]` | demo | Items (mín 2, máx 4). |
| `className` | string | `''` | Clases extra. |
| `darken` | bool | `false` | Fondo neutral (`-darken`). |

##### `SegmentedControl.Item`
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `active` | bool | `false` | Marca item activo. |
| `icon` | string | `''` | Nombre de ícono (opcional). |
| `id` | string | `''` | ID del botón. |
| `onClick` | func | — | Handler click. |
| `children` | node | `''` | Texto/contenido. |

#### Uso Básico
```jsx
<SegmentedControl>
  <SegmentedControl.Item active id="seg-list" onClick={() => setView('list')}>Lista</SegmentedControl.Item>
  <SegmentedControl.Item id="seg-map" onClick={() => setView('map')}>Mapa</SegmentedControl.Item>
</SegmentedControl>
```

#### Con Íconos y Darken
```jsx
<SegmentedControl darken>
  <SegmentedControl.Item active icon="list" onClick={() => setView('list')}>Lista</SegmentedControl.Item>
  <SegmentedControl.Item icon="map" onClick={() => setView('map')}>Mapa</SegmentedControl.Item>
  <SegmentedControl.Item icon="heart" onClick={() => setView('fav')}>Favoritos</SegmentedControl.Item>
</SegmentedControl>
```

#### Notas
- Muestra warnings en consola si hay menos de 2 o más de 4 items.
- Calcula clase `-segments-{n}` según cantidad de hijos.

---

## Select

### HTML

#### Descripción
Átomo de menú desplegable nativo con estilos EVA. Incluye label opcional y variantes sin borde o inválido.

#### Estructura HTML
```html
<label class="eva-3-label-form -eva-3-mb-sm" for="eva-select">País</label>
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="eva-select">
      <option class="select-option" value="false" disabled selected>Seleccione una opción</option>
      <option class="select-option" value="1">Option 1</option>
      <option class="select-option" value="2">Option 2</option>
    </select>
  </div>
</div>

<!-- Variantes -->
<div class="eva-3-select -md -no-border"></div>
<div class="eva-3-select -lg -invalid"></div>
<div class="eva-3-select -lg"><span class="select-gradient"></span></div>
```

#### Características
- Tamaños: `-lg`, `-md`.
- Modificadores: `-no-border`, `-invalid`; gradiente opcional con `select-gradient` para textos largos.
- Label opcional con clase `eva-3-label-form` si `labelForm` es true.
- Opción por defecto (`Seleccione una opción`) controlada por prop.

#### Iconos
- No aplica (usa caret nativo del select).### Select

###### Description

Control que muestra un menú de opciones. Dropdown select component for choosing from a list of options. Supports labels, validation states, and custom styling.

###### Estructura - Select Default

Ejemplo de select por defecto.

```html
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-structure">
      <option class="select-option" value="1">Opción 1</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
  </div>
</div>
```

###### Select Deshabilitado

Para poder utilizar esta variante solo hace falta agregar el atributo html `disabled` al select.

```html
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-disabled" disabled>
      <option class="select-option" value="1">Opción 1</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
  </div>
</div>
```

###### Select Inválido

En los casos en los que se necesite validar, al igual que otros componentes con la clase `-invalid` podrá indicarse el recuadro de validación.

```html
<div class="eva-3-select -lg -invalid">
  <div class="select-container">
    <select class="select-tag" id="select-invalid">
      <option class="select-option" value="1">Opción 1</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
  </div>
</div>
```

###### Select con Gradiente

Si es necesario, existe la variante de gradient para las opciones largas.

```html
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-gradient">
      <option class="select-option" value="1">Opción larga para ver el gradient</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
    <span class="select-gradient"></span>
  </div>
</div>
```

###### Select con Label

Existen dos formas de utilizar el select con label. Recordar que el componente label-form no es una dependencia del Select, por lo tanto debe ser agregado al eva.manifest.

**1. Label con atributo `for` asociado al `id` del select:**

```html
<label for="select-with-label" class="eva-3-label-form -eva-3-mb-sm">Label</label>
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-with-label">
      <option class="select-option" value="1">Opción 1</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
  </div>
</div>
```

**2. Label que engloba al select:**

```html
<label class="eva-3-label-form -eva-3-mb-sm">
  Label
  <div class="eva-3-select -lg -eva-3-mt-sm">
    <div class="select-container">
      <select class="select-tag" id="select-wrapped">
        <option class="select-option" value="1">Opción 1</option>
        <option class="select-option" value="2">Opción 2</option>
        <option class="select-option" value="3">Opción 3</option>
      </select>
    </div>
  </div>
</label>
```

**Nota**: El componente `label-form` no es una dependencia del Select, por lo tanto debe ser agregado al eva.manifest si se desea usar.

###### Select sin Borde

Variante sin borde usando la clase `-no-border`.

```html
<div class="eva-3-select -lg -no-border">
  <div class="select-container">
    <select class="select-tag" id="select-no-border">
      <option class="select-option" value="1">Opción 1</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
  </div>
</div>
```

###### Select con Opción por Defecto

Por defecto, el select incluye una opción inicial deshabilitada "Seleccione una opción". Esta opción tiene `value="false"` y está deshabilitada.

```html
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-default">
      <option class="select-option" value="false" disabled>Seleccione una opción</option>
      <option class="select-option" value="1">Opción 1</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
  </div>
</div>
```

#### Estructura HTML

##### Estructura Base

```html
<div class="eva-3-select [tamaño] [variantes] [estados]">
  <div class="select-container">
    <select class="select-tag" id="[id-único]" [atributos-adicionales]>
      <!-- Opción por defecto opcional -->
      <option class="select-option" value="false" disabled>Seleccione una opción</option>
      <!-- Opciones -->
      <option class="select-option" value="[valor]">[texto]</option>
    </select>
    <!-- Gradiente opcional -->
    <span class="select-gradient"></span>
  </div>
</div>
```

#### Tamaños

- **Large (-lg)**: Tamaño grande
- **Medium (-md)**: Tamaño mediano (requerido)

**Nota**: El tamaño es requerido. Solo se soportan los tamaños `lg` y `md`.

#### Estados

- **Default**: Estado normal interactivo
- **Disabled**: Select deshabilitado (usa atributo `disabled` de HTML)
- **Invalid (-invalid)**: Estado inválido, muestra borde rojo

#### Variantes

- **Sin borde (-no-border)**: Select sin borde visible
- **Con gradiente**: Agrega un span con clase `select-gradient` dentro de `select-container`

#### CSS Classes

##### Clases Principales

- **Base**: `.eva-3-select` - Clase principal del contenedor
- **Container**: `.select-container` - Contenedor interno
- **Select**: `.select-tag` - Clase del elemento select
- **Option**: `.select-option` - Clase de cada opción

##### Clases de Tamaño

- `.-lg` - Tamaño grande
- `.-md` - Tamaño mediano (requerido)

##### Clases de Estado

- `.-invalid` - Estado inválido
- `.-no-border` - Sin borde

##### Clases de Elementos

- `.select-gradient` - Clase del gradiente

#### Atributos HTML

El select acepta todos los atributos HTML estándar:

- `id`: Identificador único (requerido para asociar labels)
- `disabled`: Deshabilitar el select
- `multiple`: Permitir selección múltiple
- `name`: Nombre del campo para formularios
- `required`: Campo requerido
- `onChange`, `onFocus`, `onBlur`: Event handlers (solo en React, no aplica en HTML puro)

#### Opciones

Las opciones deben tener:
- `class="select-option"`: Clase estándar para las opciones
- `value`: Valor de la opción (puede ser string o number)
- `disabled`: Opcional, para deshabilitar una opción específica

#### Best Practices

##### Usage Guidelines

- Siempre incluir un `id` único para el select
- Usar el atributo `for` en el label asociado al `id` del select para accesibilidad
- Proporcionar una opción por defecto o placeholder
- Limitar opciones a un número razonable (considerar búsqueda para muchas opciones)
- Agrupar opciones relacionadas con `<optgroup>` cuando sea apropiado
- Usar para 5+ opciones (usar radio buttons para menos opciones)

##### Accessibility

- Siempre asociar label con select usando `for` y `id`
- Asegurar suficiente contraste de color
- Soporte para navegación por teclado
- Proporcionar mensajes de error claros
- Usar atributos `aria-*` cuando sea necesario

##### Options Organization

- Usar `<optgroup>` para agrupación lógica
- Ordenar opciones alfabéticamente cuando sea apropiado
- Colocar opciones más comunes al principio
- Usar texto de opción claro y descriptivo

#### Ejemplos Completos

##### Select Completo con Label

```html
<label for="select-complete" class="eva-3-label-form -eva-3-mb-sm">País</label>
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-complete">
      <option class="select-option" value="false" disabled>Seleccione una opción</option>
      <option class="select-option" value="ar">Argentina</option>
      <option class="select-option" value="br">Brasil</option>
      <option class="select-option" value="cl">Chile</option>
      <option class="select-option" value="co">Colombia</option>
    </select>
  </div>
</div>
```

##### Select con Validación

```html
<label for="select-validation" class="eva-3-label-form -eva-3-mb-sm">Categoría</label>
<div class="eva-3-select -lg -invalid">
  <div class="select-container">
    <select class="select-tag" id="select-validation">
      <option class="select-option" value="false" disabled>Seleccione una opción</option>
      <option class="select-option" value="1">Opción 1</option>
      <option class="select-option" value="2">Opción 2</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
  </div>
</div>
```

##### Select con Gradiente y Opciones Largas

```html
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-long">
      <option class="select-option" value="false" disabled>Seleccione una opción</option>
      <option class="select-option" value="1">Esta es una opción muy larga que requiere gradiente para verse correctamente</option>
      <option class="select-option" value="2">Otra opción larga con mucho texto</option>
      <option class="select-option" value="3">Opción 3</option>
    </select>
    <span class="select-gradient"></span>
  </div>
</div>
```

##### Select con Optgroup

```html
<label for="select-grouped" class="eva-3-label-form -eva-3-mb-sm">Categoría</label>
<div class="eva-3-select -lg">
  <div class="select-container">
    <select class="select-tag" id="select-grouped">
      <option class="select-option" value="false" disabled>Seleccione una opción</option>
      <optgroup label="Frutas">
        <option class="select-option" value="apple">Manzana</option>
        <option class="select-option" value="banana">Banana</option>
      </optgroup>
      <optgroup label="Verduras">
        <option class="select-option" value="carrot">Zanahoria</option>
        <option class="select-option" value="lettuce">Lechuga</option>
      </optgroup>
    </select>
  </div>
</div>
```

### React

#### Importación
```jsx
import Select from '@despegar/eva-ui/Select';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'lg' \| 'md'` | `'lg'` | Tamaño. |
| `id` | string | `'eva-select'` | ID del select. |
| `children` | `Select.Option[]` | demo | Opciones. |
| `noBorder` | bool | `false` | Sin borde. |
| `disabled` | bool | `false` | Deshabilitado. |
| `invalid` | bool | `false` | Estado inválido. |
| `defaultOption` | bool | `true` | Muestra opción “Seleccione una opción”. |
| `gradient` | bool | `false` | Agrega gradiente lateral. |
| `labelForm` | bool | `false` | Usa clase `eva-3-label-form` en el label. |
| `label` | string \| node | `''` | Texto del label. |
| `labelClasses` | string | `''` | Clases extra para label. |
| `className` | string | `''` | Clases extra. |
| `...rest` | — | — | Props nativos del `<select>` (value, onChange, etc.). |

##### `Select.Option`
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `value` | string \| number | — | Valor (requerido). |
| `disabled` | bool | `false` | Deshabilitado. |
| `children` | string \| number | `value` | Texto visible. |

#### Uso Básico
```jsx
<Select id="country" label="País" onChange={onChange}>
  <Select.Option value="ar">Argentina</Select.Option>
  <Select.Option value="br">Brasil</Select.Option>
</Select>
```

#### Variante Sin Borde e Inválido
```jsx
<Select
  size="md"
  noBorder
  invalid
  label="Método de pago"
  defaultOption={false}
>
  <Select.Option value="card">Tarjeta</Select.Option>
  <Select.Option value="cash">Efectivo</Select.Option>
</Select>
```

#### Notas
- Si `children` es fragmento, se normaliza a array. 
- `defaultOption` inserta una opción deshabilitada al inicio.# Select (React)

#### Descripción
Componente React para select de EVA UI. Ejemplos pendientes (se agregarán luego).

#### Estructura del componente

```jsx
<Select
  size="lg"
  options={[{ value: "1", label: "Opción 1" }]}
  disabled={false}
  onChange={handleChange}
/>
```

---

#### Props (pendiente de validar)

- `size`: `'md' | 'lg'`
- `options`: `Array<{ value: string | number, label: string }>`
- `disabled`: `boolean`
- `invalid`: `boolean`
- `placeholder`: `string`
- `className`: `string`
- `onChange`: `function`

---

#### Ejemplos

> Pendientes de agregar.

---

## SelectField

### HTML

#### Descripción
Átomo de campo select estilizado con label flotante y opción de ícono incrustado.

#### Estructura HTML
```html
<div class="eva-3-select-field -icon">
  <div class="select-container">
    <select class="select-tag" id="country-select">
      <option class="select-option" value="" disabled selected></option>
      <option class="select-option" value="ar">Argentina</option>
      <option class="select-option" value="br">Brasil</option>
    </select>
    <label class="select-label" for="country-select">País</label>
    <i class="select-icon eva-3-icon-globe" aria-hidden="true"></i>
  </div>
</div>

<!-- Variante inválida -->
<div class="eva-3-select-field -invalid">...</div>
```

#### Características
- Clase base `eva-3-select-field`; modificadores `-invalid` y `-icon`.
- Label flotante posicionada dentro del contenedor.
- Ícono opcional a la derecha (`select-icon`).
- Opción por defecto vacía/placeholder cuando `defaultOption` es true.

#### Iconos
- Según contexto (ej. `globe`, `location`).# Select Field

#### Descripción
Control de selección con label flotante y opción por defecto. Muestra un menú de opciones y permite estado inválido e ícono decorativo.

#### Estructura HTML

```html
<div class="eva-3-select-field [-invalid] [-icon]">
  <div class="select-container">
    <select class="select-tag" id="select-id" disabled>
      <option class="select-option" disabled selected value=""></option> <!-- defaultOption -->
      <option class="select-option" value="ar">Argentina</option>
      <option class="select-option" value="br">Brasil</option>
    </select>
    <label class="select-label" for="select-id">País</label>
    <span class="select-icon"></span> <!-- opcional si hay ícono -->
  </div>
</div>
```

---

#### Clases y modificadores

- `eva-3-select-field`: contenedor principal.
- `select-container`: wrapper interno.
- `select-tag`: elemento `<select>`.
- `select-label`: label flotante asociado al `for`/`id`.
- `select-icon`: ícono opcional.
- `select-option`: opciones del select.

Modificadores del contenedor:
- `-invalid`: estado inválido.
- `-icon`: muestra ícono a la derecha.

---

#### Estados y variantes

##### Default (con opción vacía por defecto)

```html
<div class="eva-3-select-field">
  <div class="select-container">
    <select class="select-tag" id="select-common">
      <option class="select-option" disabled selected value=""></option>
      <option class="select-option" value="1">Option 1</option>
      <option class="select-option" value="2">Option 2</option>
      <option class="select-option" value="3">Option 3</option>
    </select>
    <label class="select-label" for="select-common">País</label>
  </div>
</div>
```

##### Deshabilitado

```html
<div class="eva-3-select-field">
  <div class="select-container">
    <select class="select-tag" id="select-disabled" disabled>
      <option class="select-option" disabled selected value=""></option>
      <option class="select-option" value="1">Option 1</option>
      <option class="select-option" value="2">Option 2</option>
      <option class="select-option" value="3">Option 3</option>
    </select>
    <label class="select-label" for="select-disabled">País</label>
  </div>
</div>
```

##### Inválido (con helper)

```html
<div class="eva-3-select-field -invalid">
  <div class="select-container">
    <select class="select-tag" id="select-invalid">
      <option class="select-option" disabled selected value=""></option>
      <option class="select-option" value="1">Option 1</option>
      <option class="select-option" value="2">Option 2</option>
      <option class="select-option" value="3">Option 3</option>
    </select>
    <label class="select-label" for="select-invalid">País</label>
    <span class="select-icon"></span>
  </div>
  <p class="validation-inline">Validation inline</p>
</div>
```

##### Con ícono

```html
<div class="eva-3-select-field -icon">
  <div class="select-container">
    <select class="select-tag" id="select-icon">
      <option class="select-option" disabled selected value=""></option>
      <option class="select-option" value="1">Option 1</option>
      <option class="select-option" value="2">Option 2</option>
      <option class="select-option" value="3">Option 3</option>
    </select>
    <label class="select-label" for="select-icon">País</label>
    <span class="select-icon">⌄</span>
  </div>
</div>
```

##### Con helper text

```html
<div>
  <div class="eva-3-select-field">
    <div class="select-container">
      <select class="select-tag" id="select-with-helper">
        <option class="select-option" disabled selected value=""></option>
        <option class="select-option" value="1">Option 1</option>
        <option class="select-option" value="2">Option 2</option>
        <option class="select-option" value="3">Option 3</option>
      </select>
      <label class="select-label" for="select-with-helper">País</label>
    </div>
  </div>
  <p class="eva-3-caption">Helper text</p>
</div>
```

### React

#### Importación
```jsx
import SelectField from '@despegar/eva-ui/SelectField';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `icon` | string | `''` | Ícono opcional (aplica `select-icon`). |
| `disabled` | bool | `false` | Deshabilita el select. |
| `invalid` | bool | `false` | Estado inválido (`-invalid`). |
| `id` | string | `''` | ID del select. |
| `label` | string \| node | `'País'` | Texto del label flotante. |
| `defaultOption` | bool | `true` | Inserta opción vacía deshabilitada. |
| `className` | string | `''` | Clases extra. |
| `children` | `SelectField.Option[]` | — | Opciones (requerido). |
| `...rest` | — | — | Props nativos del `<select>` (value, onChange, etc.). |

##### `SelectField.Option`
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `value` | string \| number | — | Valor (requerido). |
| `disabled` | bool | `false` | Deshabilitado. |
| `children` | string \| number | `value` | Texto visible. |

#### Uso Básico
```jsx
<SelectField id="country" label="País" icon="globe" onChange={onChange}>
  <SelectField.Option value="ar">Argentina</SelectField.Option>
  <SelectField.Option value="br">Brasil</SelectField.Option>
</SelectField>
```

#### Estado Inválido
```jsx
<SelectField id="payment" label="Método" invalid defaultOption={false}>
  <SelectField.Option value="card">Tarjeta</SelectField.Option>
  <SelectField.Option value="cash">Efectivo</SelectField.Option>
</SelectField>
```

#### Notas
- `defaultOption` agrega una opción deshabilitada `value=""` para placeholder.
- `icon` activa la clase `-icon` y renderiza `Icon` a la derecha.# Select Field (React)

#### Descripción
Select con label flotante, opción vacía inicial, estado inválido e ícono opcional. Incluye componente `Option` anidado.

#### Estructura del componente

```jsx
<SelectField
  label="País"
  id="select-id"
  icon=""
  disabled={false}
  invalid={false}
  defaultOption={true}
  className=""
  onChange={handleChange}
>
  <SelectField.Option value="" disabled />
  <SelectField.Option value="ar">Argentina</SelectField.Option>
  <SelectField.Option value="br">Brasil</SelectField.Option>
</SelectField>
```

---

#### Props

##### `SelectField`

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `label` | `string \| ReactNode` | `'País'` | Label flotante (requerido). |
| `icon` | `string` | `''` | Nombre del ícono (derecha). |
| `disabled` | `boolean` | `false` | Estado deshabilitado. |
| `invalid` | `boolean` | `false` | Estado inválido. |
| `children` | `SelectField.Option[]` | **requerido** | Opciones a renderizar. |
| `defaultOption` | `boolean` | `true` | Inserta opción vacía inicial (`disabled` + `selected`). |
| `id` | `string` | `''` | Id para asociar el `label`. |
| `className` | `string` | `''` | Clases extra en el contenedor. |
| `value` | `any` | `undefined` | Valor controlado. |
| `defaultValue` | `any` | `undefined` | Valor por defecto (no controlado). |
| `onChange` | `function` | `undefined` | Handler de cambio. |
| `onFocus` | `function` | `undefined` | Handler de foco. |
| `onBlur` | `function` | `undefined` | Handler de blur. |
| `onMouseUp` | `function` | `undefined` | Handler mouse up. |
| `onMouseDown` | `function` | `undefined` | Handler mouse down. |

##### `SelectField.Option`

| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `value` | `string \| number` | **requerido** | Valor de la opción. |
| `disabled` | `boolean` | `false` | Deshabilita la opción. |
| `children` | `string \| number` | `value` | Texto mostrado. |

---

#### Ejemplos

##### Select field default

```jsx
<SelectField label="País" id="select-common">
  <SelectField.Option value="" disabled />
  <SelectField.Option value="1">Option 1</SelectField.Option>
  <SelectField.Option value="2">Option 2</SelectField.Option>
  <SelectField.Option value="3">Option 3</SelectField.Option>
</SelectField>
```

---

##### Select field deshabilitado

```jsx
<SelectField label="País" disabled id="select-disabled">
  <SelectField.Option value="" disabled />
  <SelectField.Option value="1">Option 1</SelectField.Option>
  <SelectField.Option value="2">Option 2</SelectField.Option>
  <SelectField.Option value="3">Option 3</SelectField.Option>
</SelectField>
```

---

##### Select field inválido (con ValidationInline)

```jsx
<ValidationInline message="Validation inline" invalid>
  <SelectField label="País" invalid id="select-invalid">
    <SelectField.Option value="" disabled />
    <SelectField.Option value="1">Option 1</SelectField.Option>
    <SelectField.Option value="2">Option 2</SelectField.Option>
    <SelectField.Option value="3">Option 3</SelectField.Option>
  </SelectField>
</ValidationInline>
```

---

##### Select field con ícono

```jsx
<SelectField label="País" icon="info-circle" id="select-icon">
  <SelectField.Option value="" disabled />
  <SelectField.Option value="1">Option 1</SelectField.Option>
  <SelectField.Option value="2">Option 2</SelectField.Option>
  <SelectField.Option value="3">Option 3</SelectField.Option>
</SelectField>
```

---

##### Select field con helper text

```jsx
<div>
  <SelectField label="País" id="select-with-helper">
    <SelectField.Option value="" disabled />
    <SelectField.Option value="1">Option 1</SelectField.Option>
    <SelectField.Option value="2">Option 2</SelectField.Option>
    <SelectField.Option value="3">Option 3</SelectField.Option>
  </SelectField>
  <Heading tag="p" variant="caption" marginTop="xsm">Helper text</Heading>
</div>
```

---

## Separator

### HTML

#### Descripción
Línea divisoria para separar bloques de contenido en listas, formularios o layout. No aporta jerarquía visual fuerte y debe usarse para separar secciones relacionadas.

#### Estructura HTML
```html
<div class="eva-3-separator"></div>
```

#### Características
- Separador horizontal a lo ancho de su contenedor.
- Se puede combinar con clases utilitarias de espaciado (`-eva-3-mt-*`, `-eva-3-mb-*`).
- Admite clases extra para modificar color o grosor mediante utilidades de borders.

#### Iconos
- No aplica.

### React

#### Importación
```jsx
import Separator from '@despegar/eva-ui/Separator';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `className` | string | `''` | Clases adicionales para color, espaciado o grosor. |
| `...rest` | — | — | Props nativos de `div` (p.ej. `role`, `aria-hidden`). |

#### Uso Básico
```jsx
<Separator className="-eva-3-mt-md -eva-3-mb-md" />
```

#### Listas
```jsx
<ul className="eva-3-list">
  <li>Item 1</li>
  <Separator />
  <li>Item 2</li>
</ul>
```

#### Notas
- Usa utilidades de espaciado EVA para separar del contenido adyacente.
- Se renderiza como un `div` accesible; si se usa como separación visual sin significado, agregar `aria-hidden`.

---

## Shadow

### HTML

#### Descripción
Utilidad de sombras aplicada a contenedores o elementos interactivos para dar profundidad. Incluye variantes estáticas y con hover.

#### Estructura HTML
```html
<div class="-eva-3-shadow-1">Contenido</div>
```

#### Variantes
- `-eva-3-shadow-1`, `-eva-3-shadow-2`: Sombras crecientes.
- `-eva-3-shadow-line`: Línea superior sutil (ideal sticky top).
- `-eva-3-shadow-static`: Sombra suave fija.
- `-eva-3-shadow-1-hover`, `-eva-3-shadow-2-hover`: Incrementan sombra al hover.
- `-eva-3-shadow-static-hover`, `-eva-3-shadow-line-hover`: Hover con sombra.
- `-eva-3-shadow-top` / `-eva-3-shadow-bottom`: Bordes difuminados para contenedores sticky.
- Modificador `.-plus` sobre `.eva-3-shadow` para intensificar sombra al hover.

#### Ejemplo HTML
```html
<div class="eva-3-card -eva-3-shadow-1-hover">
  Contenido
</div>
```

### React

#### Importación
```jsx
import Shadow from '@despegar/eva-ui/Shadow';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `shadow` | `'line' \| 'static' \| 'lineHover' \| 'staticHover'` | `undefined` | Selecciona variante de sombra utilitaria. |
| `className` | string | `''` | Clases adicionales (espaciado, display). |
| `...rest` | — | — | Props nativos de `div`. |

#### Uso Básico
```jsx
<Shadow className="-eva-3-shadow-1 -eva-3-p-md" />
```

#### Variantes con Prop
```jsx
<Shadow shadow="line" className="-eva-3-p-md">Borde superior sutil</Shadow>
<Shadow shadow="staticHover" className="-eva-3-p-md">Sombra al hover</Shadow>
```

#### Notas
- El HOC de utilidades permite combinar `Shadow` con `Positioning`, `Borders` y clases EVA.
- Para sombras sticky usa clases `-eva-3-shadow-top` / `-bottom` directamente en `className`.

---

## Slider

### HTML

#### Descripción
Control de entrada tipo `range` estilizado con EVA para seleccionar un valor continuo.

#### Estructura HTML
```html
<div class="eva-3-slider">
  <div class="slider-input-container">
    <div class="slider-input-content">
      <input class="slider-input" type="range" min="0" max="100" step="1" id="slider-id" />
    </div>
  </div>
</div>
```

#### Estados
- Nativo del input: `disabled`, `:focus`, `:active`.

---

## Steppers

### HTML

#### Descripción
Control numérico con botones de incremento/decremento. Ideal para seleccionar cantidades acotadas con límites mínimos y máximos.

#### Estructura HTML
```html
<div class="eva-3-steppers -md">
  <input class="steppers-tag" type="text" value="1" id="qty" readonly>
  <button type="button" class="steppers-icon-left eva-3-icon-minus" aria-label="Menos"></button>
  <button type="button" class="steppers-icon-right eva-3-icon-plus" aria-label="Más"></button>
</div>
```

#### Variantes
- Tamaños: `-md` (default), `-lg`.
- Estados: `-invalid`, `-no-border`, `disabled` (en input y botones).

#### Estados de borde
- `-invalid`: resalta el campo en error.
- `-no-border`: elimina el contorno exterior.

#### Ejemplo HTML
```html
<div class="eva-3-steppers -lg -invalid">
  <input class="steppers-tag" id="tickets" value="2" readonly>
  <button type="button" class="steppers-icon-left eva-3-icon-minus" aria-label="Menos"></button>
  <button type="button" class="steppers-icon-right eva-3-icon-plus" aria-label="Más"></button>
</div>
```

### React

#### Importación
```jsx
import Steppers from '@despegar/eva-ui/Steppers';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'md' \| 'lg'` | `'md'` | Tamaño del control. |
| `invalid` | bool | `false` | Estilo de error (`-invalid`). |
| `noBorder` | bool | `false` | Quita borde externo (`-no-border`). |
| `disabled` | bool | `false` | Deshabilita input y botones. |
| `value` | number (req) | — | Valor controlado mostrado en el input. |
| `id` | string | `''` | ID del input. |
| `min` | number | `0` | Límite inferior; deshabilita botón “menos” al alcanzarlo. |
| `max` | number | `10` | Límite superior; deshabilita botón “más” al alcanzarlo. |
| `className` | string | `''` | Clases extra. |
| `onClickPlus` | func (req) | — | Handler para incrementar. |
| `onClickMinus` | func (req) | — | Handler para decrementar. |
| `...rest` | — | — | Props nativos para el contenedor. |

#### Uso Controlado
```jsx
const [value, setValue] = useState(1);

<Steppers
  value={value}
  min={0}
  max={5}
  onClickPlus={() => setValue((v) => Math.min(v + 1, 5))}
  onClickMinus={() => setValue((v) => Math.max(v - 1, 0))}
/>
```

#### Tamaño Grande
```jsx
<Steppers
  size="lg"
  value={10}
  max={20}
  onClickPlus={() => {}}
  onClickMinus={() => {}}
/>
```

#### Notas
- El input es de solo lectura; el valor se controla externamente.
- Combina con utilidades EVA para márgenes/padding (`-eva-3-mt-md`, etc.).

---

## SwipeActions

### HTML

#### Descripción
Acciones revelables mediante gesto swipe en mobile (p.ej. borrar o más opciones en listas). El gesto debe ser implementado por la app; el componente provee el layout de botones.

#### Estructura HTML
```html
<div class="eva-3-card">
  <ul class="eva-3-swipe-actions -primary-action -secondary-action">
    <li class="swipe-actions-button -delete" role="menuitem">
      <i class="swipe-actions-icon eva-3-icon-trash -eva-3-icon-xsm"></i>
      Eliminar
    </li>
    <li class="swipe-actions-button" role="menuitem">
      <i class="swipe-actions-icon eva-3-icon-more -eva-3-icon-xsm"></i>
      Más
    </li>
  </ul>
</div>
```

#### Variantes / Estados
- `-primary-action`: muestra el primer botón.
- `-secondary-action`: muestra el segundo botón (combina con `-primary-action`).

### React

#### Importación
```jsx
import SwipeActions from '@despegar/eva-ui/SwipeActions';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `primaryAction` | bool | `false` | Muestra la acción primaria (primer botón). |
| `secondaryAction` | bool | `false` | Muestra la acción secundaria (segundo botón). Requiere `primaryAction` para verse en secuencia. |
| `className` | string | `''` | Clases extra. |
| `onClick` | func | `undefined` | Handler compartido para las acciones (ambos botones). |
| `...rest` | — | — | Props nativos del `<ul>`. |

#### Uso Básico
```jsx
<SwipeActions primaryAction secondaryAction onClick={() => alert('acción')} />
```

#### Con lógica de swipe
```jsx
const [state, setState] = useState('none'); // none | primary | secondary

<div
  onTouchEnd={(e) => {
    // implementar detección de swipe y setState('primary' | 'secondary')
  }}
>
  <SwipeActions
    primaryAction={state === 'primary' || state === 'secondary'}
    secondaryAction={state === 'secondary'}
    onClick={() => console.log('tap en acción')}
  />
</div>
```

#### Notas
- El gesto swipe no está incluido; debés gestionar las clases `primaryAction` / `secondaryAction` según el movimiento.
- Incluye `role="menuitem"` en cada acción y admite navegación por teclado.

---

## Switch

### HTML

#### Descripción
Interruptor binario para activar/desactivar opciones. Incluye variantes para fondos oscuros y uso loyalty.

#### Estructura HTML
```html
<span class="eva-3-switch -md -loyalty">
  <label class="switch-label" for="notify">
    <input class="switch-input" type="checkbox" id="notify" />
    <span class="switch-container">
      <span class="switch-circle"></span>
    </span>
  </label>
</span>
```

#### Variantes
- Tamaños: default (sm) y `-md`.
- `-loyalty`: color especial para programas de puntos.
- `-lighten`: pensado para fondos brand primarios (contraste alto).
- Estados: `disabled`, `checked` (nativo), combinables.

#### Ejemplos HTML
```html
<span class="eva-3-switch">
  <label class="switch-label">
    <input class="switch-input" type="checkbox" checked />
    <span class="switch-container"><span class="switch-circle"></span></span>
  </label>
</span>

<span class="eva-3-switch -md -lighten">
  <label class="switch-label">
    <input class="switch-input" type="checkbox" />
    <span class="switch-container"><span class="switch-circle"></span></span>
  </label>
</span>
```

### React

#### Importación
```jsx
import Switch from '@despegar/eva-ui/Switch';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'' \| 'md'` | `''` | Tamaño del switch. |
| `disabled` | bool | `false` | Deshabilita el input. |
| `loyalty` | bool | `false` | Paleta loyalty. |
| `lighten` | bool | `false` | Variante clara para fondos primarios. |
| `id` | string (req) | — | ID del input. |
| `className` | string | `''` | Clases extra. |
| `...rest` | — | — | Props del `<input type="checkbox">` (checked, defaultChecked, onChange, etc.). |

#### Uso Controlado
```jsx
const [active, setActive] = useState(false);

<Switch
  id="notifications"
  checked={active}
  onChange={({ target: { checked } }) => setActive(checked)}
/>;
```

#### Variante Loyalty y Medium
```jsx
<Switch id="loyalty-switch" size="md" loyalty defaultChecked />
```

#### Notas
- Si necesitás usarlo sobre fondo brand, agrega `lighten` para contraste.
- El resto de atributos (aria, name, value) se pasan directamente al input.

---

## Tabs

### HTML

#### Descripción
Menú de navegación por pestañas para agrupar contenido relacionado. Soporta subtítulos, deshabilitados y navegación horizontal con swipe o flechas.

#### Estructura HTML
```html
<div class="eva-3-tabs -no-stroke">
  <div class="tabs-nav-corners-container">
    <div class="tabs-nav-container">
      <ul class="tabs-nav">
        <li class="tabs-nav-item -active">Título 1</li>
        <li class="tabs-nav-item">Título 2</li>
        <li class="tabs-nav-item -subtitle -disabled">
          <span class="tab-label">Título 3</span>
          <span class="tab-label">Subtítulo</span>
        </li>
      </ul>
    </div>
  </div>
  <div class="tabs-container">
    <div class="tab-content -active"><div class="tab-inner-content">Contenido 1</div></div>
    <div class="tab-content"><div class="tab-inner-content">Contenido 2</div></div>
    <div class="tab-content"><div class="tab-inner-content">Contenido 3</div></div>
  </div>
</div>
```

#### Variantes
- `-no-stroke`: sin borde ni radius del contenedor.
- `-bg-white` (deprecated): borde pensado para fondo blanco.
- `-centered` (deprecated): centra la navegación.
- Navegación con flechas: se usa `useNavigation` en React; agrega NavSlider y clases `-first` / `-last`.
- Ítem deshabilitado: agregar `-disabled` en el `<li>` correspondiente.

#### Comportamiento mobile
- Permite scroll horizontal y admite degradados laterales con clases `-first` / `-last` para indicar overflow.

### React

#### Importación
```jsx
import Tabs from '@despegar/eva-ui/Tabs';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `titles` | `(string \| {title:string, subtitle?:string, disabled?:boolean})[]` | — | Títulos y subtítulos de cada tab (requerido). |
| `children` | `Tabs.Content[]` | — | Contenido por tab (orden correlativo). |
| `className` | string | `''` | Clases extra. |
| `bgWhite` | bool | `false` | Variante borde para fondo blanco (deprecated). |
| `useNavigation` | bool | `false` | Agrega flechas de navegación (NavSlider) y degradaos laterales. |
| `centered` | bool | `false` | Centra tabs (deprecated). |
| `onTabClick` | func | `() => {}` | Callback `(event, index, title)` al seleccionar. |
| `activeTab` | number | `0` | Índice inicial activo. |
| `noStroke` | bool | `false` | Sin borde/radius del contenedor. |

##### `Tabs.Content`
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `active` | bool | `false` | Se maneja internamente. |
| `className` | string | `''` | Clases extra para el panel. |
| `children` | node | — | Contenido del panel. |

#### Uso Básico
```jsx
<Tabs titles={["Tab 1", "Tab 2", { title: "Tab 3", subtitle: "Desc" }]}> 
  <Tabs.Content>Contenido 1</Tabs.Content>
  <Tabs.Content>Contenido 2</Tabs.Content>
  <Tabs.Content>Contenido 3</Tabs.Content>
</Tabs>
```

#### Sin borde y con tab deshabilitado
```jsx
<Tabs
  noStroke
  titles={[
    'Activa',
    { title: 'Inactiva', disabled: true },
    'Otra'
  ]}
>
  <Tabs.Content>Tab 1</Tabs.Content>
  <Tabs.Content>Tab 2</Tabs.Content>
  <Tabs.Content>Tab 3</Tabs.Content>
</Tabs>
```

#### Navegación con flechas
```jsx
<Tabs useNavigation titles={["Uno","Dos","Tres","Cuatro"]}>
  {['Uno','Dos','Tres','Cuatro'].map((t) => (
    <Tabs.Content key={t}>{t}</Tabs.Content>
  ))}
</Tabs>
```

#### Notas
- Para swipe horizontal en mobile, el contenedor permite scroll; si usás `useNavigation`, las flechas alternan entre extremos.
- Los títulos con `subtitle` añaden segunda línea y clase `-subtitle`.

---

## Tag

### HTML

#### Descripción
Etiqueta clicable para resaltar palabras clave o seleccionar filtros. Soporta ícono, estado activo y variante select con caret.

#### Estructura HTML
```html
<span class="eva-3-tag -icon -active">
  <span class="tag-text">Vuelo</span>
  <i class="tag-icon-product eva-3-icon-flights-ui"></i>
  <i class="tag-icon eva-3-icon-cross"></i>
</span>
```

#### Variantes
- `-icon`: cuando contiene ícono inicial.
- `-active`: estilo seleccionado.
- `-lighten`: para fondos oscuros.
- `-select`: agrega caret de despliegue.

### React

#### Importación
```jsx
import Tag from '@despegar/eva-ui/Tag';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `active` | bool | `false` | Estado seleccionado. |
| `lighten` | bool | `false` | Paleta clara para fondos oscuros. |
| `select` | bool | `false` | Agrega caret (`chevron-down`). |
| `className` | string | `''` | Clases extra. |
| `onClick` | func | `() => {}` | Handler de click (cierra o toggle). |
| `children` | `Tag.Text | Tag.Icon | string | array` | `<Tag.Text>Tag text</Tag.Text>` | Contenido. |

##### Subcomponentes
| Nombre | Props | Descripción |
|--------|-------|-------------|
| `Tag.Icon` | `icon?: string` | Ícono inicial, aplica clase `-icon`. |
| `Tag.Text` | `children: string` | Texto del tag. |

#### Uso Básico
```jsx
<Tag onClick={() => {}}>
  <Tag.Text>Vuelo</Tag.Text>
</Tag>
```

#### Con Ícono y Activo
```jsx
<Tag active onClick={() => {}}>
  <Tag.Icon icon="flights-ui" />
  <Tag.Text>Vuelo</Tag.Text>
</Tag>
```

#### Variante Select
```jsx
<Tag select onClick={() => {}}>
  <Tag.Text>Ordenar</Tag.Text>
</Tag>
```

#### Notas
- El ícono de cierre interno dispara `onClick`; si `active` es true, el click del contenedor no se bloquea si hay ícono.
- Combina con utilidades de espaciado (`-eva-3-mr-sm`, etc.).

---

## Textarea

### HTML

#### Descripción
Campo de texto multilínea para inputs extensos. Incluye label y mensaje opcional.

#### Estructura HTML
```html
<div class="eva-3-textarea -md">
  <label class="textarea-label" for="bio">Biografía</label>
  <div class="textarea-container">
    <textarea class="textarea-tag" id="bio" rows="4" placeholder="Escribe aquí..."></textarea>
  </div>
  <span class="textarea-message">Quedan 120 caracteres</span>
</div>
```

#### Variantes
- Tamaños: `-md`, `-lg`.
- `-no-border`: sin borde exterior.
- `-invalid`: estado de error.
- Estados nativos: `disabled`, `placeholder`.

### React

#### Importación
```jsx
import Textarea from '@despegar/eva-ui/Textarea';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `size` | `'lg' \| 'md'` | `'lg'` | Tamaño del campo. |
| `noBorder` | bool | `false` | Sin borde. |
| `disabled` | bool | `false` | Deshabilita textarea. |
| `invalid` | bool | `false` | Estado de error. |
| `id` | string (req) | — | ID para asociar label. |
| `rows` | number | `3` | Alto inicial (líneas). |
| `label` | string | `''` | Texto opcional arriba. |
| `message` | string | `''` | Texto de ayuda/validación bajo el campo. |
| `placeholder` | string | `''` | Placeholder nativo. |
| `className` | string | `''` | Clases extra. |
| `...rest` | — | — | Props nativos de `<textarea>` (value, onChange, onBlur, etc.). |

#### Uso Controlado
```jsx
const [text, setText] = useState('');

<Textarea
  id="comment"
  rows={4}
  value={text}
  onChange={({ target: { value } }) => setText(value)}
  message={`${200 - text.length} caracteres`}
/>;
```

#### Estado Inválido con Label
```jsx
<Textarea
  id="feedback"
  label="Feedback"
  invalid
  placeholder="Contanos más"
/>;
```

#### Notas
- Usa `LabelForm` internamente cuando `label` está presente.
- Combiná `noBorder` y `invalid` según el estado; `disabled` aplica estilos neutros.

---

## Tooltip

### HTML

#### Descripción
Globo informativo para mostrar ayuda contextual al hover/tap. Incluye posiciones, tamaños y variantes con puntero y cierre.

#### Estructura HTML
```html
<span class="eva-3-tooltip -show-tooltip -top-center -sm">
  <span class="tooltip-container -eva-3-shadow-static">
    <i class="tooltip-marker"></i>
    <span class="tooltip-content">
      <h5 class="tooltip-title">Título</h5>
      <span class="tooltip-text">Texto descriptivo.</span>
    </span>
  </span>
</span>
```

#### Variantes y posiciones
- Tamaños: default y `-sm`.
- Posiciones: `top-left|center|right`, `bottom-left|center|right`, `left-inline(-top|-bottom)`, `right-inline(-top|-bottom)`.
- `-show-tooltip`: fuerza visibilidad.
- `-white`: fondo claro; admite `tooltip-close`.
- `-sm-full`: ocupa 100% en mobile.
- `-not-hover` + breakpoints (`all|small|medium|large`) para deshabilitar hover.
- `-marker`: puntero visible/oculto según flag.

### React

#### Importación
```jsx
import Tooltip from '@despegar/eva-ui/Tooltip';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `showTooltip` | bool | `false` | Fuerza mostrar/ocultar. |
| `toggleTooltip` | func | `undefined` | Handler para cerrar (se usa con `closeIcon`). |
| `size` | `'' \| 'sm'` | `''` | Tamaño del globo. |
| `text` | any | `'Hover me!'` | Texto corto en el trigger (o hijo). |
| `title` | string \| bool | `''` | Título dentro del tooltip; `false` para ocultarlo. |
| `position` | enum | `'top-left'` | Posición principal. |
| `positionTablet` | `''|'left'|'center'|'right'` | `''` | Posición en tablet. |
| `positionMobile` | `''|'left'|'center'|'right'` | `''` | Posición en mobile. |
| `notHover` | `''|'all'|'small'|'medium'|'large'` | `''` | Desactiva hover según breakpoint. |
| `marker` | any | `undefined` | Muestra puntero. |
| `white` | bool | `false` | Variante clara. |
| `smFull` | bool | `false` | Ancho completo en mobile. |
| `closeIcon` | bool | `false` | Muestra icono de cierre (requiere `toggleTooltip`). |
| `className` | string | `''` | Clases extra. |
| `children` | any | `''` | Contenido interno (se renderiza como texto o slot). |

#### Uso Controlado
```jsx
const [open, setOpen] = useState(false);

<Tooltip
  title="Ayuda"
  text="hover me"
  position="top-center"
  showTooltip={open}
  toggleTooltip={() => setOpen((o) => !o)}
  closeIcon
>
  <Heading variant="body-2">Contenido del tooltip</Heading>
</Tooltip>
```

#### Variante Blanca con Puntero
```jsx
<Tooltip
  white
  marker
  size="sm"
  position="bottom-right"
  title="Tip"
  showTooltip
>
  Texto descriptivo.
</Tooltip>
```

#### Notas
- Para mobile sin hover, usar `notHover="all"` y controlar con `showTooltip`.
- `positionTablet/Mobile` permiten ajustar alineación por breakpoint.

---

## TooltipMenu

### HTML

#### Descripción
Variación de tooltip usada como menú contextual o resultados rápidos. Permite secciones, opciones con subtítulo, estado y scroll vertical.

#### Estructura HTML
```html
<div class="eva-3-tooltip -show-tooltip eva-3-tooltip--menu -small-center -white">
  <div class="tooltip-container">
    <div class="tooltip-menu">
      <div class="tooltip-menu-section -separator">
        <div class="tooltip-menu-section-title">
          <i class="eva-3-icon-hotel-bell"></i> Hoteles
        </div>
        <button class="tooltip-menu-option" role="menuitem">
          <span class="tooltip-menu-title">Hotel Sheraton</span>
          <span class="tooltip-menu-subtitle">Buenos Aires</span>
        </button>
        <button class="tooltip-menu-option -separator" role="menuitem">
          <span class="tooltip-menu-title">Ver más</span>
        </button>
      </div>
      <div class="tooltip-menu-section">
        <div class="tooltip-menu-info">Cargando...</div>
      </div>
    </div>
  </div>
</div>
```

#### Variantes / Estados
- `-small-center`, `-white`, `-not-hover` (clases por defecto en implementación React cuando corresponde).
- `-scroll-y`: habilita scroll vertical.
- `pointer`: muestra puntero (`marker`).

### React

#### Importación
```jsx
import TooltipMenu from '@despegar/eva-ui/TooltipMenu';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `showTooltip` | bool | `false` | Muestra/oculta el menú. |
| `className` | string | `''` | Clases extra. |
| `pointer` | bool | `false` | Habilita puntero (`marker`). |
| `text` | any | `''` | Target asociado. |
| `scrollY` | bool | `false` | Activa scroll vertical. |
| `pointerPosition` | `'left' \| 'right'` | `'left'` | Lado del puntero. |
| `children` | nodes | `tooltipMenuChildren` | Secciones/opciones. |

##### Subcomponentes
| Nombre | Props principales | Descripción |
|--------|-------------------|-------------|
| `TooltipMenu.Section` | `separator?: bool` | Agrupa ítems y puede mostrar divisor. |
| `TooltipMenu.SectionTitle` | children | Título de sección. |
| `TooltipMenu.OptionItem` | `multiline?: bool`, `separator?: bool` | Opción estándar. |
| `TooltipMenu.Title` | children | Título dentro de opción. |
| `TooltipMenu.SubTitle` | children | Subtítulo (puede mostrar subarrow). |
| `TooltipMenu.Status` | `success?`, `error?` | Estado textual. |
| `TooltipMenu.Submenu` | children | Contenedor de opciones anidadas. |
| `TooltipMenu.SubmenuItem` | children | Ítem del submenu. |
| `TooltipMenu.InfoItem` | `loading?` | Contenido informativo/estado vacío. |

#### Uso Básico
```jsx
<TooltipMenu showTooltip pointer>
  <TooltipMenu.Section separator>
    <TooltipMenu.SectionTitle>Resultados</TooltipMenu.SectionTitle>
    <TooltipMenu.OptionItem>
      <TooltipMenu.Title>Hotel</TooltipMenu.Title>
      <TooltipMenu.SubTitle>Buenos Aires</TooltipMenu.SubTitle>
    </TooltipMenu.OptionItem>
  </TooltipMenu.Section>
  <TooltipMenu.Section>
    <TooltipMenu.InfoItem>Sin resultados</TooltipMenu.InfoItem>
  </TooltipMenu.Section>
</TooltipMenu>
```

#### Notas
- El menú aplica clases `-small-center -white -not-hover` por defecto; puedes sumar `scrollY` para listas largas.
- `pointerPosition` ajusta la orientación del puntero respecto al trigger.

---

## Upload Item

### HTML

#### Descripción
Fila de archivo cargado o en proceso. Muestra nombre, peso, estado (cargando, error, listo) y acciones como eliminar o reintentar. Se usa dentro de listados de uploads.

#### Estructura HTML
```html
<div class="eva-3-upload-item [-uploading|-success|-error] [clases-adicionales]">
  <div class="upload-icon">
    <i class="eva-3-icon-upload"></i>
  </div>

  <div class="upload-info">
    <div class="upload-name">pasaporte.pdf</div>
    <div class="upload-meta">1.2 MB · PDF</div>

    <div class="upload-progress">
      <div class="upload-progress-bar" style="width: 65%"></div>
    </div>

    <div class="upload-error">No pudimos subir el archivo. Probá de nuevo.</div>
  </div>

  <div class="upload-actions">
    <button class="eva-3-link -sm" aria-label="Reintentar">Reintentar</button>
    <button class="eva-3-link -sm" aria-label="Eliminar">
      <i class="eva-3-icon-close"></i>
    </button>
  </div>
</div>
```

- Clase base: `eva-3-upload-item`.
- Modificadores: `-uploading`, `-success`, `-error` (aplican colores/estados).
- `upload-progress` y `upload-progress-bar`: barra interna opcional para estado de carga.
- `upload-error`: texto de error (visible en estado `-error`).
- `upload-actions`: botones de reintentar/eliminar; ícono close opcional.

#### Variantes / Estados
- **Default:** solo nombre/peso y botón eliminar.
- **Uploading (`-uploading`):** muestra barra de progreso; deshabilita eliminar si se desea.
- **Success (`-success`):** color estado exitoso, oculta barra; puede mostrar ícono check.
- **Error (`-error`):** muestra mensaje de error y acción `Reintentar`.

### React

#### Importación
```jsx
import UploadItem from '@despegar/eva-ui/UploadItem';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `fileName` | string | `''` | Nombre del archivo. |
| `fileSize` | string | `''` | Peso o metadata (ej: "1.2 MB · PDF"). |
| `status` | 'default' \| 'uploading' \| 'success' \| 'error' | 'default' | Estado visual. |
| `progress` | number | `0` | Avance 0-100 para `uploading`. |
| `errorMessage` | string | `''` | Mensaje a mostrar en estado `error`. |
| `onRemove` | func | `undefined` | Handler al eliminar archivo. |
| `onRetry` | func | `undefined` | Handler al reintentar. Visible en `error`. |
| `icon` | string | `'upload'` | Ícono a mostrar a la izquierda. |
| `className` | string | `''` | Clases extra. |
| `disabled` | bool | `false` | Deshabilita acciones. |

#### Uso Básico
```jsx
<UploadItem fileName="pasaporte.pdf" fileSize="1.2 MB · PDF" onRemove={handleRemove} />
```

#### Estado Cargando
```jsx
<UploadItem
  status="uploading"
  fileName="voucher.png"
  fileSize="820 KB"
  progress={65}
  onRemove={handleRemove}
/> 
```

#### Estado Error con Reintento
```jsx
<UploadItem
  status="error"
  fileName="dni_frente.jpg"
  fileSize="640 KB"
  errorMessage="No pudimos subir el archivo."
  onRetry={() => retry('dni_frente.jpg')}
  onRemove={() => remove('dni_frente.jpg')}
/> 
```

#### Notas
- Muestra barra de progreso cuando `status="uploading"` y `progress > 0`.
- Oculta barra y usa color de éxito cuando `status="success"`.
- En `error`, renderiza `errorMessage` y botón de reintento si `onRetry` está definido.
- `disabled` debe impedir acciones y ajustar estilos hover.

---

## Uploader

### HTML

#### Descripción
Contenedor de carga de archivos que combina dropzone/botón de selección y listado de archivos (`Upload Item`) con estados de progreso, éxito y error.

#### Estructura HTML
```html
<div class="eva-3-uploader [clases-adicionales]">
  <!-- Zona de carga -->
  <label class="eva-3-dotted-area" for="uploader-input">
    <div class="message">
      <div class="message-icon">
        <i class="eva-3-icon-upload"></i>
      </div>
      <p>Arrastrá tus archivos acá o <span class="eva-3-heading -link">buscalos</span>.</p>
      <p class="message-help">Máx. 5 archivos · 5 MB c/u</p>
    </div>
    <input
      id="uploader-input"
      class="-eva-3-hide"
      type="file"
      accept=".pdf,.jpg,.png"
      multiple
    />
  </label>

  <!-- Lista de archivos -->
  <div class="upload-list">
    <div class="eva-3-upload-item -uploading">
      <div class="upload-icon"><i class="eva-3-icon-upload"></i></div>
      <div class="upload-info">
        <div class="upload-name">pasaporte.pdf</div>
        <div class="upload-meta">1.2 MB · PDF</div>
        <div class="upload-progress"><div class="upload-progress-bar" style="width: 45%"></div></div>
      </div>
      <div class="upload-actions">
        <button class="eva-3-link -sm" aria-label="Eliminar"><i class="eva-3-icon-close"></i></button>
      </div>
    </div>

    <div class="eva-3-upload-item -error">
      <div class="upload-icon"><i class="eva-3-icon-upload"></i></div>
      <div class="upload-info">
        <div class="upload-name">dni.jpg</div>
        <div class="upload-meta">640 KB · JPG</div>
        <div class="upload-error">No pudimos subir el archivo.</div>
      </div>
      <div class="upload-actions">
        <button class="eva-3-link -sm">Reintentar</button>
        <button class="eva-3-link -sm" aria-label="Eliminar"><i class="eva-3-icon-close"></i></button>
      </div>
    </div>
  </div>
</div>
```

- Clase base: `eva-3-uploader`.
- Dropzone con `eva-3-dotted-area` reutiliza estilos del componente Dotted Area.
- Lista: `upload-list` conteniendo `eva-3-upload-item`.
- Input file oculto (`-eva-3-hide`) asociado al label.

#### Variantes / Estados
- **Default:** dropzone + lista vacía.
- **Con archivos cargando:** ítems con barra de progreso.
- **Con errores:** ítems con mensaje de error y acción de reintento.
- **Límite alcanzado:** se puede deshabilitar dropzone (`disabled`) o mostrar copy aclaratorio.

### React

#### Importación
```jsx
import Uploader from '@despegar/eva-ui/Uploader';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `files` | array<{ id: string, name: string, size?: string, status?: 'default' \| 'uploading' \| 'success' \| 'error', progress?: number, errorMessage?: string }> | `[]` | Lista de archivos a renderizar. |
| `accept` | string | `''` | Extensiones aceptadas (pasadas al input). |
| `multiple` | bool | `true` | Permite seleccionar múltiples archivos. |
| `maxFiles` | number | `null` | Límite de archivos; puede deshabilitar la dropzone. |
| `disabled` | bool | `false` | Deshabilita interacción del dropzone. |
| `onSelect` | func(files: FileList) | `undefined` | Handler al seleccionar/soltar archivos. |
| `onRemove` | func(id: string) | `undefined` | Remueve archivo por id. |
| `onRetry` | func(id: string) | `undefined` | Reintenta archivo en error. |
| `dropzoneText` | node | Default copy | Texto del área punteada. |
| `helpText` | node | `null` | Copy secundario (límite, formatos). |
| `className` | string | `''` | Clases extra. |

#### Uso Básico
```jsx
const initial = [];

function Example() {
  const [files, setFiles] = useState(initial);

  const handleSelect = (fileList) => {
    const next = Array.from(fileList).map((file) => ({
      id: file.name,
      name: file.name,
      size: `${(file.size / 1024 / 1024).toFixed(1)} MB`,
      status: 'uploading',
      progress: 0,
    }));
    setFiles((prev) => [...prev, ...next]);
    // disparar upload async
  };

  return (
    <Uploader
      accept=".pdf,.jpg,.png"
      files={files}
      onSelect={handleSelect}
      onRemove={(id) => setFiles((prev) => prev.filter((f) => f.id !== id))}
      onRetry={(id) => retryUpload(id)}
      helpText="Máx. 5 archivos · 5 MB c/u"
    />
  );
}
```

#### Límite de archivos
```jsx
<Uploader
  maxFiles={3}
  files={files}
  disabled={files.length >= 3}
  helpText="Hasta 3 archivos (PDF, JPG)"
  onSelect={handleSelect}
  onRemove={handleRemove}
/>
```

#### Notas
- Internamente usa `UploadItem` para cada entrada; pasa `status`, `progress`, `errorMessage` y handlers.
- `onSelect` recibe los archivos del input/drag; gestionar validaciones de peso/formatos en el handler.
- Controlar `disabled` y `maxFiles` para evitar selecciones extra.
- `dropzoneText` y `helpText` aceptan nodos para personalizar copy e íconos.

---

## Validation Inline

### HTML

#### Descripción
Mensaje de validación pequeño que se muestra junto a un campo (debajo o alineado a la derecha). Incluye ícono de estado y texto breve.

#### Estructura HTML
```html
<div class="eva-3-validation-inline -error [clases-adicionales]" role="alert">
  <i class="eva-3-icon-warning"></i>
  <span>Ingresá un correo válido.</span>
</div>
```

- Clase base: `eva-3-validation-inline`.
- Modificadores: `-success`, `-error`, `-warning`, `-info` (colores e ícono).
- Incluye ícono (opcional) y texto.
- Usar `role="alert"` para mensajes de error; `aria-live="polite"` si se actualiza dinámicamente.

#### Variantes / Estados
- **Success (`-success`):** Ícono check, texto en verde (ej. “Campo validado”).
- **Error (`-error`):** Ícono warning, texto en rojo (por defecto).
- **Warning (`-warning`):** Ícono info/warning, texto en amarillo.
- **Info (`-info`):** Mensaje informativo en neutral/azul suave.

### React

#### Importación
```jsx
import ValidationInline from '@despegar/eva-ui/ValidationInline';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `type` | 'success' \| 'error' \| 'warning' \| 'info' | 'error' | Define color e ícono. |
| `message` | node | `''` | Texto del mensaje. |
| `showIcon` | bool | `true` | Muestra/oculta ícono. |
| `icon` | string | auto | Ícono custom (reemplaza el default por `type`). |
| `className` | string | `''` | Clases adicionales. |
| `ariaLive` | 'off' \| 'polite' \| 'assertive' | 'polite' | Canal de anuncio para lectores de pantalla. |

#### Uso Básico
```jsx
<ValidationInline message="Ingresá un correo válido" />
```

#### Success
```jsx
<ValidationInline type="success" message="Correo disponible" />
```

#### Sin Ícono
```jsx
<ValidationInline type="warning" showIcon={false} message="Formato poco usual" />
```

#### Notas
- Renderiza un contenedor inline con el ícono a la izquierda y texto alineado verticalmente.
- Ajusta colores e ícono según `type`. Para un ícono personalizado, pasa `icon="lock"` u otro valor.
- Define `ariaLive="assertive"` solo cuando el mensaje requiere atención inmediata.

---

## View More

### HTML

#### Descripción
Contenedor que recorta texto largo y muestra un disparador “Ver más / Ver menos” para expandirlo. Útil en descripciones largas, políticas o reseñas.

#### Estructura HTML
```html
<div class="eva-3-view-more [ -expanded ] [clases-adicionales]">
  <div class="view-more-content">
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent feugiat eros sit amet eros egestas...
    </p>
  </div>

  <div class="view-more-shadow"></div>

  <button class="eva-3-link view-more-toggle" aria-expanded="false">
    Ver más
    <i class="eva-3-icon-arrow-bold-down"></i>
  </button>
</div>
```

- Clase base: `eva-3-view-more`.
- `view-more-content`: bloque con `max-height` y `overflow: hidden` para colapsar.
- `view-more-shadow`: gradiente inferior que indica contenido truncado (se oculta en `-expanded`).
- `view-more-toggle`: botón/link para cambiar estado; usa `aria-expanded`.
- Modificador `-expanded`: remueve `max-height`/shadow y cambia texto a “Ver menos”.

#### Variantes / Estados
- **Colapsado (default):** contenido truncado, shadow visible, botón “Ver más”.
- **Expandido (`-expanded`):** contenido completo, sin shadow, botón “Ver menos” y flecha invertida.

### React

#### Importación
```jsx
import ViewMore from '@despegar/eva-ui/ViewMore';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `children` | node | `null` | Contenido a truncar/expandir. |
| `maxHeight` | number | `120` | Alto (px) del estado colapsado. |
| `expanded` | bool | `false` | Controlado: estado expandido. |
| `defaultExpanded` | bool | `false` | No controlado: estado inicial. |
| `moreLabel` | string | 'Ver más' | Copy colapsado. |
| `lessLabel` | string | 'Ver menos' | Copy expandido. |
| `onToggle` | func(expanded: bool) | `undefined` | Notifica cambio de estado. |
| `className` | string | `''` | Clases extra. |
| `shadow` | bool | `true` | Muestra gradiente en colapsado. |

#### Uso Básico (no controlado)
```jsx
<ViewMore maxHeight={96}>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse lectus tortor, dignissim sit amet.
  </p>
</ViewMore>
```

#### Modo Controlado
```jsx
function ControlledViewMore({ text }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <ViewMore
      expanded={expanded}
      onToggle={setExpanded}
      moreLabel="Ver más"
      lessLabel="Ver menos"
    >
      <p>{text}</p>
    </ViewMore>
  );
}
```

#### Notas
- Cambia `aria-expanded` en el botón interno según el estado.
- `shadow={false}` elimina el gradiente para layouts sin overlay.
- Si se usa en layouts estrechos, preferir un `maxHeight` menor (3-4 líneas).

---

## Wizard

### HTML

#### Descripción
Encabezado de pasos para flujos guiados. Muestra pasos numerados o con check, conexión entre ellos y estado actual/completado.

#### Estructura HTML
```html
<ol class="eva-3-wizard [ -compact ] [clases-adicionales]" role="list">
  <li class="wizard-step -completed">
    <div class="wizard-bullet">
      <i class="eva-3-icon-check"></i>
    </div>
    <div class="wizard-text">
      <span class="wizard-title">Datos personales</span>
      <span class="wizard-subtitle">Completado</span>
    </div>
  </li>

  <li class="wizard-connector"></li>

  <li class="wizard-step -active" aria-current="step">
    <div class="wizard-bullet">2</div>
    <div class="wizard-text">
      <span class="wizard-title">Documentos</span>
      <span class="wizard-subtitle">En progreso</span>
    </div>
  </li>

  <li class="wizard-connector"></li>

  <li class="wizard-step -disabled">
    <div class="wizard-bullet">3</div>
    <div class="wizard-text">
      <span class="wizard-title">Confirmación</span>
    </div>
  </li>
</ol>
```

- Clase base: `eva-3-wizard` (usa `<ol>` o `<ul>`).
- `wizard-step`: item de paso; modificadores `-completed`, `-active`, `-disabled`.
- `wizard-bullet`: círculo con número o ícono check.
- `wizard-text`: contenedor para título y subtítulo opcional.
- `wizard-connector`: línea entre pasos (puede usar pseudo-elementos en SCSS en lugar de nodos).

#### Variantes / Estados
- **Active (`-active`):** resalta bullet y texto, marca `aria-current="step"`.
- **Completed (`-completed`):** bullet con check, color de éxito.
- **Disabled (`-disabled`):** estilos atenuados, sin interacción.
- **Compact (`-compact`):** reduce paddings y oculta subtítulos para mobile.

### React

#### Importación
```jsx
import Wizard from '@despegar/eva-ui/Wizard';
```

#### Props
| Prop | Tipo | Default | Descripción |
|------|------|---------|-------------|
| `steps` | array<{ id: string, title: string, subtitle?: string, status?: 'completed' \| 'active' \| 'disabled' \| 'pending' }> | `[]` | Pasos a renderizar. |
| `activeStep` | string | `''` | `id` del paso activo (modo controlado). |
| `defaultActiveStep` | string | primer paso | Paso activo inicial (no controlado). |
| `compact` | bool | `false` | Variante compacta (mobile). |
| `onChange` | func(id: string) | `undefined` | Se dispara al clickear un paso (si no está disabled). |
| `className` | string | `''` | Clases extra. |

#### Uso Básico
```jsx
const steps = [
  { id: 'data', title: 'Datos', status: 'completed' },
  { id: 'docs', title: 'Documentos', subtitle: 'En progreso', status: 'active' },
  { id: 'confirm', title: 'Confirmación', status: 'pending' },
];

<Wizard steps={steps} />
```

#### Modo Controlado
```jsx
function WizardFlow() {
  const [active, setActive] = useState('data');

  const steps = [
    { id: 'data', title: 'Datos', status: active === 'data' ? 'active' : 'completed' },
    { id: 'docs', title: 'Documentos', status: active === 'docs' ? 'active' : active === 'confirm' ? 'completed' : 'pending' },
    { id: 'confirm', title: 'Confirmación', status: active === 'confirm' ? 'active' : 'pending' },
  ];

  return <Wizard steps={steps} activeStep={active} onChange={setActive} />;
}
```

#### Notas
- Usa `status` para controlar colores y bullet (check para `completed`, número para el resto).
- `pending` se renderiza como estado neutro (igual a default). `disabled` bloquea interacción.
- Si se usa en mobile, `compact` reduce subtítulos y espaciado; puede colocarse dentro de un contenedor scroll.
- Incluye `aria-current="step"` en el paso activo automáticamente.

---
