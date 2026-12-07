# Integrated Business Solution (IBS)

IBS is a business-management dashboard concept that brings key business information and workflows together in one interface. The current application is a front-end prototype focused on the dashboard and sales operations.

![Integrated Business Solution dashboard](Demo%20Image/IBS.png)

## Features

- **Overview dashboard** — summary cards for revenue, customers, orders, and sales.
- **Sales pipeline** — sample pipeline value, open opportunities, and win-rate metrics.
- **Lead tracking** — sample lead and qualification metrics, including follow-ups.
- **Order tracking** — sample total, pending, and completed order metrics.
- **Invoice overview** — sample invoiced, overdue, and paid totals.
- **Responsive interface** — navigation and dashboard layouts built with Tailwind CSS.
- **Theme support** — light/dark/system theme configuration.

> **Prototype status:** The figures shown in the dashboard and sales pages are static sample data. This repository does not currently include a backend, database, authentication, or data integrations.

## Technology stack

- [Next.js](https://nextjs.org/) 13 with the App Router
- React 18 and TypeScript
- Tailwind CSS
- Radix UI-based components and Lucide icons
- `next-themes` for theme handling

## Getting started

### Prerequisites

- Node.js and npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run the configured Next.js lint command |

## Application pages

| Page | Route |
| --- | --- |
| Overview dashboard | `/` |
| Sales pipeline | `/sales/pipeline` |
| Leads | `/sales/leads` |
| Orders | `/sales/orders` |
| Invoices | `/sales/invoices` |

## Project structure

```text
app/                    App Router pages and global styles
  sales/                Sales page routes
components/
  dashboard/            Dashboard summary cards
  navigation/           Main application navigation
  providers/            Shared React providers
  sales/                Sales page content
  theme/                Theme controls
  ui/                   Reusable UI components
  user/                 User navigation
hooks/                  React hooks
lib/                    Shared utilities
Demo Image/             Project screenshot
```

## Contributing

Changes and improvements are welcome. For feature work, keep the page routes and reusable components aligned with the existing App Router and component structure.
