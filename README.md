# TaskFlow

TaskFlow is a full-stack to-do list app built with Next.js, Prisma, SQLite, and Tailwind CSS. It is designed as a focused productivity app with categories, priorities, due dates, and simple task filtering.

## Features

- Create and delete tasks
- Mark tasks complete or incomplete
- Organize tasks by category
- Filter tasks by category or priority
- Assign low, medium, or high priority
- Add optional due dates
- Separate pending and completed tasks
- Persist data locally with SQLite and Prisma

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Prisma
- SQLite

## Getting Started

Use Node.js 22 or newer.

```bash
npm install
```

Create a `.env` file in the project root:

```bash
DATABASE_URL="file:./dev.db"
```

Run the database migration and start the dev server:

```bash
npm run db:migrate
npm run dev
```

Open `http://localhost:3000` in your browser.

## Project Structure

```text
src/app/          App routes, layout, and global styles
src/actions/      Server actions for task and category operations
src/components/   Reusable UI components
src/lib/          Shared application utilities
prisma/           Database schema and migrations
```

## Database

The app uses a local SQLite database for development. The `.env` file and database files are gitignored so they stay out of the repository.

To regenerate the Prisma client after schema changes without a migration:

```bash
npm run db:generate
```

## AI-Assisted Development

This project was built with [Claude Code](https://claude.ai/code), Anthropic's agentic coding tool. It demonstrates practical use of AI tooling in a real development workflow — not just code generation, but context management through `CLAUDE.md` and `AGENTS.md` files that instruct the agent how to work with this specific codebase.

`AGENTS.md` includes a rule that tells the AI to check the installed Next.js documentation before writing code, guarding against the model relying on stale training data when APIs have changed.

## Planned Improvements

- Edit existing tasks
- Search tasks by title
- Filter by completion status
- Add task counts per category
- Clear completed tasks
- Add deployment-ready database configuration
