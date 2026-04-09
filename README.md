# 📝 Todo REST API

A simple Todo API built with Node.js, Express, and MongoDB.
Containerized with Docker and automated with GitHub Actions CI/CD.

## 🚀 Quick Start

```bash
docker compose up --build -d
```

## 📡 API Endpoints

| Method | Endpoint      | Description     |
|--------|---------------|-----------------|
| GET    | /health       | Health check    |
| GET    | /todos        | Get all todos   |
| POST   | /todos        | Create a todo   |
| PUT    | /todos/:id    | Update a todo   |
| DELETE | /todos/:id    | Delete a todo   |

## 🧪 Run Tests

```bash
npm test
```

## 🛠️ Tech Stack

- Node.js + Express
- MongoDB + Mongoose
- Docker + Docker Compose
- Jest + Supertest
- GitHub Actions CI/CD
