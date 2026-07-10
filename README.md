# Productos-virales-en-Amazon-y-tiktok
Enseña productos virales y en tendencia

Sitio web estático que muestra productos virales y en tendencia de Amazon y TikTok, con filtros por fuente y un formulario de newsletter.

## Estructura
- `index.html` — página principal
- `css/style.css` — estilos
- `js/script.js` — datos de productos (placeholder) y lógica de filtros/newsletter

## Uso local
Abre `index.html` directamente en el navegador, o sirve la carpeta con cualquier servidor estático, por ejemplo:

```bash
python3 -m http.server 8000
```

Luego visita `http://localhost:8000`.

## Próximos pasos
Los productos actuales son de ejemplo (placeholder). Reemplaza el array `products` en `js/script.js` con datos reales (nombre, precio, enlace, imagen) de Amazon y TikTok.

## Enlaces de afiliados de Amazon
El ID de afiliados (`ivonafiliados-21`) está configurado en `AMAZON_AFFILIATE_TAG` en `js/script.js`. Los productos de Amazon usan la función `amazonLink(asin)` para generar el enlace con el tag de afiliado incluido. Al añadir productos reales, reemplaza los ASIN de ejemplo (`B0EXAMPLE1`, etc.) por el ASIN real de cada producto.

