# ⚽ Fútbol Analytica — Live Football Dashboard

Dashboard web que muestra los partidos de fútbol del día en vivo, con estado (programado / en vivo / finalizado) y un buscador para filtrar por liga o país. Es una página estática, sin backend: todo corre en el navegador.

## Demo

Abre `index.html` en tu navegador (o sírvelo con cualquier servidor estático). Al cargar, pide los partidos de hoy a la API y los muestra en tarjetas, actualizables en tiempo real mediante el buscador.

## Características

- **Tarjetas por partido:** liga, país, equipos, marcador y estado (`Programado`, `EN VIVO` o `Finalizado`), cada uno con su propio color/badge.
- **Buscador en vivo:** filtra las tarjetas por nombre de liga o país a medida que escribes, sin recargar la página.
- **Fecha actual** mostrada en el header, en español (`es-CL`).
- **Manejo de errores:** si la API falla o la clave no es válida, se muestra un mensaje en pantalla en vez de dejar la página en blanco.

## Estructura del proyecto

| Archivo | Descripción |
|---|---|
| `index.html` | Estructura de la página. Usa Tailwind CSS vía CDN (`@tailwindcss/browser`) para los estilos. |
| `app.js` | Lógica principal: hace el fetch a la API de fútbol, renderiza las tarjetas de partidos y maneja el filtro del buscador. |
| `prueba_api.js` | Script de prueba para correr con Node, pensado para verificar que la API Key funciona (imprime los partidos del día por consola) antes de usarla en el dashboard. |

## Tecnologías

- HTML + [Tailwind CSS](https://tailwindcss.com/) (cargado desde CDN, sin build step).
- JavaScript vanilla (sin frameworks).
- [apifootball.com](https://apifootball.com/) como fuente de datos de partidos en vivo.

## Cómo usarlo

### 1. Obtener una API Key

Regístrate gratis en [apifootball.com](https://apifootball.com/) y copia tu API Key desde el panel.

### 2. Configurar la clave

Reemplaza el valor de `API_KEY` en **`app.js`** (y en `prueba_api.js` si quieres probar la conexión por consola):

```js
const API_KEY = 'TU_API_KEY_AQUI';
```

### 3. (Opcional) Probar la conexión antes de abrir el dashboard

```bash
node prueba_api.js
```

Esto imprime en la terminal los partidos del día y, si algo falla, un mensaje indicando si la clave es inválida o la cuenta aún no está verificada (error 403).

### 4. Abrir el dashboard

Simplemente abre `index.html` en tu navegador. También puedes servirlo con un servidor estático, por ejemplo:

```bash
npx serve .
```

## ⚠️ Nota de seguridad

La API Key está escrita directamente en el código fuente (`app.js` y `prueba_api.js`), lo que significa que queda expuesta públicamente en este repositorio. Si vas a reutilizar o compartir este proyecto:

1. **Revoca/regenera la clave actual** desde tu panel de apifootball.com.
2. No vuelvas a subir la clave real al repositorio. Si más adelante agregas un backend, pásala como variable de entorno; si se queda como proyecto 100% estático, al menos evita subir tu clave personal a un repo público (usa un placeholder como el de arriba).

## Limitaciones conocidas

- El plan gratuito de apifootball.com limita qué ligas y qué volumen de datos se pueden consultar; en ese plan pueden no aparecer todas las ligas o partidos.
- No hay backend ni caché: cada carga de la página vuelve a consultar la API directamente desde el navegador.
- El botón "Ver Análisis Estadístico" en cada tarjeta es solo visual por ahora, sin funcionalidad implementada.
