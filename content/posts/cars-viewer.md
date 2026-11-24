{
  "title": "Cars Viewer",
  "description": "A Go web application for browsing a car catalogue, searching and filtering vehicles, viewing details, and comparing two cars side by side.",
  "summary": "A server-rendered car catalogue with search, filters, detailed pages, and side-by-side comparison.",
  "weight": 4,
  "technologies": [
    "Go",
    "HTML",
    "CSS",
    "Node.js",
    "Express"
  ],
  "source": "https://github.com/Yeababate/viewer",
  "category": "04 / WEB DEVELOPMENT",
  "tags": [
    "Go",
    "Web"
  ],
  "preview": "images/projects/cars-viewer.png",
  "preview_alt": "Cars Viewer catalogue with search, manufacturer and year filters, and car selection for comparison.",
  "preview_width": 936,
  "preview_height": 1044
}

A web application for exploring a car catalogue and comparing vehicles. Visitors can search by name or year, narrow the results with filters, and open individual car pages.

## What it does

- Searches cars and filters by manufacturer, category, and year.
- Splits results into pages for easier browsing.
- Shows dedicated detail pages for individual vehicles.
- Compares two selected cars side by side.
- Displays friendly error pages for invalid car IDs and missing routes.

## Under the hood

The viewer uses Go’s `net/http` and `html/template` to handle requests and render HTML pages styled with CSS. It fetches car models, manufacturers, and categories from a separate Node.js/Express API, then applies search, filtering, and pagination in the Go application.

[View source on GitHub](https://github.com/Yeababate/viewer)
