# LogiTrack Express

Terminal de recepción, inspección y clasificación de paquetes para la Actividad Individual 2 de Desarrollo de Interfaces.

Proyecto nuevo generado con la plantilla en blanco de Ionic CLI. La aplicación usa Ionic 8, React 18, TypeScript estricto y Vite.

## Ejecución local

```bash
npm ci
npm run dev
```

`npm run build` comprueba los tipos y genera la versión de producción en `dist/`. `npm run lint` revisa el código y `npm run test:unit` ejecuta la prueba de la pantalla inicial.

## Estructura

- `src/models/` define los datos de cada paquete y el evento de cambio de estado.
- `src/services/` contiene los paquetes de prueba y la actualización inmutable.
- `src/hooks/` gestiona el estado de React.
- `src/pages/` presenta el listado de paquetes.
