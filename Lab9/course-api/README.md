# Lab 9 – Course Management API

Udemy-style REST API built with Express.js, Mongoose and Express Router.

```
course-api/
├── server.js
├── routes/
│   └── courseRouter.js
├── models/
│   └── Course.js
└── package.json
```

## Course schema

| Field              | Type   | Notes                      |
| ------------------ | ------ | -------------------------- |
| `title`            | String | required                   |
| `description`      | String | required                   |
| `instructor`       | String | required                   |
| `price`            | Number | required, min 0            |
| `category`         | String | required (e.g. Web Development, Design, Marketing) |
| `enrolledStudents` | Number | default `0`                |

## Run

```bash
# 1. start MongoDB (Docker)
docker run -d --name course-api-mongo -p 27017:27017 mongo:7

# 2. install and run the API
cd course-api
npm install
npm start
```

Server: `http://localhost:3000`
Database: `mongodb://127.0.0.1:27017/course-api`
Override with the `PORT` and `MONGODB_URI` environment variables.

## Endpoints

| Method | Route          | Description        |
| ------ | -------------- | ------------------ |
| GET    | `/courses`     | list all courses   |
| GET    | `/courses/:id` | get one course     |
| POST   | `/courses`     | create a course    |
| PUT    | `/courses/:id` | update a course    |
| DELETE | `/courses/:id` | delete a course    |

## Test with sample data

```bash
# create
curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"Complete Web Development Bootcamp","description":"HTML, CSS, JavaScript, React and Node from scratch","instructor":"Angela Yu","price":99.99,"category":"Web Development"}'

curl -X POST http://localhost:3000/courses \
  -H "Content-Type: application/json" \
  -d '{"title":"UI/UX Design Fundamentals","description":"Design thinking, wireframes and Figma","instructor":"Sarah Lee","price":49.5,"category":"Design","enrolledStudents":120}'

# read
curl http://localhost:3000/courses
curl http://localhost:3000/courses/<id>

# update
curl -X PUT http://localhost:3000/courses/<id> \
  -H "Content-Type: application/json" \
  -d '{"price":39.99,"enrolledStudents":15}'

# delete
curl -X DELETE http://localhost:3000/courses/<id>
```

## Responses

- `201` course created
- `200` read/update/delete success
- `400` validation error or invalid id
- `404` course not found
- `500` server error
