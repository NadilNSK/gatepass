# Technical Documentation — SFGPACS Architecture & Technology Stack

**System:** Smart Factory Vehicle Gate Pass & Access Control Management System (SFGPACS)  
**Deployment Target:** Local Factory Network (On-Premise LAN)  
**Document Version:** 1.0  
**Last Updated:** 2026-12-30

---

## 1. Technology Stack Evaluation & Recommendation

Based on the approved Project Proposal (Sections 14, 15, 20, 26), the 18 Stitch UI screens, and on-premise factory LAN operational requirements, the following stack is **recommended** for approval before initializing the codebase.

### 1.1 Recommended Stack Summary

| Layer | Recommended Technology | Rationale |
|---|---|---|
| **Frontend** | **React 18+ (TypeScript) + Vite + Tailwind CSS** | Matches the approved Proposal and maps 1:1 to the supplied Stitch UI Tailwind design tokens (`Manrope`, `Inter`, `JetBrains Mono`, `Material Symbols Outlined`, exact color tokens). Vite delivers fast LAN bundle builds; TypeScript prevents runtime UI defects across 18 data-dense screens and strict verification state machines. |
| **Frontend Data & State** | **React Router + TanStack Query + Axios + Laravel Echo** | Clean URL routing for 18 screens, declarative caching/invalidation for KPIs and tables, standardized Sanctum API auth, and live WebSocket updates for ANPR detections, alerts, and barrier states. |
| **Backend API** | **Laravel 11+ (PHP 8.3+) REST API** | Matches the approved Proposal. Provides mature enterprise scaffolding out of the box: Eloquent ORM + migrations, Form Request validation, Policies/Gates for server-side RBAC, encrypted model casts (`encrypted` for NIC), private storage disks, queue workers, scheduled tasks (document expiry & overstay monitors), and first-party ecosystem packages. |
| **Auth & RBAC** | **Laravel Sanctum + Granular RBAC (Roles/Permissions Policies)** | Proposal-specified Sanctum provides secure SPA/API token & session auth over LAN; backend Policies enforce strict separation of duties (Manager Approval vs. Security Officer Release) on every route. |
| **Real-Time Events** | **Laravel Reverb (WebSockets)** | Proposal-specified first-party WebSocket server running natively on the local factory LAN with zero external cloud dependency—essential for live ANPR advisories, security alerts, gate status, and approval notifications. |
| **Reporting & Exports** | **Maatwebsite Laravel Excel + DomPDF (`barryvdh/laravel-dompdf`)** | Directly fulfills FR-28 (PDF and Excel exports) with clean tabular templates matching the Natural Industrial aesthetic. |
| **QR Code Generation** | **SimpleSoftwareIO QR Code / Endroid QR (backend signed tokens)** | Generates tamper-evident, HMAC-signed QR payloads for approved gate passes and visitor badges with single-use replay protection. |
| **Database** | **MySQL 8.0+ (InnoDB)** | Matches the approved Proposal. Strong ACID transactions (critical for preventing duplicate active vehicle movements and single-use QR race conditions), JSON columns for audit diffs, mature backup tooling (`mysqldump`). |
| **AI & Hardware Service** | **Python (FastAPI) + OpenCV + Ultralytics YOLO + OCR/ANPR Engine** | Matches the approved Proposal. Decouples CPU/GPU-intensive computer vision (ANPR plate reading, YOLO vehicle classification, NIC/ID OCR) and blocking serial/TCP/RTSP hardware I/O from Laravel HTTP workers. FastAPI provides async I/O, Pydantic schemas, and clean internal REST/webhook integration with Laravel. |
| **Hardware Protocols** | **RTSP/ONVIF (Cameras), HTTP/SDK (ANPR), USB HID/SDK (QR/ID Scanners), Modbus TCP / Relay PLC (Barriers), RS-232/RS-485/TCP (Weighbridge)** | Abstracted behind device adapter interfaces in the Python Hardware Integration layer so the application works cleanly with **simulated hardware adapters during development/testing** and swaps cleanly to vendor-specific drivers once factory hardware is procured. |

### 1.2 Alternatives Evaluated

| Decision Area | Alternative Considered | Why Recommended Choice Wins |
|---|---|---|
| **Backend** | Node.js (NestJS / Express) or Python (Django/FastAPI monolith) | Proposal explicitly mandates **Laravel + MySQL + React + Python**. Laravel also provides unified first-party auth (Sanctum), WebSockets (Reverb), queues, scheduler, encryption casts, and PDF/Excel tooling, while keeping Python strictly focused on AI/CV and hardware bridges. |
| **Database** | PostgreSQL | MySQL 8 is explicitly mandated by Proposal Section 15–16 and universally supported in Windows/Linux LAN factory environments; InnoDB handles our transactional & indexing needs cleanly. |
| **Frontend Language** | Plain JavaScript vs. **TypeScript** | Proposal specifies React.js; adopting **TypeScript** on top of React + Vite is strongly recommended to eliminate payload mismatches across 31 database entities and 18 screens while remaining 100% React. *(Awaiting user confirmation on TS vs. JS.)* |
| **Python Web Framework** | Flask vs. **FastAPI** | FastAPI offers native async support (ideal for concurrent camera/serial/Modbus loops), automatic OpenAPI docs, and strict Pydantic validation for internal Laravel <-> Python contracts. |

### 1.3 Local Development Workstation Readiness Audit
A read-only check of the current development workstation (`D:\My Projects\gatepass`) found:
- **Installed & Ready:** `Node.js v25.2.1`, `npm 11.6.2`, `Python 3.14.0`, `Git 2.47.1`.
- **Prerequisites Needed Before Backend Implementation:**
  1. **PHP 8.3+** and **Composer** (not currently on system PATH; e.g., via Laragon, Herd, XAMPP, or standalone PHP + Composer).
  2. **MySQL 8.0 Server** (local service or Docker container).
  3. **Python 3.11 or 3.12 virtual environment** recommended for the Python AI service (as OpenCV/PyTorch/Ultralytics/OCR wheels typically lag behind Python 3.14).

---

## 2. Five-Layer System Architecture (Proposal Section 14)

```mermaid
flowchart TB
    subgraph L1["Layer 1 — Presentation Layer (React + Vite + Tailwind CSS)"]
        UI["18 Role-Aware Operational Screens<br/>Dashboard · Gate Console · Live Monitoring · Registries · Reports"]
    end

    subgraph L2["Layer 2 — Application Layer (Laravel REST API + Sanctum + Reverb)"]
        API["REST API Controllers & Form Validators"]
        RBAC["RBAC Middleware & Authorization Policies"]
        SVC["Domain Services<br/>Pass · Approval · Verification · Movement · Alert · Report · Audit"]
        WS["Laravel Reverb WebSocket Broker"]
        SCHED["Scheduled Jobs<br/>Overstay Monitor · Doc Expiry · Backup"]
    end

    subgraph L3["Layer 3 — AI Processing Layer (Python FastAPI Services)"]
        ANPR["ANPR Plate Reader"]
        YOLO["YOLO Vehicle Classifier"]
        OCR["OpenCV + OCR ID Extractor"]
    end

    subgraph L4["Layer 4 — Hardware Integration Layer (Python Device Bridges)"]
        CAM["RTSP / ONVIF Camera Bridge"]
        SCAN["USB HID / SDK QR & ID Scanners"]
        BAR["Modbus TCP / PLC Barrier Controller<br/>(+ Independent Physical Safety Interlocks)"]
        WB["RS-232 / TCP Weighbridge Bridge"]
    end

    subgraph L5["Layer 5 — Data Layer"]
        DB[("MySQL 8.0 Database<br/>31 Core Tables")]
        MEDIA[("Private Local Media Storage<br/>Snapshots · Scans · Docs · Clips")]
    end

    UI <-->|"HTTPS/HTTP REST (JSON)"| API
    WS -->|"Real-Time Events (WS)"| UI
    API --> RBAC --> SVC
    SVC --> DB
    SVC --> MEDIA
    SVC --> WS
    SCHED --> DB
    SCHED --> WS

    CAM --> ANPR
    CAM --> YOLO
    SCAN --> OCR
    ANPR -->|"Internal Signed API<br/>(Advisory Detection Only)"| API
    YOLO -->|"Advisory Classification"| API
    OCR -->|"Extracted ID Payload"| API
    WB -->|"Weight Reading"| API
    SVC -->|"Authorized Release Command<br/>(Post-Security Officer Confirm)"| BAR
```

---

## 3. Planned Repository Directory Structure (Post-Approval)

Once the architecture is approved, the monorepo workspace under `D:\My Projects\gatepass` will be organized cleanly:

```text
gatepass/
├── .agent/
│   └── rules/project-development.md
├── backend/                     # Laravel REST API (Layer 2)
│   ├── app/
│   │   ├── Http/Controllers/Api/V1/
│   │   ├── Http/Requests/
│   │   ├── Models/
│   │   ├── Policies/
│   │   ├── Services/
│   │   ├── Events/              # Reverb broadcast events
│   │   └── Jobs/                # Overstay, doc expiry, async notifications
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/api.php
│   └── tests/                   # PHPUnit / Pest unit, feature & security tests
├── frontend/                    # React + Vite + Tailwind CSS (Layer 1)
│   ├── src/
│   │   ├── components/          # Reusable UI primitives & layout shell
│   │   ├── features/            # Domain modules matching all 18 screens
│   │   ├── hooks/
│   │   ├── lib/                 # API client, Echo/Reverb client, formatters
│   │   ├── routes/
│   │   └── styles/              # Exact SFGPACS natural industrial tokens
│   └── tests/
├── ai-hardware-service/         # Python FastAPI AI & Hardware Bridges (Layers 3 & 4)
│   ├── app/
│   │   ├── api/                 # Internal HTTP endpoints
│   │   ├── services/            # ANPR, YOLO, OCR pipelines
│   │   ├── adapters/            # Camera, Scanner, Barrier, Weighbridge (real + simulator)
│   │   └── schemas/
│   └── tests/
├── .gitignore
├── GIT_QUALITY_POLICY.md
├── REQUIREMENTS_SPECIFICATION.md
├── UI_DESIGN_REFERENCE.md
├── DATABASE_DESIGN.md
├── TECHNICAL_DOCUMENTATION.md
├── PROJECT_ROADMAP.md
├── DEVELOPMENT_PROGRESS.md
├── DAILY_LOG.md
└── TODO.md
```

---

## 4. Core REST API Surface Design (`/api/v1`)

All endpoints except `POST /api/v1/auth/login` and `GET /api/v1/health` require valid Sanctum authentication and role/permission policy checks.

| Domain | Key Endpoints |
|---|---|
| **Auth** | `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `GET /auth/gates` |
| **Dashboard** | `GET /dashboard/summary`, `GET /dashboard/charts`, `GET /dashboard/hardware-status` |
| **Vehicles** | `GET/POST /vehicles`, `GET/PUT /vehicles/{id}`, `POST /vehicles/{id}/documents`, `GET /vehicles/{id}/history` |
| **Drivers** | `GET/POST /drivers`, `GET/PUT /drivers/{id}`, `POST /drivers/{id}/documents`, `GET /drivers/{id}/history` |
| **Gate Passes** | `GET/POST /gate-passes`, `GET/PUT /gate-passes/{id}`, `POST /gate-passes/{id}/cancel`, `GET /gate-passes/{id}/qr`, `POST /gate-passes/verify-qr` |
| **Approvals** | `GET /approvals/pending`, `POST /gate-passes/{id}/approve`, `POST /gate-passes/{id}/reject`, `POST /gate-passes/{id}/request-info`, `GET /approvals/history` |
| **Gate Operations** | `GET /gate-operations/active`, `POST /gate-operations/verify-entry`, `POST /gate-operations/verify-exit`, `POST /gate-operations/reject`, `POST /gate-operations/manual-override` |
| **Live Monitoring** | `GET /monitoring/cameras`, `GET /monitoring/detections`, `GET /monitoring/recordings` |
| **Inside Yard** | `GET /movements/inside`, `GET /movements/history` |
| **Goods & Deliveries** | `GET/POST /delivery-notes`, `GET/PUT /delivery-notes/{id}`, `POST /delivery-notes/{id}/verify` |
| **Weighbridge** | `GET /weighbridge/live`, `GET/POST /weighbridge/tickets`, `POST /weighbridge/zero` |
| **Visitors & Suppliers** | `GET/POST /visitors`, `POST /visitors/{id}/check-in`, `POST /visitors/{id}/check-out`, `GET/POST /suppliers` |
| **Security & Blacklist** | `GET /alerts`, `POST /alerts/{id}/acknowledge`, `POST /alerts/{id}/resolve`, `GET/POST /blacklist`, `PATCH /blacklist/{id}/status` |
| **Reports** | `GET /reports/summary`, `GET /reports/{template}`, `GET /reports/{template}/export?format=pdf\|xlsx` |
| **Admin & Audit** | `GET/POST/PUT /users`, `GET/PUT /roles`, `GET /audit-logs`, `GET/PUT /settings`, `GET /settings/hardware-health` |
| **Internal AI/Hardware** *(service-key authenticated on LAN)* | `POST /internal/detections`, `POST /internal/id-scans`, `POST /internal/device-heartbeat`, `POST /internal/weighbridge-reading` |

---

## 5. Security, Privacy & Safety Architecture

1. **Internal Service-to-Service Auth:** Communication between Python AI/Hardware services and Laravel uses a dedicated LAN-scoped HMAC/bearer service token stored only in `.env` (never committed).
2. **Controlled Private Media Access:** Driver portraits, NIC scans, vehicle documents, and ANPR snapshots live outside the web public root (`storage/app/private/`) and are streamed through authenticated, permission-checked controller endpoints.
3. **NIC Protection:** Stored encrypted (`nic_encrypted`), queried via keyed HMAC (`nic_hash`), displayed masked (`81245****V`) across standard UI views; unmasking (if ever permitted) restricted strictly to Super Administrator and logged in `audit_logs`.
4. **Physical Safety Boundary:** Barrier controllers maintain independent hardware safety loops (photocell/loop obstacle detection and physical manual release). Software sends authorized open pulses only after Security Officer confirmation (or supervisor-justified Emergency Manual Override).
5. **Graceful Degradation (Manual Fallback):** If ANPR confidence is `< 90%` (configurable), OCR fails, or a camera/scanner is offline, the Gate Operations console clearly flags the degraded state and allows full manual entry/verification by the duty Security Officer without blocking factory traffic.

---

## 6. Testing & Quality Assurance Strategy (Proposal Section 24)

- **Unit Tests:** Laravel services (pass validity, QR single-use check, weighbridge net/variance calc, NIC masking/hashing, overstay detection), React reusable components, Python plate normalization & adapter logic.
- **Integration Tests:** Laravel Feature tests against MySQL test DB (full 15 negative scenarios from Proposal Section 24.7), React <-> Laravel API integration, Laravel <-> Python mocked/simulated hardware integration.
- **Security Tests:** RBAC denial checks (e.g., Department Staff attempting approval, Manager attempting barrier release, Report Viewer attempting write), expired/reused QR rejection, unauthenticated media download denial, audit log immutability.
- **Hardware Simulation Mode:** Deterministic software simulators in `ai-hardware-service` for ANPR detections, ID OCR, weighbridge weight readouts, and barrier state transitions so every workflow can be tested end-to-end before physical factory hardware commissioning.
