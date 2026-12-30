# Requirements Specification — Smart Factory Vehicle Gate Pass & Access Control Management System (SFGPACS)

**Document Version:** 1.0  
**Source Basis:** Project Proposal v1.0 (`SFGPACS`) and Supplied Google Stitch UI Design Package (`stitch_smart_factory_gate_access_system.zip`, 18 screens + `sfgpacs_design_system.md`)  
**Deployment Scope:** Local Factory Network (LAN) — Web-Based Enterprise Management System  
**Last Updated:** 2026-12-30

---

## 1. System Objectives

The primary aim of **SFGPACS** is to design and develop an intelligent, centralized, and secure web-based vehicle gate pass and access control management system that automates vehicle identification, driver verification, approval processes, and factory vehicle movement monitoring.

### Specific Objectives (Proposal Section 7)
1. Develop a centralized vehicle registration and management platform (company-owned and external vehicles).
2. Maintain driver profiles, identification information, driving licences, and expiry tracking.
3. Automate vehicle number plate recognition using ANPR technology (advisory assistance).
4. Classify vehicle categories using AI-based image processing.
5. Support NIC and Company ID scanning and OCR-assisted information extraction.
6. Implement digital gate pass creation and QR code verification.
7. Introduce a structured manager approval workflow for vehicle access requests.
8. Provide a structured security officer verification process with mandatory human authorization.
9. Record verified vehicle entry and exit movements accurately across multiple factory gates.
10. Monitor vehicles currently inside the factory, including duration and overstay detection.
11. Provide centralized live CCTV/ANPR camera monitoring and event playback where supported.
12. Manage incoming and outgoing goods transportation, delivery notes, and verification records.
13. Support weighbridge transaction records (gross, tare, net weight, variance).
14. Manage visitors and suppliers, including visitor QR passes and delivery/visit history.
15. Identify and block blacklisted vehicles and drivers.
16. Generate rule-based alerts for blacklisted attempts, suspicious activities, expired documents, invalid passes, overstays, and hardware failures.
17. Maintain complete, immutable audit records across all modules.
18. Generate operational reports and analytics with PDF and Excel exports.
19. Improve factory security, operational visibility, accountability, and management decision-making.

### Core Governing Principle
> **Separation of Advisory AI and Human Authorization:** AI/ANPR/OCR services assist security officers with recognition and data extraction only. Final access authorization and barrier release **must always** remain under the control of the configured two-stage approval process (Manager Approval + Security Officer Verification).

---

## 2. Project Scope & Exclusions

### 2.1 In-Scope Functional Domains (Proposal Section 8.1)
- **A. Vehicle Management:** Company & external registration, categories, ownership, documents (insurance, registration, fitness), expiry tracking, history.
- **B. Driver Management:** Registration, NIC & Company ID, photos, driving licence details, expiry notifications, associated vehicles, visit history.
- **C. Gate Pass Management:** Digital creation, incoming/outgoing/both movement types, QR generation, validity windows, pass cancellation/revocation, history.
- **D. Approval Management:** Manager review, approve/reject, additional information requests, approval history, notifications.
- **E. Vehicle Identification:** ANPR plate recognition, AI vehicle classification, vehicle image capture, driver ID scanning, OCR extraction.
- **F. Gate Operations:** Entry/exit verification, security checklist, barrier authorization/status, entry/exit recording, emergency manual override with reason & audit log.
- **G. Live Monitoring:** Multi-gate camera feeds, connectivity status, vehicle detection events, ANPR event history, suspicious activity monitoring, NVR clip playback where supported.
- **H. Goods & Weighbridge:** Incoming/outgoing goods manifests, delivery notes, seal/cargo verification, weighbridge gross/tare/net weight capture and variance validation.
- **I. Visitor & Supplier Management:** Visitor pre-registration & check-in/out, host department, visitor QR passes, supplier registry, delivery/visit history.
- **J. Security & Administration:** Blacklist management (vehicles & drivers), security alerts & resolution, user/role management (RBAC), audit logs, system & hardware configuration.
- **K. Reporting & Analytics:** Daily, monthly, department-wise, vehicle-category, goods movement, driver history, weighbridge variance, and security incident reports; PDF and Excel exports.

### 2.2 Out of Scope for Initial Version (Proposal Section 8.2)
Unless separately approved:
- Facial recognition-based identity verification.
- Autonomous security decision-making by AI.
- GPS-based continuous vehicle tracking.
- Full ERP or accounting system integration.
- Automated payment processing.
- Public cloud deployment.
- Native Android and iOS applications.
- Integration with unspecified hardware lacking compatible vendor APIs.

---

## 3. Stakeholders, User Roles & Permissions

### 3.1 Project Stakeholders (Proposal Section 9)
Factory Management, System Administrator, Security Officers, Department Managers, Department Staff, Warehouse Staff, Weighbridge Operators, Suppliers, Visitors, and IT Administrators.

### 3.2 System Roles & Permission Matrix (Proposal Section 17 & Stitch UI)

> **Security Enforcement Rule:** All sensitive actions must be enforced via server-side RBAC policies/middleware—never solely by hiding frontend UI buttons.

| Role | Primary Responsibilities & Authorized Capabilities |
|---|---|
| **Super Administrator** | Full system access; user & role management; permission assignment; system & security policy configuration; hardware/LAN service configuration; full audit log access. |
| **Administrator** | Vehicle management; driver management; gate pass management; visitor & supplier management; reports; operational configuration according to assigned permissions. |
| **Security Officer** *(incl. Chief Security Officer / Gate Security Officer per UI)* | Gate Operations console (entry/exit verification, 7-point security checklist, authorized barrier release, emergency manual override with logged reason); vehicle & driver verification; live CCTV/ANPR monitoring; Vehicle Inside Monitoring; Security Alerts acknowledgement & resolution; Blacklist lookups/enforcement. |
| **Manager** *(Department Manager)* | Pending approval queue review; gate pass approval, rejection, and additional information requests; department-level reports; approval history. Enforces separation of duties from gate security release. |
| **Department Staff** | Create and submit gate pass requests; select registered vehicles and drivers; attach supporting delivery/purpose details; track request status and personal request history. |
| **Report Viewer** | Read-only access to Main Dashboard and authorized operational/analytical reports and exports. |

*Note on Operational Specializations reflected in Proposal Stakeholders & Stitch UI:*
- **Warehouse Staff** (Goods & Deliveries verification) and **Weighbridge Operator** (Weighbridge ticket capture/calibration) appear in Stakeholder Section 9 and the Stitch `User & Role Management` UI (`Weighbridge Operator`). Granular permission sets in RBAC should support assigning these operational scopes cleanly alongside the 6 core roles above without duplicating authorization logic.

---

## 4. Main Application Modules (18 Screens / 17 Functional Modules + Auth)

1. **Authentication (`Sign In`)**: Employee ID/Email + password login, assigned gate terminal selector, shift indicator, LAN connectivity badge, audit logging of auth events.
2. **Main Dashboard**: Centralized operational overview (8 KPI cards, hourly entry/exit chart, gate throughput breakdown, vehicle category split, department/monthly/supplier charts, document expiry alerts, overstay summary, hardware health, recent activities, gate status, recent goods, recent security alerts).
3. **Gate Operations**: Entry/Exit verification console with 5-stage workflow stepper (ANPR Detection -> Driver ID Scan -> Manager Approval -> Security Officer Verification -> Barrier Release), live camera capture, ANPR advisory plate readout, driver ID verification, QR gate pass verification, 7-point security checklist, barrier status & release/reject controls, emergency manual override.
4. **Live Monitoring**: Multi-gate CCTV/ANPR camera grid (filterable by gate), camera online/alert/REC status, suspicious activity panel, recent ANPR & gate events, local NVR recording management & event playback.
5. **Vehicle Management**: Company & external fleet registry, categories, ownership, insurance/registration/fitness validity tracking, document uploads, assigned drivers, compliance status, movement history.
6. **Driver Management**: Driver directory, masked NIC (`81245****V`), company ID, photo, driving licence number & expiry tracking, assigned vehicles, verification status, visit history.
7. **Gate Pass Management**: Digital gate pass creation, incoming/outgoing/both movement types, QR code generation & viewing, validity windows, revocation/cancellation, status lifecycle.
8. **Approval Management**: Departmental manager authorization queue, urgent flagging, approve/reject/request-info actions, two-stage access policy panel, approval history.
9. **Goods & Deliveries**: Incoming/outgoing cargo manifest, delivery notes (DN/PO/SO), cargo description, supplier/recipient, seal numbers, bay assignments, inspection & discrepancy tracking.
10. **Weighbridge Management**: Live scale readout (RS-232/TCP), gross/tare/net weight calculation, declared weight variance check, active vehicle/pass linking, ticket capture, zero-scale action, weighment history.
11. **Visitor & Supplier Management**: Visitor pre-registration, check-in/check-out log, masked NIC, host & department assignment, visitor QR badges, approved supplier directory and delivery history.
12. **Vehicle Inside Monitoring**: Real-time yard occupancy count, bay/zone assignment, entry timestamp, elapsed duration, overstay threshold detection (`>4h` configurable), exit console shortcut.
13. **Security Alerts**: Incident queue (Critical/Warning) for blacklist attempts, weight/seal variance, overstays, expired documents, invalid passes, offline cameras/barriers; acknowledge, investigate, and resolve lifecycle.
14. **Blacklist Management**: Restricted vehicles and drivers registry, restriction reason & supporting evidence, permanent or time-bound effective dates, activation/deactivation, detection history.
15. **Reports & Analytics**: Operational KPIs (monthly movements, avg gate turnaround, weighbridge tonnage, compliance rate), throughput by gate, standard report templates (Daily Movement Register, Weighbridge Variance, Security Incidents & Overrides, Monthly, Department-wise, Vehicle Category, Goods Movement, Driver History), PDF and Excel exports.
16. **User & Role Management**: System user accounts, employee IDs, role & permission assignment, department/gate assignment, active/on-shift/off-shift account status, login history.
17. **Audit Logs**: Immutable chronological trail of all user, system, approval, verification, weighbridge, override, and configuration events with actor, role, module, details, before/after values, and LAN workstation IP.
18. **System Settings**: Company/factory details, gate/camera/scanner/barrier/weighbridge configuration, operational security policies (overstay threshold, weighbridge variance tolerance, ANPR confidence advisory threshold, two-stage approval enforcement), notification settings, backup configuration, LAN hardware health monitoring.

---

## 5. Core Operational Workflows

### 5.1 Vehicle Registration & Compliance Workflow
1. Administrator / authorized staff opens Vehicle Management and initiates `Register Vehicle`.
2. Enters registration plate number, vehicle category (Truck/Lorry, Company Van, Company Car, Delivery Lorry, Tanker, etc.), make/model, ownership type (Company Fleet vs. External), and owning company/supplier or internal department.
3. Uploads vehicle compliance documents (insurance certificate, vehicle registration, fitness certificate) with expiry dates.
4. Optionally links assigned registered drivers (many-to-many via `driver_vehicle`).
5. System validates uniqueness of plate number, checks blacklist records, computes compliance status (`Compliant`, `Doc Expired`, `Expiring Soon`, `Blacklisted`), stores private media references, and logs an audit entry.
6. Automated expiry checks monitor upcoming/expired insurance and fitness dates and raise dashboard alerts and notifications.

### 5.2 Gate Pass Creation & Manager Approval Workflow (Proposal Section 19.3)
1. Department Staff (or Administrator) creates a gate pass request specifying movement direction (`Incoming`, `Outgoing`, or `Both`), visit/cargo purpose, target department, registered vehicle, assigned driver, validity date/time window, and optional delivery note / goods items.
2. Request is submitted and enters `Pending Approval` status (cannot enter gate until approved).
3. The relevant Department Manager receives a real-time notification.
4. Manager reviews vehicle compliance, driver details, cargo/delivery note, and time window on the Approval Management screen.
5. Manager selects **Approve Pass**, **Reject**, or **Request Additional Information** (with comments recorded in `approvals`).
6. System updates gate pass status; upon approval, a unique verifiable **QR code token** is generated (FR-11).
7. Requester is notified of the decision. Approved passes become eligible for Security Officer verification at the gate.

### 5.3 Incoming Vehicle Gate Entry Workflow (Proposal Section 19.1)
1. Vehicle approaches factory entrance gate (e.g., Main Gate G-01, Goods Entrance G-02).
2. IP/ANPR camera detects vehicle -> logged in `vehicle_detections` (observation only, **not** an authorized movement).
3. Python ANPR service extracts plate number & confidence score (`number_plate_scans`) and YOLO classifies vehicle category (advisory).
4. Driver presents NIC or Company ID -> ID scanner + OCR extracts driver details (`driver_identifications`), matched against `drivers` (manual lookup fallback if OCR/ANPR fails or low confidence).
5. System retrieves active gate pass (via plate match or QR scan), verifies validity window, single-use status, and Manager Approval status.
6. System checks vehicle/driver blacklist status and document/licence validity (auto-locking barrier and raising Critical Security Alert on blacklist hit).
7. Goods manifest (delivery note, seal) and weighbridge check are verified where applicable.
8. Duty Security Officer completes the **7-point Security Checklist** (vehicle registration verified, driver identity verified, driving licence valid, gate pass valid, manager approval completed, vehicle not blacklisted, supporting documents valid).
9. Once all checks pass, the **Approve Entry & Open Barrier** control unlocks; Security Officer confirms entry (or **Reject Access** with logged reason).
10. Authorized control service sends release command to barrier controller (`barrier_events`); physical barrier safety interlocks remain independent.
11. System records verified entry in `gate_movements`, links `security_verifications`, logs to `audit_logs`, and adds vehicle to **Vehicle Inside Monitoring**.
12. *(Exception Path)* Emergency Manual Override requires supervisor reason and writes a high-priority audit log entry.

### 5.4 Outgoing Vehicle Gate Exit Workflow (Proposal Section 19.2)
1. Vehicle approaches exit/dispatch gate.
2. Camera detects vehicle (`vehicle_detections`) and ANPR identifies plate (`number_plate_scans`).
3. Driver identity is verified against active movement/pass.
4. System retrieves the open active record from `gate_movements` (blocks exit attempt if no active movement exists).
5. Exit authorization (pass validity / outgoing pass approval) is verified.
6. Outgoing goods dispatch verification (delivery note, seal number) and weighbridge verification (gross/tare/net & variance check) are performed where applicable.
7. Duty Security Officer confirms exit via **Approve Exit**.
8. Barrier release command is dispatched (`barrier_events`), exit timestamp is recorded, active movement is closed in `gate_movements`, and vehicle is removed from **Vehicle Inside Monitoring**.

### 5.5 Security Alert Workflow (Proposal Section 19.4)
1. System detects a triggering security event (blacklisted plate/driver, suspicious perimeter activity, seal/weight variance, expired vehicle/driver document, invalid/reused QR pass, vehicle overstay beyond configured threshold, offline camera, or barrier hardware fault).
2. System creates a `security_alerts` record with severity (`Critical`, `Warning`) and dispatches real-time notification to relevant Security Officers.
3. Officer reviews alert details (linked camera feed, weighbridge ticket, or yard status).
4. Officer acknowledges alert, records investigation notes, and marks alert resolved.
5. Full resolution history is preserved in `security_alerts` and `audit_logs`.

---

## 6. Functional Requirements Catalogue (Proposal Section 12)

| ID | Functional Requirement |
|---|---|
| FR-01 | The system shall authenticate registered users. |
| FR-02 | The system shall support role-based access control (RBAC). |
| FR-03 | The system shall register and manage company and external vehicles. |
| FR-04 | The system shall register and manage drivers. |
| FR-05 | The system shall store vehicle and driver documents. |
| FR-06 | The system shall support ANPR-based number plate recognition. |
| FR-07 | The system shall support AI-based vehicle classification. |
| FR-08 | The system shall support NIC and Company ID scanning. |
| FR-09 | The system shall support OCR-assisted information extraction. |
| FR-10 | The system shall create and manage digital gate passes. |
| FR-11 | The system shall generate QR codes for approved gate passes. |
| FR-12 | The system shall support manager approval workflows. |
| FR-13 | The system shall verify gate passes during entry and exit. |
| FR-14 | The system shall support security officer verification. |
| FR-15 | The system shall record vehicle entry and exit events. |
| FR-16 | The system shall support multiple factory gates. |
| FR-17 | The system shall display live camera feeds where supported. |
| FR-18 | The system shall maintain vehicle movement history. |
| FR-19 | The system shall identify vehicles currently inside the factory. |
| FR-20 | The system shall support goods and delivery management. |
| FR-21 | The system shall store weighbridge transactions. |
| FR-22 | The system shall support visitor registration. |
| FR-23 | The system shall maintain vehicle and driver blacklist records. |
| FR-24 | The system shall generate security alerts. |
| FR-25 | The system shall notify relevant users. |
| FR-26 | The system shall maintain audit logs. |
| FR-27 | The system shall generate reports. |
| FR-28 | The system shall export reports to PDF and Excel. |
| FR-29 | The system shall support system and hardware configuration. |

---

## 7. Non-Functional Requirements (Proposal Section 13 & 21)

### 7.1 Performance
- Common CRUD, search, and verification operations must respond efficiently with indexed, optimized MySQL queries.
- Camera stream processing and AI inference (ANPR, YOLO classification, OCR) must run asynchronously in decoupled Python services so normal web API requests are never blocked.

### 7.2 Security & Privacy
- **Authentication:** Secure login, strong password hashing (bcrypt/Argon2), token/session lifecycle management, account activation/deactivation.
- **Authorization:** Server-side RBAC enforcement on every API endpoint; strict separation of duties between Manager Approval and Security Officer Gate Release.
- **Data Protection:** Encryption at rest for sensitive PII (e.g., full NIC numbers), mandatory masking of NIC numbers (`81245****V`) on general listing/verification screens, private non-public storage for driver photos/ID scans/vehicle documents served via authorized signed/gated endpoints, secure backup management.
- **Application Security:** Strict request validation, CSRF/XSS/SQLi protection, secure session handling, HTTPS on factory LAN where configured.
- **Auditability:** Immutable append-only audit logs capturing user activity, approvals, verifications, barrier events, manual overrides, and configuration changes with before/after values and workstation IP.
- **Physical Safety:** Independent barrier safety interlocks and obstacle detection at hardware controller level; emergency manual release; hardware failure alerts; full manual verification fallback whenever ANPR/OCR fails.

### 7.3 Reliability, Usability, Maintainability & Scalability
- **Reliability:** Graceful handling of LAN/device disconnections, continuous hardware health monitoring (cameras, barriers, scanners, weighbridge), automated database backups, structured error logging, and documented recovery procedures.
- **Usability:** Clear navigation, calm natural industrial interface with accessible contrast, minimal-click gate verification console, responsive desktop-first (`1280px+`) layout with tablet/mobile adaptation.
- **Maintainability:** Modular 5-layer architecture, reusable React components, organized Laravel service layer, documented REST APIs, automated unit/integration/security tests.
- **Scalability:** Support adding gates, cameras, devices, vehicles, users, and future modules without architectural redesign.

---

## 8. Dashboard, Reporting, Audit & Notification Requirements

### 8.1 Main Dashboard Requirements
- **8 KPI Cards:** Vehicles Inside Factory (Company vs. External), Vehicles Entered Today (peak hour), Vehicles Exited Today (avg turnaround & clearance %), Pending Approvals (urgent count), Active Security Alerts (critical count), Visitors Inside (suppliers vs. contractors), Awaiting Verification (gate breakdown), Active Gates (online ratio).
- **Analytics & Charts:** Daily hourly entries vs. exits trend, Incoming vs. Outgoing volume by gate, Vehicle Category split (donut), Department movement, Monthly movement trend, Supplier-wise movement.
- **Operational Panels:** Document & Licence Expiry Alerts, Vehicle Overstay Summary, Hardware Connection Status (ANPR cameras, boom barriers, weighbridge scale, QR & NIC scanners), Recent Vehicle Activities table, Gate Status Overview, Recent Security Alerts, Recent Goods Movement.
- **Quick Actions & Filters:** Date range, Gate filter, Category filter; shortcuts for Create Gate Pass, Register Vehicle, Register Driver, Register Visitor, Pending Approvals, Live Cameras, Open Gate Console.

### 8.2 Reports & Audit Logs Requirements
- **Standard Reports:** Daily Gate Movement Register, Monthly Vehicle Movement Report, Department-wise Report, Vehicle Category Report, Goods Movement Report, Driver History Report, Weighbridge Variance Summary, Security Incidents & Overrides Report.
- **Export Formats:** PDF and Excel (`.xlsx`).
- **Audit Logs:** Searchable and filterable by actor, plate, module, event type, and date range; records timestamp, actor & role, module, action & details, previous/updated values (JSON diff where applicable), and LAN workstation IP.

### 8.3 Notifications & Alerts Requirements
- **Real-Time Delivery:** WebSocket-powered alerts (Laravel Reverb) + persistent in-app notification inbox (`notifications` table) with unread badge counter in top bar and sidebar badges for Pending Approvals and Active Security Alerts.
- **Trigger Events:** New gate pass pending approval -> Manager; Pass approved/rejected/info-requested -> Requester; Blacklist hit, weight/seal variance, overstay (`>4h`), expired doc/licence, invalid/reused QR, offline camera/barrier -> Security Officers & Admins.

---

## 9. Mandatory Negative Test Scenarios (Proposal Section 24.7)

The system must explicitly prevent and gracefully handle all 15 negative scenarios:
1. Vehicle with an invalid gate pass.
2. Driver who does not match the gate pass.
3. Expired vehicle documents (insurance/fitness/registration).
4. Expired driving licence.
5. Blacklisted vehicle.
6. Blacklisted driver.
7. Reused QR code where the pass is single-use.
8. Duplicate entry attempt (vehicle already inside factory).
9. Exit attempt without an active movement record.
10. Camera offline.
11. Low-confidence ANPR result (below configured threshold, e.g., 90%).
12. OCR extraction failure.
13. Network disconnection.
14. Barrier hardware failure.
15. Unauthorized manager approval attempt (RBAC violation or self-approval / wrong role).

---

## 10. Assumptions & Limitations (Proposal Section 29)
- **Assumptions:** Functioning local factory LAN; organization supplies compatible hardware (ANPR/CCTV cameras, ID/QR scanners, barrier controllers, weighbridge) with vendor documentation; factory management defines approval policies; vehicle/driver master data is maintained accurately.
- **Limitations:** ANPR/OCR accuracy depends on lighting, camera angle, plate condition, and document quality; hardware integration depends on manufacturer APIs/SDKs; LAN outages may interrupt live sync (requiring controlled manual operation fallback).
