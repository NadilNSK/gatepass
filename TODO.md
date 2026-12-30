# TODO — SFGPACS Implementation Backlog

**Last Updated:** 2026-12-30  
**Current Gate:** Awaiting user review and approval of Phase 0 analysis, proposed architecture, and documentation before executing Phase 1.

---

## Gate 0 — Pending User Approval
- [ ] User reviews `REQUIREMENTS_SPECIFICATION.md`, `UI_DESIGN_REFERENCE.md`, `DATABASE_DESIGN.md`, `TECHNICAL_DOCUMENTATION.md`, `PROJECT_ROADMAP.md`, and `.gitignore`.
- [ ] User confirms recommended stack (React + Vite + Tailwind CSS, Laravel 11+ Sanctum/Reverb, MySQL 8, Python FastAPI/OpenCV/YOLO/OCR) and TypeScript vs. JavaScript preference for frontend.
- [ ] User confirms local installation plan for PHP 8.3+, Composer, MySQL 8, and Python 3.11/3.12 venv.
- [ ] User authorizes `git init` and initial verified documentation commit (and provides GitHub remote URL if ready).

---

## Phase 1 — Environment & Monorepo Scaffolding
- [ ] Initialize Git repository (`git init`) and verify `.gitignore` excludes all forbidden files.
- [ ] Scaffold `backend/` (Laravel 11+, Sanctum, Reverb, Excel, DomPDF, PHPUnit/Pest).
- [ ] Scaffold `frontend/` (React + Vite + Tailwind CSS configured with exact SFGPACS design tokens + Google Fonts / Material Symbols).
- [ ] Scaffold `ai-hardware-service/` (Python FastAPI + Pydantic + OpenCV/adapter interfaces + hardware simulators).
- [ ] Create `.env.example` templates for `backend/`, `frontend/`, and `ai-hardware-service/` (never commit `.env`).
- [ ] Verify `/api/v1/health` and frontend-to-backend connectivity.

## Phase 2 — UI Shell & Database Schema
- [ ] Build reusable UI component library matching `UI_DESIGN_REFERENCE.md` (AppShell, Forest Green collapsible sidebar, sticky top bar, KPI cards, DataTable, FilterBar, StatusBadge, Buttons, Modal/Drawer, Form controls).
- [ ] Create MySQL 8 migrations for all 31 core tables + supporting pivots (`role_permission`).
- [ ] Create seeders for roles, permissions, default factory departments, 4 gates (G-01..G-04), default system settings, and demo Super Admin / roles for testing.

## Phase 3 — Authentication, RBAC & Audit Logs
- [ ] Implement Sign In screen (terminal selector, shift indicator, LAN status) and Sanctum auth endpoints.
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
