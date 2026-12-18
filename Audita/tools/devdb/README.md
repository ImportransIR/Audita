# Base de datos local de desarrollo

Base PostgreSQL 17 (la misma versión de Neon) que corre solo en tu equipo. Sirve para probar cambios sin tocar los datos reales. No se despliega: Render solo usa `Audita/backend`.

## Primera vez

```bash
cd Audita/tools/devdb
npm install
npm start                      # deja esta terminal abierta (Ctrl+C la apaga)
```

En otra terminal:

```bash
cd Audita/backend
npx prisma migrate deploy      # crea las tablas con todas las migraciones
cd ../tools/devdb
npm run copiar-prod            # copia los datos de producción (solo lectura)
```

## Configuración en `backend/.env`

```
DATABASE_URL=postgresql://audita:audita_dev@localhost:54330/audita_dev
PROD_DATABASE_URL=<cadena de conexión de Neon>
```

- `DATABASE_URL`: la base que usa el backend. En desarrollo apunta a la local.
- `PROD_DATABASE_URL`: solo la usa `copiar-prod`, que abre producción en modo solo lectura.

## Notas

- `copiar-prod` borra los datos locales y los reemplaza por una copia fresca de producción.
- Los datos quedan en `tools/devdb/data/`, que git ignora. Contienen información real de clientes: no los compartas.
- Para crear una migración nueva: `cd backend && npx prisma migrate dev --name <nombre>`. Corre contra la base local.
