# 08 - Monorepo Structure & Package Boundaries

## 1. Monorepo Overview

نستخدم **pnpm workspaces** مع **Turborepo** لربط أجزاء النظام وضمان إعادة استخدام الـ Types والـ UI Components والـ Business Logic بين تطبيقات الـ Desktop والـ Web والـ Mobile مستقبلاً.

```text
clinic-os/
├── apps/
│   ├── desktop/                  # Electron Application
│   │   ├── src/
│   │   │   ├── main/             # Electron Main Process & IPC Handlers
│   │   │   ├── preload/          # Electron Preload Scripts (Secure Context)
│   │   │   └── renderer/         # React UI App (Driven by packages/ui & features)
│   │   └── package.json
│   │
│   └── api/                      # Embedded Local Express Backend Engine
│       ├── src/
│       │   ├── server.ts         # Server bootstrapper & Socket.io setup
│       │   ├── routes/           # REST endpoints
│       │   └── sockets/          # Real-time event handlers
│       └── package.json
│
├── packages/
│   ├── domain/                   # Core Business Entities, Interfaces & Domain Rules
│   ├── application/              # Use-Cases, DTOs & Validation Schemas (Zod)
│   ├── infrastructure/           # Prisma Client, SQLite DB, File Storage, Audit Log
│   ├── ui/                       # Shared Design System (Tailwind, Shadcn, Custom Components)
│   ├── shared/                   # Constants, Utilities, Helpers, Event Bus
│   ├── plugin-sdk/               # Boundaries and Interfaces for Specialty Extensions
│   └── config/                   # Shared ESLint, TypeScript, and Tailwind configurations
│
├── plugins/                      # Modular Specialty Configurations
│   ├── cardiology/               # Cardiology Local Exam, Templates, & Custom Fields
│   └── general/                  # Default Specialty Configuration
│
├── prisma/
│   ├── schema.prisma             # Consolidated Database Schema
│   └── seed.ts                   # Seed Data for Initial Admin, Roles, & Catalogs
│
├── docs/                         # Foundation & Feature Documentation
├── pnpm-workspace.yaml
├── turbo.json
└── package.json
```

```text
[ apps/desktop ] ────► [ packages/ui ] ────► [ packages/shared ]
     │                                               ▲
     ▼                                               │
  [ apps/api ] ────► [ packages/application ] ───────┤
     │                               │               │
     ▼                               ▼               │
[ packages/infrastructure ] ──► [ packages/domain ] ─┘
```
