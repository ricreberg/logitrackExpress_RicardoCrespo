# LogiTrack Express

Terminal de recepción, inspección y clasificación de paquetes para la Actividad Individual 2 de Desarrollo de Interfaces.

Proyecto nuevo generado con la plantilla en blanco de Ionic CLI. La aplicación usa Ionic 8, React 18, TypeScript estricto y Vite.

## Ejecución local

```bash
npm ci
npm run dev
```

`npm run build` comprueba los tipos y genera la versión de producción en `dist/`. `npm run lint` revisa el código, `npm run test:unit` ejecuta las pruebas de componentes y `npm run test:e2e` recorre la app en Chrome emulando un Pixel 7.

## Estructura

- `src/models/` define los datos de cada paquete y el evento de cambio de estado.
- `src/services/` contiene los paquetes de prueba y la actualización inmutable.
- `src/hooks/` gestiona el estado de React.
- `src/components/` contiene `PackageCard`, la fila reutilizable que recibe el paquete por props y avisa al padre con `onStatusChange`.
- `src/pages/` presenta el listado de paquetes.

## Despliegue local con Docker

```bash
docker compose up -d --build web
```

La imagen compila la app con Node 24 y la sirve con Nginx en <http://localhost:8088>.

## AWS Emulator

```bash
npm run build
docker compose up -d --build --wait aws-emulator aws-web
docker compose run --rm aws-deploy
```

Usa el emulador oficial de AWS. La imagen se construye desde `docker/aws-emulator/` porque AWS no publica una ya hecha. `scripts/deploy-s3.sh` crea el bucket `logitrack-express`, permite su lectura pública, lo configura como web estática y sube `dist/`. La app queda en <http://localhost:8089> a través de un proxy Nginx, ya que el emulador solo habla HTTPS con un certificado propio. Los datos se pierden al parar el emulador.

## CI/CD con GitHub Actions

`.github/workflows/ci.yml` se ejecuta en cada push a `main` y en cada pull request:

1. **quality**: `npm ci`, lint, pruebas unitarias, build y pruebas e2e.
2. **docker**: construye la imagen y comprueba que Nginx sirve la app.
3. **deploy-aws-emulator**: levanta AWS Emulator, publica `dist/` en S3 y comprueba la web.

## Vercel

`vercel.json` indica el build (`npm run build`), la carpeta `dist` y la reescritura de rutas a `index.html`.
