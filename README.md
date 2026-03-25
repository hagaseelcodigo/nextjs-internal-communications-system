<p align="center"><img src="/art/v1.gif" alt="Internal Communications System - Next.js + Prisma + MongoDB"></p>

# Architectural Case Study

This repository is not a tutorial or a boilerplate.

It is an **architectural case study** built under real-world constraints, focused on delivering a functional social-style application with **posts, comments, notifications, and user**.

The goal is not perfection, but to provide **practical, comparable examples** for developers coming from a **PHP/Laravel background**, helping them understand how similar problems are approached in the Next.js ecosystem.

The focus is on **clarity of decisions, familiarity in patterns, and pragmatic trade-offs**, not on performance or production optimization.

## What this project demonstrates

This project focuses on designing and shipping a **MVP** using:

- **Next.js (App Router)**
- **Prisma**
- **MongoDB**
- **NextAuth**
- **Zustand**

It covers:

- Authentication and user session management.
- Core social features:
  - Posts creation and listing.
  - Comments system.
  - Notifications flow.
- Separation of concerns:
  - **View (UI components)**
  - **Hooks (state & logic)**
  - **API routes (server logic)**
- Incremental feature delivery based on product needs.
- Lightweight state management using **Zustand**.
- Modal-driven UI patterns (login, register, edit profile).

## Getting Started

Clone the repository:

```bash
git clone https://github.com/hagaseelcodigo/nextjs-internal-communications-system.git
cd nextjs-internal-communications-system
```

Create a .env file:

```env
DATABASE_URL="mongodb+srv:..."

NEXTAUTH_JWT_SECRET=
NEXTAUTH_SECRET=
```

Install dependencies and run the project:

```bash
npm install
npx prisma db push
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application in action.

## 📣 ¿Quieres que te explique este proyecto en profundidad?

Para quienes estén interesados en entender por qué se tomaron estas decisiones, qué alternativas se descartaron y en qué punto este diseño deja de escalar, cuento con sesiones 1:1 centradas en criterio técnico y arquitectura aplicada a sistemas reales.

### 🕒 Detalles de la sesión

- **Duración**: 60 minutos.
- **Modalidad**: videollamada 1:1.
- **Precio**: **$49 USD**.
- **Enfoque**:
  - Decisiones arquitectónicas.
  - Trade offs reales.
  - Diseño bajo restricciones.
  - Revisión de proyectos propios o este caso de estudio.
  - Discusión sobre este proyecto y sus límites.

_Si estás creando un portafolio, preparando un salto a **Senior / Technical Lead**, o necesitas una segunda opinión técnica, esta sesión puede ahorrarte meses de ensayo y error._