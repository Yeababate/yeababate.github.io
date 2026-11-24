{
  "title": "Lease Loop",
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
  "preview": "images/projects/lease-loop.png",
  "preview_alt": "Lease Loop catalogue showing item filters and leasing options.",
  "preview_width": 3839,
  "preview_height": 2028
}

A leasing app built for the Northfina × Hive Helsinki hackathon. My focus was the Money Core: saved quotes, agreed contract pricing, and invoices that explain VAT changes.

## My contribution

Lease Loop was a team project for the Northfina × Hive Helsinki hackathon. I contributed specifically to the Money Core: saving the original quote, checking the final price at signing, and recording the agreed rent, buyout, and dealer discount.

A key concern in this part of the system is keeping the agreed monthly net rent consistent while explaining changes in invoice totals caused by VAT.

## What it does

Renters browse items, adjust the lease term and down payment, review a quote, and sign a contract. The application generates monthly invoices and supports buying, returning, or passing an item on at the end of a lease.

## Under the hood

TypeScript and Next.js power the application, with Prisma and SQLite for persistence. Domain functions handle pricing and invoice calculations, while the server layer stores quotes, contracts, and invoices with audit entries.

[View source on GitHub](https://github.com/Yeababate/northfina-lease-loop)
