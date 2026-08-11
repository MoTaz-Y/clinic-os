# 07 - System Architecture & Data Flow

## 1. Architectural Style

يتبع مشروع **ClinicOS** معمارية **Offline-First Hybrid Desktop/Embedded Architecture** قائمة على:

- **Feature-Based Modules:** تقسيم الكود بحسب الـ Business Features وليس بحسب الطبقات فقط.
- **Clean Architecture & DDD (Simplified):** فصل الـ Domain Logic والـ Rules عن واجهة المستخدم وتطبيقات Electron.
- **Internal Event-Driven Architecture:** الاعتماد على Internal Event Bus للتواصل بين الـ Modules وتسهيل الـ Real-Time Local Sync.

---

## 2. Process Communication Diagram (Local LAN Setup)

```text
┌─────────────────────────────────────────────────────────────────────────────┐
│                       MAIN NODE (Doctor's Desktop Device)                   │
│                                                                             │
│  ┌────────────────────────┐                   ┌──────────────────────────┐  │
│  │   Electron Renderer    │                   │   Local Express Server   │  │
│  │   (React + Vite UI)    │                   │   (Embedded Node.js)     │  │
│  └───────────┬────────────┘                   └────────────┬─────────────┘  │
│              │ Inter-Process Communication (IPC)           │                │
│              ▼                                             ▼                │
│  ┌────────────────────────┐                   ┌──────────────────────────┐  │
│  │ Electron Main Process  │ ──► [HTTP API] ──►│   Internal Controllers   │  │
│  └────────────────────────┘                   └────────────┬─────────────┘  │
│                                                            │                │
│                                                            ▼                │
│                                               ┌──────────────────────────┐  │
│                                               │   Prisma ORM & SQLite    │  │
│                                               │   (WAL Mode Enabled)     │  │
│                                               └──────────────────────────┘  │
└────────────────────────────────────────────────────────────┬────────────────┘
                                                             │
                                   Local LAN Network (Wi-Fi/Cable)
                                                             │
                                                             ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    CLIENT NODE (Secretary's Desktop Device)                 │
│                                                                             │
│  ┌────────────────────────┐     HTTP / WebSockets     ┌──────────────────┐  │
│  │   Electron Renderer    │ ────────────────────────► │ Doctor's Express │  │
│  │   (Secretary UI)       │ <── [Socket.io Events] ── │ Server Engine    │  │
│  └────────────────────────┘                           └──────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```
