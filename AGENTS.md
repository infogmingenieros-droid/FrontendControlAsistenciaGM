# AGENTS.md

## Proyecto

Frontend en React + Vite + Tailwind CSS v4. Aplicación interna de control de asistencias; no requiere SEO.

## Arquetipo de diseño

- Minimalista, limpio y moderno, inspirado en SaaS como Vercel, Resend, Perplexity y Gemini.
- Jerarquía por espacio, tipografía y bordes sutiles; evitar ruido visual, sombras fuertes y adornos innecesarios.
- Peso de fuente máximo `font-medium`; prohibido `font-semibold`, `font-bold` y superiores.
- Tema oscuro: superficies `bg-steel-900`/`bg-steel-950`, bordes `border-steel-800`, texto `text-steel-50`/`text-steel-100` y secundario `text-steel-400`.
- Radios contenidos (`rounded-lg`, `rounded-xl`), controles compactos y estados hover/focus discretos.
- Sin transiciones, sombras ni `duration`: estados hover directos y planos.
- Responsive por defecto: tabla en desktop y tarjetas o filas apiladas en móvil.

## Tailwind y colores

- Usar Tailwind en los componentes. Sin `.css` en componentes ni estilos inline; tokens personalizados (`bg-modal`, `accion`, `campo`) solo en `src/styles/components.css`.
- El 90% de los colores debe salir de `src/theme.css` (paleta `steel`).
- Colores de acento solo para semántica: verde (éxito/activo), rojo (peligro/error), ámbar (advertencia) y sky (énfasis).
- Prohibidos los valores arbitrarios con corchetes (`text-[13px]`, `bg-[#fff]`) y tokens complejos (`tracking-*`, `tabular-nums`).
- Usar utilidades estándar de Tailwind y tokens del tema.
- Inputs, selects, textareas y botones compartidos llevan borde y fondo sutil; los campos usan el token `campo` y los botones solo tienen variantes `primary` y `secondary`.
- Todos los inputs, selects y textareas visuales usan `Input`, `Select` o `Textarea` de `src/shared`; evitar estilos de controles en CSS local.
- Acciones de tabla: solo icono de 16 px con el token `accion`, sin borde ni fondo, hover plano.

## Arquitectura y código

- Respetar el ciclo servicio → hook → componente.
- `src/services`: peticiones HTTP y datos.
- `src/pages/<pagina>/hooks`: estado, efectos y acciones.
- `src/pages/<pagina>/components`: UI presentacional.
- La página solo orquesta su hook y sus componentes; está prohibido concentrar todo en un archivo.
- Componentes reutilizables (inputs, selects, botones, modales) viven en `src/shared`.
- Código simple, corto y eficaz; sin sobreingeniería.
- Sin comentarios en el código.
- Nombres claros y consistentes con el dominio en español.
- SEO cero: sin meta tags, `react-helmet`, atributos ARIA ni optimizaciones para buscadores.
- Única excepción: `title` solo en botones o spans para mostrar qué hacen; nada de `aria-label`.
- Mejora continua: al tocar una pantalla, migrar su CSS a Tailwind, aplicar tokens, extraer lo repetido y eliminar reglas heredadas que pisen `campo`.
- Errores de acciones o peticiones se notifican con el toaster (`react-hot-toast`); no usar `alert()`.
