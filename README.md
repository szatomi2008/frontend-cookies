# Cookie Manager

1. A `CookieManager` komponens a böngésző sütijeit hozza létre, listázza, módosítja és törli.
2. Szerver oldali szimuláció `Map()` segítségével (`server/mapStore.js`).
3. A sessionök tárolása MySQL táblában (`server/dbStore.js`, `schema.sql`).

## Futtatás

```bash
pnpm install
pnpm dev
```

Másik terminálban a szerver:

```bash
pnpm api:map
```

vagy adatbázissal:

```bash
docker compose up -d
pnpm api
```
