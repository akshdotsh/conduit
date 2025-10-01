# Optum MERN App

Minimal MERN stack implementing articles with view count, categories, and recommendations.

## Backend

- Path: `optum/server`
- Env: create `.env` with `MONGO_URI` and optional `PORT` (see defaults in code).
- Commands:

```
cd optum/server
npm i
npm run seed
npm run dev
```

API base: `http://localhost:4000/api`

Key endpoints:
- `GET /articles?category=&tag=&q=` list
- `POST /articles` create
- `GET /articles/:slug` get
- `PUT /articles/:slug` update
- `DELETE /articles/:slug` delete
- `POST /articles/:slug/viewed` increment view count
- `GET /articles/:slug/recommendations` recommendations
- `GET /categories` list

## Frontend

- Path: `optum/client`
- Commands:

```
cd optum/client
npm i
npm run dev
```

The dev server proxies `/api` to the backend on port 4000.

## Notes
- Uses MongoDB with Mongoose; seed adds a few categories and articles.
- Frontend includes list, detail (increments view count), create with category dropdown, and recommendations.

