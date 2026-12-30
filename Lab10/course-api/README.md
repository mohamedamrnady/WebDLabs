# Lab 10 – Docker, CI/CD & Deployment

Dockerized version of the Lab 9 course management API, with MongoDB via Docker Compose, a health test and a GitHub Actions CI workflow.

```
course-api/
├── app.js
├── server.js
├── app.test.js
├── Dockerfile
├── compose.yaml
├── .dockerignore
├── .env.example
├── routes/
│   └── courseRouter.js
├── models/
│   └── Course.js
└── package.json
```

## Environment variables

| Variable     | Default                                  | Notes                                   |
| ------------ | ---------------------------------------- | --------------------------------------- |
| `PORT`       | `5000`                                   | Railway injects this at runtime         |
| `MONGO_URI`  | `mongodb://127.0.0.1:27017/course-api`   | MongoDB connection string               |
| `CLIENT_URL` | *(unset)*                                | Optional CORS origin for the frontend   |

Copy `.env.example` to `.env` for local Docker runs. Never commit `.env`.

## Run with Docker

```bash
# 1. build the image
docker build -t course-api .

# 2. run MongoDB locally (or use Compose below)
docker run -d --name course-api-mongo -p 27017:27017 mongo:7

# 3. run the container
docker run -p 5000:5000 --env-file .env course-api
```

Inside a container `localhost` is the container itself. `.env.example` uses
`host.docker.internal` so the container can reach MongoDB on your laptop.

## Run with Docker Compose

```bash
docker compose up --build
```

This starts the backend on `http://localhost:5000` and MongoDB with a
persistent volume named `mongo-data`.

## Run locally

```bash
npm install
npm start
```

## Tests

```bash
npm test
```

`app.test.js` checks `GET /api/health` with Jest and Supertest. `app.js`
exports the Express app without calling `listen()`, so tests do not need a
running server or database.

## Endpoints

| Method | Route          | Description        |
| ------ | -------------- | ------------------ |
| GET    | `/api/health`  | health check       |
| GET    | `/courses`     | list all courses   |
| GET    | `/courses/:id` | get one course     |
| POST   | `/courses`     | create a course    |
| PUT    | `/courses/:id` | update a course    |
| DELETE | `/courses/:id` | delete a course    |

## Test with sample data

```bash
# create
curl -X POST http://localhost:5000/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"Complete Web Development Bootcamp","description":"HTML, CSS, JavaScript, React and Node from scratch","instructor":"Angela Yu","price":99.99,"category":"Web Development"}'

curl -X POST http://localhost:5000/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"UI/UX Design Fundamentals","description":"Design thinking, wireframes and Figma","instructor":"Sarah Lee","price":49.5,"category":"Design","enrolledStudents":120}'

# read
curl http://localhost:5000/courses
curl http://localhost:5000/courses/<id>

# update
curl -X PUT http://localhost:5000/courses/<id> \
  -H "Content-Type: application/json" \
  -d '{"price":39.99,"enrolledStudents":15}'

# delete
curl -X DELETE http://localhost:5000/courses/<id>
```

## Responses

- `201` course created
- `200` read/update/delete success
- `400` validation error or invalid id
- `404` course not found
- `500` server error

## CI/CD

`.github/workflows/ci.yml` runs on every push and pull request to `main` or `master`:

1. `npm ci`
2. `npm test`
3. `docker build`

Enable **Wait for CI** on the Railway service so deployments are skipped when
the workflow fails.

## Deploy on Railway

1. Push this repo to GitHub.
2. Create a Railway project from the repo and set the service Root Directory
   to `Lab10/course-api` (Railway picks up the `Dockerfile`).
3. Add a MongoDB database service, then set `MONGO_URI` on the backend to
   `${{MongoDB.MONGO_URL}}`.
4. Under Settings → Networking, click **Generate Domain**.
5. Open `https://<your-domain>.up.railway.app/api/health` — it should return
   `{"status":"ok"}`.
6. Optional frontend service: add a second Railway service from the same repo
   with Root Directory `Lab8`, set `VITE_API_URL` to the backend URL before it
   builds, generate a domain and set `CLIENT_URL` on the backend.

### Known issues

- Railway skips the deploy when CI fails; the Actions tab shows a red run.
- Use `process.env.PORT` and host `0.0.0.0` so Railway can route traffic.
