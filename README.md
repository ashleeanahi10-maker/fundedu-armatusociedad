# FundEdu — Tutorial del taller

Mini-tutorial interactivo en React + Vite: cartas con instrucciones y botón "Siguiente", listo para proyectar antes de un taller.

## Cómo correrlo (git bash)

```bash
cd fundedu-tutorial
npm install
npm run dev
```

Abre el link que muestra la terminal (normalmente `http://localhost:5173`).

## Cómo editar el contenido

Todo el texto de las cartas está en `src/App.jsx`, en el arreglo `STEPS` (arriba del componente). Cada carta tiene:

```js
{
  icon: 'dice',       // cards | target | group | dice | flag | trophy
  title: 'Título corto',
  body: 'Texto de máximo 2 líneas, directo, sin relleno.',
}
```

Agrega o quita objetos del arreglo para ajustar cuántas cartas tiene el tutorial — el contador, los puntos de progreso y los colores se ajustan solos.

## Identidad visual usada

- Colores oficiales (Manual de Marketing FundEdu, sección 3.1): `#0396A6 · #0AA6A6 · #2EA684 · #5ABF69 · #83D95B`
- Tipografías: Montserrat (títulos) + Poppins (texto), cargadas desde Google Fonts en `index.html`
- Sin librerías extra: solo React y CSS plano, para mantenerlo ligero y sin dependencias de pago