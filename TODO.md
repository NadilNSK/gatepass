# TODO — SFGPACS Implementation Backlog

**Last Updated:** 2026-12-30  
**Current Gate:** Phase 1 & Phase 2 complete and verified — ready to execute **Phase 3 (Authentication, RBAC, Users & Immutable Audit Logs)**.

---

## Gate 0 — Completed
- [x] Phase 0 governance, requirements, UI, database, architecture, roadmap, and `.gitignore` completed and committed (`2d7306e`).
- [x] Remote repository verified (`https://github.com/NadilNSK/gatepass.git`).

---

## Phase 1 — Environment & Monorepo Scaffolding (Completed)
- [x] Verify Git repository (`main` synced with `origin`) and `.gitignore` exclusion of `.venv/`, `node_modules/`, `dist/`, `.env`.
- [x] Create Docker Compose local stack (`docker-compose.yml`, `docker/backend/Dockerfile`, `docker/ai-hardware/Dockerfile`) and validate with `docker compose config --quiet`.
- [x] Create `.env.example` templates for root, `backend/`, `frontend/`, and `ai-hardware-service/`.
- [x] Scaffold `frontend/` (React 18 + TypeScript + Vite + Tailwind CSS with SFGPACS Natural Industrial tokens + `AppShell` + Vitest tests passing + production build passing).
- [x] Scaffold `ai-hardware-service/` (Python 3.12 FastAPI + Pydantic v2 + internal token auth + hardware simulators + pytest 6/6 passing).
- [x] Boot Docker stack (`mysql:8.0`, PHP 8.3 `backend`, Python 3.12 `ai-hardware-service`) and scaffold `backend/` (Laravel 13.50.0 + Sanctum 4.5.0 + PHPUnit on MySQL 8).
- [x] Verify live `/api/v1/health` (Laravel <-> MySQL 8 <-> AI Hardware Service) and end-to-end connectivity.

## Phase 2 — UI Shell & Database Schema (Completed)
- [x] Build reusable UI component library matching `UI_DESIGN_REFERENCE.md` (`AppShell` with responsive mobile drawer + top bar, `KpiCard`, `DataTable`, `FilterToolbar`, `StatusBadge`, `Button`, `Modal`, `FormControls`, `AdvisoryNotice`, SVG `Charts`, and domain formatters).
- [x] Create MySQL 8 migrations for all 31 core tables + supporting pivot (`role_permission`), verified forward and rollback.
- [x] Create idempotent seeders for 6 roles, 31 permissions, 6 factory departments, 4 gates (`G-01`..`G-04`), 8 LAN devices, default `system_settings`, and non-production demo accounts for testing.

## Phase 3 — Authentication, RBAC & Audit Logs (Next Up)
- [x] Build Stitch Sign In screen UI (`SignInPage.tsx` with terminal selector, shift indicator, LAN status).
- [ ] Implement Sanctum auth endpoints (`POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `GET /auth/gates`) and wire frontend AuthContext + protected routes.
- [ ] Implement server-side RBAC policies/middleware across all 6 core roles + operational scopes.
- [ ] Implement immutable `AuditLogService` and Audit Logs screen with search, module filter, and LAN IP capture.
- [ ] Implement User & Role Management screen and APIs.
- [ ] Write auth & RBAC authorization denial tests.

## Phase 4 — Vehicle & Driver Management
- [ ] Implement Vehicle Management CRUD, compliance status computation, private document upload/download, and expiry alert job.
- [ ] Implement Driver Management CRUD with AES-256 NIC encryption, HMAC lookup hash, masked NIC (`81245****V`), licence expiry tracking, and `driver_vehicle` linking.
- [ ] Write unit & feature tests for expired documents and NIC masking.

## Phase 5 — Gate Pass & Manager Approval Workflows
- [ ] Implement Gate Pass Management (create, incoming/outgoing/both, validity window, cancel/revoke, signed single-use QR generation & viewer).
- [ ] Implement Approval Management queue (approve, reject, request additional info, urgent prioritization, two-stage separation-of-duties check).
- [ ] Wire real-time approval notifications via Laravel Reverb + `notifications` table.
- [ ] Write tests for unauthorized approval attempts and QR token validation.

## Phase 6 — Gate Operations & Vehicle Inside Monitoring
- [ ] Implement Gate Entry & Exit Verification Console (5-step stepper, Incoming/Outgoing mode, 7-point security checklist, QR scan, Manual Identification fallback, barrier state panel, Emergency Manual Override with mandatory reason + audit log).
- [ ] Implement transactional `gate_movements` ledger (duplicate entry guard, exit-without-active-movement guard, single-use QR replay guard).
- [ ] Implement Vehicle Inside Monitoring screen + scheduled overstay alert job (`>4h` configurable).
- [ ] Write automated tests covering core negative scenarios (1–9, 15 from Proposal Section 24.7).

## Phase 7 — AI Services, Live Monitoring & Hardware Integration
- [ ] Implement Python FastAPI ANPR plate recognition, YOLO vehicle classification, and OpenCV/OCR ID extraction endpoints + internal service auth.
- [ ] Build hardware adapters with deterministic simulator mode (RTSP/ONVIF camera, USB/HID scanner, Modbus TCP/PLC barrier, RS-232/TCP weighbridge) and device heartbeat monitoring.
- [ ] Ensure AI detections write only to `vehicle_detections` / `number_plate_scans` (advisory) and trigger auto-lock + Critical alert on blacklist hits.
- [ ] Implement Live Monitoring screen (2×2 gate camera grid, filter tabs, suspicious activity panel, recent ANPR events, NVR recording playback).
- [ ] Write resilience tests for offline camera, low-confidence ANPR, OCR failure, and barrier fault (scenarios 10–14).

## Phase 8 — Goods, Weighbridge & Visitor/Supplier Modules
- [ ] Implement Goods & Deliveries manifest (`delivery_notes`, `goods_items`, seal verification & discrepancy escalation).
- [ ] Implement Weighbridge Management (live scale readout, gross/tare/net calculation, declared weight variance alert, ticket history, zero scale).
- [ ] Implement Visitor & Supplier Management (visitor pre-registration, masked NIC, QR badges, check-in/out, approved suppliers directory).

## Phase 9 — Dashboard, Security Alerts, Blacklist, Reports & Settings
- [ ] Wire Main Dashboard KPIs, all 6 charts, document expiry alerts, overstay summary, hardware health, gate status, and activity feeds.
- [ ] Implement Security Alerts queue (acknowledge, investigate, resolve) and Blacklist Management (vehicle/driver restriction CRUD + detection history).
- [ ] Implement Reports & Analytics screen with PDF and Excel exports (FR-27, FR-28).
- [ ] Implement System Settings screen (access/security policies, gate/hardware config, notifications, backup config).

## Phase 10 — QA, Hardening & LAN Deployment
- [ ] Execute full test matrix (Unit, Integration, Functional, Security, AI, Hardware, all 15 Negative Scenarios).
- [ ] Complete user guides and Factory LAN deployment & backup/recovery documentation.
