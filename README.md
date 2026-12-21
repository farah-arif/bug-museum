# The Bug Museum

An interactive web app that turns famous software failures into short puzzles. Read what went wrong, diagnose the cause and learn the engineering lesson behind it.

## Features

- Six real incidents, including Ariane 5, Therac-25 and the CrowdStrike outage
- Search exhibits by name, year or keyword, and filter by failure type
- Multiple-choice diagnosis with instant feedback and a lesson
- JSON API with filtering by type
- Custom 404 page

## Tech Stack

- [Next.js](https://nextjs.org) (App Router)
- React
- TypeScript
- CSS
- Local JSON as the data source

## Getting Started

Requires Node.js and npm.

```bash
git clone https://github.com/farah-arif/bug-museum.git
cd bug-museum
npm install
npm run dev
```

Open http://localhost:3000.

### Environment Variables

Create a `.env.local` file in the project root (optional):

```
CURATOR_NOTE=Welcome, visitor. Please touch the exhibits.
```

## API

| Request | Returns |
|---|---|
| `GET /api/exhibits` | All exhibits |
| `GET /api/exhibits?type=numbers` | Exhibits of one type: `numbers`, `concurrency` or `deployment` |

The response has the shape `{ "count": number, "exhibits": [...] }`.

## Project Structure

```
app/          Pages, layout and API route
components/   Gallery and Diagnose components
data/         Exhibit data (JSON)
lib/          Data helpers and student details
```

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
