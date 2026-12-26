{
  "title": "Movies API",
  "role": "Team project · Backend REST API",
  "description": "A Go REST API for movies, actors, and genres. I contributed across the project, which includes SQLite persistence, filtering, pagination, and API-key authentication.",
  "summary": "A Go REST API for movies, actors, and genres. I contributed across the project, which includes SQLite persistence, filtering, pagination, and API-key authentication.",
  "weight": 4,
  "technologies": [
    "Go",
    "REST API",
    "SQLite"
  ],
  "source": "https://github.com/Yeababate/movies-api",
  "category": "04 / BACKEND DEVELOPMENT",
  "tags": [
    "Go",
    "SQLite"
  ],
  "preview": "images/projects/movies-api.svg",
  "preview_alt": "Movies API diagram showing REST endpoints for movies, actors, and genres with API-key authentication and a sample JSON response.",
  "preview_width": 1600,
  "preview_height": 1000
}

## My contribution

I contributed across the project rather than focusing on a single component. The work spans movie, actor, and genre endpoints backed by SQLite, organized into handler, service, and repository layers.

## What it does

A REST API for managing movies, actors, genres, and their relationships. It supports CRUD operations, partial updates (`PATCH`), filtering, pagination, API-key authentication, and optional JSON seed data.

## Under the hood

Go’s standard HTTP server handles JSON requests and responses, with SQLite for persistence and clean boundaries between handlers, services, and repositories.
