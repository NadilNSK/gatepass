# Database Design — Smart Factory Vehicle Gate Pass & Access Control Management System (SFGPACS)

**Database Engine:** MySQL 8.0+ (InnoDB, `utf8mb4_unicode_ci`)  
**Source Basis:** Project Proposal v1.0 Section 16 (31 Core Tables + Design Principle + Relationships) & Supplied Stitch UI Designs  
**Last Updated:** 2026-12-30

---

## 1. Fundamental Architectural Principle (Proposal Section 16.1)

> **Strict Separation Between Observations and Authorized Movements:**  
> A camera/ANPR detection is strictly an **observation**, never an authorized entry or exit.
> - `vehicle_detections` (and `number_plate_scans`) store raw camera/AI recognition observations.
> - `gate_movements` stores **only** verified, authorized vehicle entry and exit records confirmed by a Security Officer.
> - `gate_movements` may optionally reference the triggering `vehicle_detection_id`, but a detection alone never opens or closes a movement.

---

## 2. Entity-Relationship Overview

```mermaid
erDiagram
    roles ||--o{ role_permission : has
    permissions ||--o{ role_permission : assigned
    departments ||--o{ users : belongs_to
    roles ||--o{ users : assigned_to
    gates ||--o{ users : assigned_terminal

    companies ||--o{ vehicles : owns
    companies ||--o{ drivers : employs
    departments ||--o{ vehicles : assigned_dept
    vehicles ||--o{ driver_vehicle : linked
    drivers ||--o{ driver_vehicle : linked
    vehicles ||--o{ vehicle_documents : has
    drivers ||--o{ driver_documents : has

    vehicles ||--o{ gate_passes : granted
    drivers ||--o{ gate_passes : assigned
    departments ||--o{ gate_passes : requested_by_dept
    users ||--o{ gate_passes : requested_by
    gate_passes ||--o{ gate_pass_items : contains
    gate_passes ||--o{ approvals : reviewed_in
    gate_passes ||--o{ delivery_notes : references
    delivery_notes ||--o{ goods_items : lists
    gate_passes ||--o{ weighbridge_records : weighed_for

    gates ||--o{ gate_devices : equips
    gates ||--o{ vehicle_detections : observes
    vehicle_detections ||--o{ number_plate_scans : produces
    gates ||--o{ gate_movements : records
    gate_passes ||--o{ gate_movements : authorizes
    vehicles ||--o{ gate_movements : performs
    drivers ||--o{ gate_movements : drives
    gate_movements ||--o{ security_verifications : verified_by
    gate_movements ||--o{ driver_identifications : scanned_in
    gates ||--o{ barrier_events : triggers

    companies ||--o{ visitor_records : represents
    departments ||--o{ visitor_records : hosts
    vehicles ||--o{ blacklist_records : restricted
    drivers ||--o{ blacklist_records : restricted
    gates ||--o{ security_alerts : raises
    users ||--o{ notifications : receives
    users ||--o{ audit_logs : performs
```

---

## 3. Core Tables Inventory (31 Planned Tables + Supporting Pivot Tables)

### A. Identity, RBAC & Organization (Tables 1–5 + Pivot)

| # | Table | Key Columns & Constraints | Purpose |
|---|---|---|---|
| 1 | `users` | `id` (PK), `employee_id` (UNIQUE), `name`, `email` (UNIQUE), `password` (hashed), `role_id` (FK -> `roles`), `department_id` (FK nullable -> `departments`), `assigned_gate_id` (FK nullable -> `gates`), `phone`, `avatar_media_id` (FK nullable), `status` (`active`, `on_shift`, `off_shift`, `inactive`, `suspended`), `last_login_at`, `last_login_ip`, timestamps, soft-delete | System user accounts & shift status |
| 2 | `roles` | `id` (PK), `name` (UNIQUE), `slug` (UNIQUE), `description`, `is_system`, timestamps | User roles (`super_admin`, `admin`, `security_officer`, `manager`, `department_staff`, `report_viewer`, plus operational scopes) |
| 3 | `permissions` | `id` (PK), `name` (UNIQUE), `slug` (UNIQUE), `module`, `description`, timestamps | Granular action permissions enforced on backend |
| — | `role_permission` *(supporting pivot)* | `role_id` (FK), `permission_id` (FK), composite PK `(role_id, permission_id)` | Many-to-many role-to-permission mapping |
| 4 | `departments` | `id` (PK), `code` (UNIQUE), `name`, `manager_user_id` (FK nullable -> `users`), `status`, timestamps | Factory departments (Warehouse, Production, Administration, Maintenance, Security, Finance) |
| 5 | `companies` | `id` (PK), `name`, `registration_no` (nullable), `type` (`internal`, `supplier`, `contractor`, `logistics`, `visitor_org`), `contact_person`, `phone`, `email`, `address`, `agreement_status` (`approved`, `suspended`, `inactive`), timestamps | External logistics companies, suppliers, and contractors |

### B. Fleet & Driver Registry (Tables 6–10)

| # | Table | Key Columns & Constraints | Purpose |
|---|---|---|---|
| 6 | `vehicles` | `id` (PK), `plate_number` (UNIQUE, normalized uppercase), `ownership_type` (`company`, `external`), `category` (`truck`, `lorry`, `van`, `car`, `tanker`, `container_truck`, `other`), `make`, `model`, `color`, `company_id` (FK nullable -> `companies`), `department_id` (FK nullable -> `departments`), `tare_weight_kg` (DECIMAL nullable), `compliance_status` (`compliant`, `expiring`, `doc_expired`, `blacklisted`, `inactive`), `is_blacklisted` (BOOLEAN default false), timestamps, soft-delete | Company and external vehicle master registry |
| 7 | `drivers` | `id` (PK), `full_name`, `nic_encrypted` (TEXT encrypted), `nic_hash` (CHAR(64) UNIQUE indexed for exact lookup), `nic_masked` (VARCHAR e.g. `81245****V`), `company_id_number` (nullable), `driver_type` (`company`, `external`), `company_id` (FK nullable), `phone`, `licence_number` (UNIQUE), `licence_expiry_date` (DATE), `photo_media_id` (FK nullable -> `media_files`), `status` (`verified`, `pending`, `licence_expired`, `suspended`, `blacklisted`), `is_blacklisted` (BOOLEAN default false), timestamps, soft-delete | Driver profiles with encrypted & masked NIC compliance |
| 8 | `driver_vehicle` | `id` (PK), `driver_id` (FK -> `drivers`), `vehicle_id` (FK -> `vehicles`), `is_primary` (BOOLEAN), `assigned_at`, `unassigned_at`, UNIQUE `(driver_id, vehicle_id)` | Many-to-many driver-vehicle associations |
| 9 | `vehicle_documents` | `id` (PK), `vehicle_id` (FK), `document_type` (`insurance`, `registration`, `fitness`, `permit`, `other`), `document_number`, `issue_date`, `expiry_date` (DATE indexed), `media_file_id` (FK -> `media_files`), `verification_status` (`valid`, `expiring`, `expired`, `pending`), `verified_by` (FK nullable -> `users`), timestamps | Vehicle compliance documents & expiry tracking |
| 10 | `driver_documents` | `id` (PK), `driver_id` (FK), `document_type` (`nic`, `company_id`, `driving_licence`, `safety_clearance`, `other`), `document_number_masked`, `issue_date`, `expiry_date` (DATE indexed), `media_file_id` (FK -> `media_files`), `verification_status` (`valid`, `expiring`, `expired`, `pending`), `verified_by` (FK nullable -> `users`), timestamps | Driver ID and licence scans & expiry tracking |

### C. Gates & Connected Hardware (Tables 11–12)

| # | Table | Key Columns & Constraints | Purpose |
|---|---|---|---|
| 11 | `gates` | `id` (PK), `code` (UNIQUE e.g. `G-01`), `name` (e.g. `Main Gate`), `gate_type` (`main`, `goods`, `staff`, `dispatch`), `direction_mode` (`entry`, `exit`, `bidirectional`), `barrier_state` (`locked`, `ready`, `opening`, `open`, `closing`, `fault`), `status` (`online`, `offline`, `maintenance`), `assigned_zone`, timestamps | Multi-gate factory configuration & live state |
| 12 | `gate_devices` | `id` (PK), `gate_id` (FK), `device_code` (UNIQUE e.g. `CAM-G01-IN`, `WB-01`), `name`, `device_type` (`anpr_camera`, `cctv_camera`, `id_scanner`, `qr_scanner`, `boom_barrier`, `weighbridge`), `protocol` (`rtsp`, `onvif`, `http_api`, `usb_hid`, `usb_sdk`, `modbus_tcp`, `relay_plc`, `rs232`, `rs485`, `tcp`), `endpoint_address` (IP/port/COM), `config_json` (non-secret device settings), `health_status` (`online`, `offline`, `alert`, `calibrated`, `fault`), `last_heartbeat_at`, timestamps | Connected LAN/serial hardware inventory & health |

### D. Gate Passes, Approvals & Verified Movements (Tables 13–17)

| # | Table | Key Columns & Constraints | Purpose |
|---|---|---|---|
| 13 | `gate_passes` | `id` (PK), `pass_code` (UNIQUE e.g. `GP-2026-0842`), `pass_type` (`delivery`, `raw_material`, `dispatch`, `internal_transfer`, `maintenance`, `visitor`, `company_vehicle`), `direction` (`incoming`, `outgoing`, `both`), `vehicle_id` (FK -> `vehicles`), `driver_id` (FK -> `drivers`), `department_id` (FK -> `departments`), `requested_by` (FK -> `users`), `purpose`, `is_urgent` (BOOLEAN default false), `single_use` (BOOLEAN default true), `valid_from` (DATETIME), `valid_until` (DATETIME indexed), `qr_token_hash` (CHAR(64) UNIQUE nullable), `qr_issued_at`, `qr_used_at`, `status` (`draft`, `pending_approval`, `info_requested`, `approved`, `rejected`, `active_inside`, `completed`, `expired`, `cancelled`, `revoked`), `expected_duration_minutes`, timestamps | Digital gate pass lifecycle & QR token authority |
| 14 | `gate_pass_items` | `id` (PK), `gate_pass_id` (FK), `item_description`, `quantity` (DECIMAL), `unit`, `declared_weight_kg` (DECIMAL nullable), `reference_code` (DN/PO/SO), timestamps | Goods line items linked directly to a gate pass |
| 15 | `approvals` | `id` (PK), `gate_pass_id` (FK), `approver_id` (FK -> `users`), `stage` (`department_manager`, `secondary_manager`), `decision` (`pending`, `approved`, `rejected`, `info_requested`), `comments`, `decided_at`, timestamps | Full manager approval & rejection decision history |
| 16 | `gate_movements` | `id` (PK), `gate_pass_id` (FK nullable -> `gate_passes`), `vehicle_id` (FK -> `vehicles`), `driver_id` (FK -> `drivers`), `entry_gate_id` (FK -> `gates`), `exit_gate_id` (FK nullable -> `gates`), `entry_detection_id` (FK nullable -> `vehicle_detections`), `exit_detection_id` (FK nullable -> `vehicle_detections`), `entry_verified_by` (FK -> `users`), `exit_verified_by` (FK nullable -> `users`), `assigned_zone`, `entry_time` (DATETIME indexed), `expected_exit_time` (DATETIME nullable), `exit_time` (DATETIME nullable indexed), `status` (`inside`, `exited`, `overstay`, `rejected_entry`, `emergency_override`), `is_overstay` (BOOLEAN default false), `notes`, timestamps | **Authoritative** entry/exit ledger and "Vehicles Inside" source of truth (unique/transactional guard preventing duplicate active `inside` records per vehicle) |
| 17 | `security_verifications` | `id` (PK), `gate_movement_id` (FK nullable), `gate_pass_id` (FK nullable), `gate_id` (FK), `verification_type` (`entry`, `exit`), `officer_id` (FK -> `users`), `check_vehicle_reg` (BOOLEAN), `check_driver_identity` (BOOLEAN), `check_licence_valid` (BOOLEAN), `check_pass_valid` (BOOLEAN), `check_manager_approval` (BOOLEAN), `check_not_blacklisted` (BOOLEAN), `check_supporting_docs` (BOOLEAN), `decision` (`approved`, `rejected`, `manual_override`), `rejection_or_override_reason`, `verified_at`, timestamps | 7-point Security Officer checklist & authorization evidence |

### E. AI Observations, ID Scans & Media (Tables 18–21)

| # | Table | Key Columns & Constraints | Purpose |
|---|---|---|---|
| 18 | `vehicle_detections` | `id` (PK), `gate_id` (FK), `device_id` (FK -> `gate_devices`), `detected_at` (DATETIME indexed), `ai_vehicle_category`, `classification_confidence` (DECIMAL(5,2)), `matched_vehicle_id` (FK nullable -> `vehicles`), `snapshot_media_id` (FK nullable -> `media_files`), `status` (`new`, `linked`, `dismissed`, `alert_triggered`), timestamps | Raw camera/AI vehicle detection observations |
| 19 | `number_plate_scans` | `id` (PK), `vehicle_detection_id` (FK -> `vehicle_detections`), `gate_id` (FK), `device_id` (FK), `raw_plate_text`, `normalized_plate` (indexed), `confidence_score` (DECIMAL(5,2)), `is_low_confidence` (BOOLEAN), `plate_crop_media_id` (FK nullable), `scanned_at`, timestamps | ANPR plate recognition outputs & confidence scores |
| 20 | `driver_identifications` | `id` (PK), `gate_movement_id` (FK nullable), `gate_id` (FK), `device_id` (FK nullable), `driver_id` (FK nullable -> `drivers`), `id_type` (`nic`, `company_id`, `driving_licence`, `manual`), `ocr_extracted_json` (encrypted), `ocr_confidence` (DECIMAL(5,2) nullable), `match_status` (`matched`, `mismatch`, `unregistered`, `ocr_failed`, `manual_verified`), `scan_media_id` (FK nullable), `live_photo_media_id` (FK nullable), `scanned_at`, timestamps | Driver ID scanner & OCR verification records |
| 21 | `media_files` | `id` (PK), `uuid` (UNIQUE), `disk` (`private_local`), `storage_path`, `original_filename`, `mime_type`, `size_bytes`, `sha256_checksum`, `category` (`anpr_snapshot`, `plate_crop`, `driver_photo`, `id_scan`, `vehicle_doc`, `driver_doc`, `delivery_note`, `nvr_clip`, `blacklist_evidence`), `uploaded_by` (FK nullable), `retention_until` (DATE nullable), timestamps | Centralized private media metadata & controlled access tracking |

### F. Goods, Weighbridge & Visitors (Tables 22–24, 31)

| # | Table | Key Columns & Constraints | Purpose |
|---|---|---|---|
| 22 | `delivery_notes` | `id` (PK), `dn_number` (UNIQUE e.g. `DN-88412`), `po_or_so_number`, `gate_pass_id` (FK nullable), `gate_movement_id` (FK nullable), `direction` (`incoming`, `outgoing`), `company_id` (FK -> `companies`), `department_id` (FK -> `departments`), `seal_number`, `assigned_bay`, `declared_total_weight_kg` (DECIMAL nullable), `inspection_status` (`at_main_gate`, `pending_manager`, `verified_sealed`, `seal_mismatch`, `dispatched`, `hold`), `verified_by` (FK nullable -> `users`), `verified_at`, `attachment_media_id` (FK nullable), `notes`, timestamps | Incoming/outgoing goods manifests & cargo seal records |
| 23 | `goods_items` | `id` (PK), `delivery_note_id` (FK -> `delivery_notes`), `item_name`, `description`, `category`, `quantity` (DECIMAL), `unit`, `declared_weight_kg` (DECIMAL nullable), `verified_quantity` (DECIMAL nullable), `discrepancy_notes`, timestamps | Detailed cargo items inside each delivery note |
| 24 | `weighbridge_records` | `id` (PK), `ticket_number` (UNIQUE e.g. `WB-2026-1194`), `gate_pass_id` (FK nullable), `gate_movement_id` (FK nullable), `delivery_note_id` (FK nullable), `vehicle_id` (FK -> `vehicles`), `device_id` (FK -> `gate_devices`), `operator_id` (FK -> `users`), `weighing_type` (`incoming`, `outgoing`, `internal_transfer`), `gross_weight_kg` (DECIMAL(10,2)), `tare_weight_kg` (DECIMAL(10,2)), `net_weight_kg` (DECIMAL(10,2)), `declared_weight_kg` (DECIMAL(10,2) nullable), `variance_percent` (DECIMAL(6,2) nullable), `status` (`matched`, `variance_flagged`, `voided`), `weighed_at`, timestamps | Weighbridge load transactions & variance checks |
| 31 | `visitor_records` | `id` (PK), `badge_code` (UNIQUE e.g. `VIS-2026-304`), `full_name`, `nic_encrypted` (TEXT), `nic_hash` (CHAR(64) indexed), `nic_masked` (VARCHAR), `phone`, `company_id` (FK nullable -> `companies`), `visitor_category` (`contractor`, `business_guest`, `supplier`, `inspector`, `audit`), `host_user_id` (FK nullable -> `users`), `host_name`, `department_id` (FK -> `departments`), `vehicle_plate` (nullable / `Walk-In`), `photo_media_id` (FK nullable), `qr_token_hash` (CHAR(64) UNIQUE nullable), `expected_arrival_at`, `check_in_at`, `check_out_at`, `status` (`pre_registered`, `checked_in`, `checked_out`, `cancelled`, `denied`), timestamps | Visitor & contractor pre-registration, QR badge & check-in/out log |

### G. Security, Alerts, Notifications, Audit & Configuration (Tables 25–30)

| # | Table | Key Columns & Constraints | Purpose |
|---|---|---|---|
| 25 | `blacklist_records` | `id` (PK), `entity_type` (`vehicle`, `driver`), `vehicle_id` (FK nullable), `driver_id` (FK nullable), `identifier_snapshot` (plate or masked NIC), `reason`, `evidence_media_id` (FK nullable), `added_by` (FK -> `users`), `effective_from` (DATE), `effective_until` (DATE nullable — NULL = Permanent), `status` (`blocked`, `suspended`, `under_review`, `deactivated`), `deactivated_by` (FK nullable), `deactivated_at`, `deactivation_reason`, timestamps | Blacklisted vehicles & drivers with evidence and lifecycle |
| 26 | `security_alerts` | `id` (PK), `alert_code` (UNIQUE e.g. `ALT-2026-091`), `alert_type` (`blacklist_attempt`, `suspicious_activity`, `expired_document`, `invalid_pass`, `reused_qr`, `overstay`, `seal_weight_variance`, `camera_offline`, `barrier_fault`, `manual_override`), `severity` (`critical`, `warning`, `info`), `gate_id` (FK nullable), `device_id` (FK nullable), `vehicle_id` (FK nullable), `driver_id` (FK nullable), `gate_pass_id` (FK nullable), `gate_movement_id` (FK nullable), `weighbridge_record_id` (FK nullable), `title`, `description`, `status` (`active`, `acknowledged`, `investigating`, `resolved`), `acknowledged_by` (FK nullable), `acknowledged_at`, `investigation_notes`, `resolved_by` (FK nullable), `resolved_at`, `resolution_notes`, timestamps | Security incident queue & full resolution trail |
| 27 | `notifications` | `id` (PK), `user_id` (FK -> `users`), `type`, `title`, `message`, `severity`, `reference_type`, `reference_id`, `read_at` (DATETIME nullable), `created_at` | Targeted real-time & persistent user notifications |
| 28 | `audit_logs` | `id` (PK), `actor_user_id` (FK nullable -> `users`), `actor_name_snapshot`, `actor_role_snapshot`, `module`, `action`, `entity_type`, `entity_id`, `summary`, `old_values_json` (JSON nullable), `new_values_json` (JSON nullable), `workstation_ip` (VARCHAR(45)), `user_agent`, `created_at` (indexed) | Append-only immutable audit trail (no `UPDATE`/`DELETE` in app layer) |
| 29 | `system_settings` | `id` (PK), `group` (`company`, `policy`, `notification`, `security`, `backup`, `hardware`), `setting_key` (UNIQUE), `setting_value` (TEXT/JSON), `value_type` (`string`, `int`, `float`, `bool`, `json`), `updated_by` (FK nullable), timestamps | System-wide policies (`overstay_hours=4`, `weighbridge_variance_pct=1.5`, `anpr_confidence_pct=90`, `enforce_two_stage_approval=true`, etc.) |
| 30 | `barrier_events` | `id` (PK), `gate_id` (FK), `device_id` (FK -> `gate_devices`), `gate_movement_id` (FK nullable), `security_verification_id` (FK nullable), `triggered_by` (FK nullable -> `users`), `command_type` (`open_entry`, `open_exit`, `manual_override_open`, `emergency_lock`, `close`, `fault_detected`), `previous_state`, `new_state`, `reason`, `acknowledged_by_hardware` (BOOLEAN), `occurred_at` (DATETIME indexed), timestamps | Complete physical barrier command & fault event log |

---

## 4. Data Integrity, Indexing & Security Controls

1. **Duplicate Movement Prevention:** Before creating an `inside` movement in `gate_movements`, backend wraps verification in a DB transaction (`SELECT ... FOR UPDATE` on `vehicles`) verifying no open movement (`exit_time IS NULL` and `status IN ('inside','overstay')`) exists for that `vehicle_id`.
2. **Single-Use QR Protection:** `gate_passes.qr_token_hash` stores a SHA-256 hash of the signed pass token; single-use passes atomically stamp `qr_used_at` inside the entry verification transaction, rejecting any replay attempt and triggering a `reused_qr` security alert.
3. **NIC Privacy & Searchability:** Full NIC strings are encrypted using Laravel's AES-256-CBC application encryption (`nic_encrypted`), accompanied by an HMAC-SHA256 keyed hash (`nic_hash`) for exact indexed lookups and `nic_masked` (`81245****V`) for safe UI rendering and audit summaries.
4. **Immutable Audit Logs:** Application services only execute `INSERT` on `audit_logs`; no update or delete endpoints exist, and sensitive fields (passwords, raw NICs, tokens) are stripped/masked before writing `old_values_json` / `new_values_json`.
5. **High-Frequency Indexes:** Composite indexes on `gate_movements(status, entry_time)`, `gate_movements(vehicle_id, exit_time)`, `vehicle_detections(gate_id, detected_at)`, `number_plate_scans(normalized_plate, scanned_at)`, `security_alerts(status, severity, created_at)`, `audit_logs(module, created_at)`, and `gate_passes(status, valid_until)`.
