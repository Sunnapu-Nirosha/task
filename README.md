# Full Stack Task Management System

This is a comprehensive Task Management System built as part of the Full Stack Developer Technical Assessment. 

## 🚀 Tech Stack

- **Frontend**: Next.js (App Router), React, Tailwind CSS, Lucide React, React Query (TanStack), next-themes
- **Backend**: NestJS, TypeScript
- **Database**: SQLite with Prisma ORM

## ✨ Features Implemented

1. **Design Fidelity & Responsiveness**: 
   - A clean, modern UI strictly following best practices for SaaS dashboards.
   - Fully responsive layout that adapts to desktop, tablet, and mobile devices.
2. **Guest Login System**: 
   - Simple authentication that allows users to seamlessly enter a username and immediately start managing tasks.
   - Sessions are persisted via `localStorage`.
3. **Theming**:
   - Built-in Dark and Light mode toggling using `next-themes` and Tailwind CSS.
   - User theme preferences are maintained across page refreshes.
4. **Task Board (CRUD)**:
   - Kanban-style board (To Do, In Progress, Done).
   - Create, Read, Update, and Delete tasks efficiently with real-time optimistic UI updates via React Query.

## 🛠️ Local Development Setup

To run this project locally, you will need two separate terminal windows (one for the backend, one for the frontend).

### 1. Backend Setup

```bash
cd backend
npm install
npx prisma db push
npx prisma generate
npm run start:dev
```
*The backend will run on `http://localhost:3001`*

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
*The frontend will run on `http://localhost:3000`*

## 💡 Architectural Decisions
- **Prisma & SQLite**: Chosen for the backend to ensure a zero-configuration setup for the reviewing team. You can pull the repo and immediately start the app without configuring an external database.
- **NestJS**: Chosen to demonstrate a scalable, modular architecture for enterprise-level backend applications.
- **React Query**: Utilized on the frontend to handle caching, background updates, and stale data fetching efficiently.

## 📝 Part 2: Product Understanding
*(Documented separately as per submission guidelines)*
