# Project Roadmap — Smart Factory Vehicle Gate Pass & Access Control Management System (SFGPACS)

**Methodology:** Agile Iterative Development (Proposal Section 22)  
**Estimated Baseline Schedule:** 10 Phases / ~18 Weeks (Proposal Section 23)  
**Deployment Target:** Local Factory Network (LAN)  
**Last Updated:** 2026-12-30

---

## Phase Overview & Milestones

| Phase | Name | Est. Duration | Core Deliverables | Status |
|---|---|---|---|---|
| **0** | **Governance & Fresh Project Initialization** | Pre-Phase 1 | Permanent rules, Git quality policy, Requirements Spec, UI Design Reference, Database Design, Technical Architecture, `.gitignore`, Approval Gate | **Completed** |
| **1** | **Requirements Analysis & Environment Setup** | 1 week | Approved architecture confirmation, Docker Compose local stack (`mysql:8.0`, PHP 8.3 `backend`, Python 3.12 `ai-hardware-service`), Git remote verified, monorepo scaffolding (`frontend/`, `backend/`, `ai-hardware-service/`) & live `/api/v1/health` verified | **Completed** |
| **2** | **UI Design System & Database Foundation** | 2 weeks | Tailwind Natural Industrial design tokens, responsive `AppShell` (Forest Green sidebar + sticky top bar + mobile drawer), reusable component library + SVG charts + Sign In UI, all 31 MySQL 8 migrations + `role_permission` pivot + idempotent seeders | **Completed** |
| **3** | **Authentication, RBAC & User Management** | 1 week | Sign In backend wiring (terminal selection + LAN status), Laravel Sanctum auth endpoints, 6 core roles + granular permissions, backend RBAC policies, User & Role Management screen, immutable Audit Log service & screen | **Next Up** |
| **4** | **Vehicle & Driver Management** | 2 weeks | Company & external vehicle registry, driver registry with encrypted/masked NIC, `driver_vehicle` mapping, private document uploads, insurance/fitness/licence expiry monitoring & alerts | Pending |
| **5** | **Gate Pass & Manager Approval Workflows** | 2 weeks | Digital gate pass creation (incoming/outgoing/both), signed QR token generation, Manager Approval Queue (approve/reject/request-info), two-stage separation-of-duties enforcement, real-time notifications | Pending |
| **6** | **Gate Operations & Vehicle Inside Monitoring** | 2 weeks | Gate Entry & Exit Verification Console (5-step stepper, 7-point security checklist, QR scan, manual identification fallback, barrier state machine, emergency manual override), `gate_movements` ledger, Vehicle Inside Monitoring & overstay detection | Pending |
| **7** | **AI Recognition, Live Monitoring & Hardware Integration** | 3 weeks | Python FastAPI service (ANPR plate detection, YOLO vehicle classification, OpenCV/OCR ID scan), Live CCTV & ANPR Monitoring grid + NVR event playback, Laravel Reverb live event streaming, simulated & vendor hardware adapters (RTSP/ONVIF, USB HID/SDK, Modbus TCP barrier, RS-232/TCP weighbridge) | Pending |
| **8** | **Goods, Weighbridge & Visitor/Supplier Modules** | 2 weeks | Goods & Deliveries manifest (DN/PO/SO, seal numbers, bay verification), Weighbridge live scale readout + Gross/Tare/Net/Variance tickets, Visitor pre-registration + QR badges + Supplier registry | Pending |
| **9** | **Security Alerts, Blacklist, Reports & System Settings** | 1 week | Main Dashboard full KPI & charts wiring, Security Alerts incident queue & resolution workflow, Blacklist Management (auto-lock on hit), Reports & Analytics with PDF/Excel exports, System & Hardware Configuration | Pending |
| **10** | **Testing, Security Hardening & LAN Deployment** | 2 weeks | Full unit/integration/functional/security tests covering all 15 negative scenarios (Proposal Section 24.7), AI & hardware resilience testing, user documentation, LAN deployment & backup runbooks | Pending |

---

## Key Risk Mitigations Built Into the Roadmap (Proposal Section 25)

1. **Core Workflows First:** Phases 3–6 establish complete manual/QR gate operations before Phases 7–8 add AI and physical hardware bridges, guaranteeing the factory always has a working manual fallback.
2. **Hardware Decoupling:** Hardware adapters in Phase 7 ship with deterministic simulators first so development and automated QA are never blocked by physical device procurement.
3. **Strict Data Separation:** `vehicle_detections` (AI observations) and `gate_movements` (officer-authorized entries/exits) are separated from Phase 2 migrations onward.
4. **Server-Side Security From Day One:** RBAC policies, encrypted/masked NICs, private media endpoints, and immutable audit logs are built in Phase 3 before operational modules layer on top.

---

## Project Deliverables Alignment (Proposal Section 28)

1. Project Proposal *(Supplied)*
2. Requirements Specification (`REQUIREMENTS_SPECIFICATION.md`)
3. UI/UX Design Reference (`UI_DESIGN_REFERENCE.md` + Stitch 18 screens)
4. System Architecture (`TECHNICAL_DOCUMENTATION.md`)
5. Database Design (`DATABASE_DESIGN.md`)
6. Frontend Application (`frontend/` — React + Vite + Tailwind CSS)
7. Backend Application (`backend/` — Laravel REST API)
8. Database (MySQL 8 migrations & seeders)
9. AI Services (`ai-hardware-service/` — Python ANPR/YOLO/OCR)
10. Hardware Integration (Camera, Scanner, Barrier, Weighbridge adapters)
11. Testing Documentation & Automated Test Suites
12. User Documentation
13. Deployment Documentation (Factory LAN guide)
14. Final Integrated SFGPACS Application
