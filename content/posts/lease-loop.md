{
  "title": "Lease Loop",
  "role": "Hackathon · Team project",
  "description": "A team leasing app built during the Northfina × Hive Helsinki hackathon. I contributed to the quotes, contract pricing, and invoicing flow.",
  "summary": "A team leasing app built during the Northfina × Hive Helsinki hackathon. I contributed to the quotes, contract pricing, and invoicing flow.",
  "weight": 5,
  "technologies": [
    "TypeScript",
    "Next.js",
    "Prisma",
    "SQLite"
  ],
  "source": "https://github.com/Yeababate/northfina-lease-loop",
  "category": "05 / HACKATHON · TEAM PROJECT",
  "tags": [
    "TypeScript",
    "Next.js",
    "SQLite"
  ],
  "preview": "images/projects/lease-loop.webp",
  "preview_alt": "Lease Loop catalogue showing item filters and leasing options.",
  "preview_width": 1600,
  "preview_height": 848
}

## My contribution

Lease Loop was a team project built during the Northfina × Hive Helsinki hackathon. I helped work on the quotes, pricing, and invoicing flow—saving initial quotes, checking totals at signing, and tracking agreed rent, buyout, and discounts.

A key concern in this part of the system is keeping the agreed monthly net rent consistent while clearly explaining changes in invoice totals caused by VAT.

## What it does

Renters browse items, adjust the lease term and down payment, review a quote, and sign a contract. The application generates monthly invoices and supports buying, returning, or passing an item on at the end of a lease.

## Under the hood

TypeScript and Next.js power the application, with Prisma and SQLite for persistence. Domain functions handle pricing and invoice calculations, while the server layer stores quotes, contracts, and invoices with audit entries.
