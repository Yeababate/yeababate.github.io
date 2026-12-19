{
  "title": "Lease Loop",
  "role": "Hackathon · Money Core",
  "description": "A team leasing app built for the Northfina × Hive Helsinki hackathon. I contributed specifically to the Money Core: quotes, contract pricing, and invoices.",
  "summary": "A team leasing app built for the Northfina × Hive Helsinki hackathon. I contributed specifically to the Money Core: quotes, contract pricing, and invoices.",
  "weight": 1,
  "technologies": [
    "TypeScript",
    "Next.js",
    "Prisma",
    "SQLite"
  ],
  "source": "https://github.com/Yeababate/northfina-lease-loop",
  "category": "01 / HACKATHON · TEAM PROJECT",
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

Lease Loop was a team project for the Northfina × Hive Helsinki hackathon. I owned the Money Core: saving the original quote, checking the final price at signing, and recording the agreed rent, buyout, and dealer discount.

A key concern in this part of the system is keeping the agreed monthly net rent consistent while clearly explaining changes in invoice totals caused by VAT.

## What it does

Renters browse items, adjust the lease term and down payment, review a quote, and sign a contract. The application generates monthly invoices and supports buying, returning, or passing an item on at the end of a lease.

## Under the hood

TypeScript and Next.js power the application, with Prisma and SQLite for persistence. Domain functions handle pricing and invoice calculations, while the server layer stores quotes, contracts, and invoices with audit entries.
