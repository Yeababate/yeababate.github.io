{
  "title": "Literary Lions Forum",
  "role": "Team project · Backend",
  "description": "A Go and SQLite forum for book discussions, comments, reactions, and full-text search. My contribution focused on the backend.",
  "summary": "A Go and SQLite forum for book discussions, comments, reactions, and full-text search. My contribution focused on the backend.",
  "weight": 2,
  "technologies": [
    "Go",
    "SQLite",
    "HTML / CSS",
    "JavaScript"
  ],
  "source": "https://github.com/Yeababate/forum",
  "category": "02 / FULL-STACK WEB",
  "tags": [
    "Go",
    "SQLite"
  ],
  "preview": "images/projects/literary-lions.webp",
  "preview_alt": "Literary Lions forum showing book categories and community discussions.",
  "preview_width": 1600,
  "preview_height": 848
}

## My contribution

My work focused primarily on the backend of this team project. The application uses Go and SQLite, structured into separate layers for HTTP handlers, services, repositories, middleware, and database access.

The backend supports discussions, authentication, and community interactions, while server-rendered HTML templates provide the interface.

## What it does

Readers can create and edit posts, browse literary categories, comment and reply, react to discussions, and search conversations using SQLite FTS5.

## Under the hood

Go’s standard library handles routing and server-rendered templates, backed by SQLite with clean separation between HTTP handlers, business logic, and persistence.
