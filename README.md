# Animal Picture App

A small PoC where you pick an animal type and a quantity, the backend downloads that many images from a public API (cats, dogs, or bears), saves them to disk, and stores a record in MongoDB. There's a button to show the latest image that was downloaded.

![Demo](demo.gif)

## Structure

```
.
├── backend/           Express + TypeScript + Mongoose
│   └── src/
│       ├── api/       
│       ├── services/  
│       ├── dal/       
│       ├── errors/    
│       ├── constants/ 
│       └── config.ts  
├── frontend/          Angular + Material + Bootstrap utilities
│   └── src/app/
│       ├── download-form/   
│       └── latest-image/    
└── docker-compose.yml backend + mongo + frontend (nginx)
```

## Running each project separately

You'll need Node 22+ and a MongoDB running on `localhost:27017` (or set `MONGO_URI`).

**Backend**

The backend won't start without a Mongo it can connect to — `mongoose.connect()` fails and the process exits. If you don't want to install Mongo locally, spin up just the Mongo service from the compose file:

```sh
docker compose up -d mongo
```

That gives you Mongo on `localhost:27017` and you can ignore the rest of the stack. Then:

```sh
cd backend
npm install
npm run dev          # tsx watch on port 3000
```

Env vars (all optional, defaults in [backend/src/config.ts](backend/src/config.ts)):

- `PORT` — default `3000`
- `MONGO_URI` — default `mongodb://localhost:27017/camunda`
- `UPLOAD_DIR` — where downloaded images land, default `./uploads`
- `CORS_ORIGIN` — default `http://localhost:4200`

**Frontend**

```sh
cd frontend
npm install
npm start            # ng serve on port 4200
```

Backend URL is read from [frontend/src/environments/](frontend/src/environments/) — dev points to `http://localhost:3000`.

## Running everything with Docker Compose

Tested with Docker `29.2.1` and Docker Compose `v5.0.2`. Anything reasonably recent should work.

```sh
docker compose up --build
```

That spins up:

- `mongo` on `:27017`
- `backend` on `:3000` (talks to `mongo` over the compose network)
- `frontend` on `:4200` (nginx serving the built Angular app)

Open `http://localhost:4200` and you're good.

## Why save files to disk?

Storing image blobs in MongoDB felt like a bad idea — bloats the DB, slow to serve, no easy CDN story. So the files go to disk and only the metadata (type, url, timestamp) is in Mongo. In a real-world project I'd skip the local disk too and push the files to a file server or a managed service like AWS S3, then store the S3 key in Mongo instead of a local path.

## Endpoints

- `POST /api/save` — body `{ type: 'CAT' | 'DOG' | 'BEAR', quantity: number }` → `{ saved: string[], failed: { index, reason }[] }`
- `GET  /api/latest` — → `{ url: string }` or 404 if nothing's been downloaded yet
- `GET  /files/<filename>` — serves the saved image files
- `GET  /ready` — health check, returns 200 once the server is up. Handy for docker/k8s probes.
