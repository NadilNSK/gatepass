# UI Design Reference — SFGPACS Natural Industrial Enterprise

**Source Basis:** Supplied Google Stitch UI Design Package (`stitch_smart_factory_gate_access_system.zip` — `sfgpacs_design_system.md` + 18 high-fidelity HTML/PNG screens) and Proposal Section 18 (`https://stitch.google.com/projects/3275149144485628023`).  
**Last Updated:** 2026-12-30

---

## 1. Visual Philosophy & Design Guardrails

SFGPACS follows a **Natural Industrial Enterprise** design philosophy built for long-shift operational clarity by security officers, department managers, warehouse/weighbridge staff, and administrators.

### Strict Visual Rules
- **Calm, Grounded Natural Palette:** Deep Forest Green (`#34483C`) anchors navigation and primary actions; Warm Ivory (`#F3F2ED`) grounds the workspace canvas; Pure White (`#FFFFFF`) elevates cards, forms, and data tables; Natural Sand (`#C5A878`) provides restrained highlights.
- **Zero Visual Noise:** **NO** futuristic AI-style gradients, neon accents, dark-mode-only cyberpunk themes, glowing borders, heavy drop shadows, or backdrop-blur glassmorphism.
- **Semantic Discipline:** Semantic green (`#527A5A`), amber (`#C28B3C`), and red (`#B94B45`) are reserved strictly for operational states (compliance, warnings/pending, critical alerts/blacklists).
- **Clear AI vs. Human Boundary:** Always visually distinguish automated ANPR suggestions (`AI Detected: 98.4%` — advisory notice) from human security authorization (`Security Officer Verified` / `Approve Entry & Open Barrier`).
- **Privacy by Design in UI:** National Identity Card (NIC) numbers are masked (`81245****V`) in all general tables, lists, and gate screens.

---

## 2. Design Tokens

### 2.1 Color Palette (Exact Tailwind Token Map)

| Token Name | Hex | Role / Usage |
|---|---|---|
| `primary` / `forest-green` | `#34483C` | Persistent left sidebar background, primary CTA buttons, primary chart series |
| `primary-hover` | `#213529` | Primary button hover state, sidebar hover/borders |
| `on-primary` | `#FFFFFF` | Text & icons on Forest Green surfaces |
| `primary-container` | `#D1E8D8` | Soft green highlight container (`on-primary-container`: `#0C1F15`) |
| `secondary` / `sage-green` | `#788675` | Secondary chart series, muted accents (`on-secondary`: `#1A1A1A`) |
| `secondary-container` | `#D8E7D3` | Active sidebar navigation pill background (`on-secondary-container`: `#121E12`) |
| `background` / `warm-ivory` | `#F3F2ED` | Main application canvas background |
| `surface` / `pure-white` | `#FFFFFF` | Cards, tables, forms, top bar, modals |
| `surface-container-low` | `#F8F7F4` | Table headers, recessed stat boxes, subtle inset panels |
| `surface-container` | `#EDEFE8` | Neutral chips/tags, inactive pill fills |
| `surface-container-high` | `#E3E4DC` | Subtle progress bar tracks |
| `on-background` / `on-surface` / `charcoal` | `#343A35` | Primary body copy, headings, KPI values |
| `on-surface-variant` | `#5A605A` | Secondary labels, helper text, subtitles |
| `muted-grey` | `#858B84` | Timestamps, table metadata, subtle icons |
| `outline` / `light-border` | `#E3E4DC` | `1px` card borders, table row dividers, header border |
| `outline-variant` | `#C2C8C0` | Input borders, secondary outline button borders |
| `sand` / `natural-sand` | `#C5A878` | Brand shield icon accent, pending approval badge, secondary chart bar (`sand-container`: `#FFEED8`, `on-sand-container`: `#271900`) |
| `success` | `#527A5A` | Verified/Compliant/Online indicators (`success-container`: `#E6F5E1`, `on-success-container`: `#10381D`) |
| `warning` | `#C28B3C` | Pending/Expiring/Overstay warning states (`warning-container`: `#FFEEDD`, `on-warning-container`: `#452B00`) |
| `danger` | `#B94B45` | Critical alerts, Blacklisted, Expired, Reject actions (`danger-container`: `#FFEDEB`, `on-danger-container`: `#410003`) |

### 2.2 Typography Scale

- **Display / Headings / KPIs:** `Manrope` (weights `600`, `700`)
- **UI Body / Forms / Tables / Labels:** `Inter` (weights `400`, `500`, `600`)
- **Plates, Pass IDs, Timestamps, Weights, IPs:** `JetBrains Mono` (weights `500`, `600`, always with `tabular-nums`)
- **Icons:** `Material Symbols Outlined` (`18px`–`20px` standard inline icon size)

| Token | Font | Size / Line Height | Weight | Tracking | Typical Usage |
|---|---|---|---|---|---|
| `display-lg` | Manrope | `32px / 40px` | 700 | `-0.5px` | Large KPI numbers, live weighbridge readout |
| `headline-lg` | Manrope | `24px / 32px` | 700 | `-0.25px` | Page titles (`Factory Access Operations Overview`) |
| `headline-md` | Manrope | `18px / 26px` | 600 | `-0.1px` | Card section headings |
| `title-md` | Manrope | `15px / 22px` | 600 | `0px` | Sub-panel titles, brand title (`SFGPACS`) |
| `body-md` | Inter | `14px / 20px` | 400 | `0px` | Standard body text, form inputs, table primary cells |
| `body-sm` | Inter | `13px / 18px` | 400 | `0px` | Page subtitles, table secondary lines |
| `label-lg` | Inter | `14px / 20px` | 600 | `0px` | Primary button labels, form field labels |
| `label-md` | Inter | `12px / 16px` | 600 | `0.2px` | Sidebar nav items, table column headers, badges |
| `label-sm` | Inter | `12px / 14px` | 600 | `0.4px` | Sidebar section headers (uppercase), compact chips |
| `mono-md` | JetBrains Mono | `13px / 18px` | 600 | `0.2px` | License plates (`WP KX-4567`), Pass IDs (`GP-2026-0842`) |
| `mono-sm` | JetBrains Mono | `12px / 16px` | 500 | `0.2px` | Timestamps, IP addresses, baud rate, masked NIC |

### 2.3 Spacing, Radii, Elevation & Motion

- **Spacing Scale:** `xs: 4px`, `sm: 8px`, `md: 16px`, `lg: 24px`, `xl: 32px`, `2xl: 48px`.
- **Workspace Padding:** `24px` (`p-lg`) outer content padding; `16px`–`24px` grid gutters.
- **Corner Radii:** `sm: 4px`, `DEFAULT: 8px` (buttons, inputs, nav items), `md: 10px`, `lg: 12px` (cards, operational panels), `xl: 16px` (auth card), `full: 9999px` (status pills, counters, avatars).
- **Elevation:** Flat tonal layering (`#FFFFFF` cards on `#F3F2ED` canvas) framed by `1px solid #E3E4DC` borders + subtle ambient shadow (`0 1px 2px rgba(52, 58, 53, 0.04)`). Critical alert cards use a crisp `1px solid #B94B45` outline on white surface.
- **Motion:** State transitions `120ms ease-out`; surface/drawer enter `200ms cubic-bezier(0.2, 0, 0, 1)`; exit `150ms cubic-bezier(0.3, 0, 1, 1)`. Zero decorative looping animations.

---

## 3. Global Application Shell & Navigation Architecture

All 17 authenticated screens share a consistent two-column enterprise shell (Sign In uses a centered standalone canvas):

### 3.1 Persistent Left Sidebar (`w-64` / `256px` desktop, collapsible to `72px` compact, drawer on mobile)
- **Surface:** Forest Green (`#34483C`), right border `#213529`.
- **Brand Header (`64px` height):** Shield icon (`verified_user` in Natural Sand) + `SFGPACS` / `Gate & Access Control` + collapse toggle button (`dock_to_right`).
- **3 Grouped Navigation Sections (17 routes):**
  1. **OPERATIONS**
     - `Dashboard` (`dashboard`)
     - `Gate Operations` (`security`)
     - `Live Monitoring` (`videocam`)
  2. **FLEET & PASSES**
     - `Vehicle Management` (`local_shipping`)
     - `Driver Management` (`badge`)
     - `Gate Pass Management` (`qr_code_2`)
     - `Approvals` (`task_alt`) — with numeric Natural Sand badge (pending count)
     - `Goods & Deliveries` (`inventory_2`)
     - `Weighbridge` (`scale`)
     - `Visitor Management` (`group`)
     - `Vehicle Inside Monitoring` (`directions_car`)
  3. **SECURITY & ADMIN**
     - `Security Alerts` (`warning`) — with numeric Danger red badge (active count)
     - `Blacklist Management` (`block`)
     - `Reports & Analytics` (`bar_chart`)
     - `User Management` (`manage_accounts`)
     - `Audit Logs` (`history`)
     - `System Settings` (`settings`)
- **Active Item Style:** `bg-secondary-container` (`#D8E7D3`) with `text-on-secondary-container` (`#121E12`), `rounded` (`8px`).
- **Sidebar Footer:** Authenticated user avatar, full name, and role title on `bg-primary-hover/50`.

### 3.2 Sticky Top Header Bar (`h-16` / `64px`)
- **Surface:** Pure White (`#FFFFFF`), bottom border `1px solid #E3E4DC`.
- **Left:** Breadcrumb (`SFGPACS > Current Module Name`).
- **Center/Right Utilities:**
  - Global quick search input (`Search plate, pass ID, driver...`) on primary operational screens.
  - Active Gate / Hardware status pill (e.g., `● Main Gate (G-01) · Online` or `● Weighbridge WB-01 · Calibrated` in `success-container`).
  - Live factory local date & 24-hour clock (`30 Dec 2026 · 10:14` in `JetBrains Mono`).
  - Notification bell button with unread red counter badge.
  - User profile dropdown / `Logout` button.

---

## 4. Reusable Component Library

| Component | Design Specification |
|---|---|
| **KPI Stat Card** | White card (`rounded-lg`, `1px solid #E3E4DC`), label (`body-sm`/`label-sm`), bold Manrope metric (`display-lg`/`headline-lg`), optional icon tile top-right, contextual sub-caption and semantic pill (`+4 vs avg`, `3 urgent`, `1 Critical`, `100% Online`). |
| **Buttons** | Explicit verb-object labels (`Register Vehicle`, `Approve Pass`, `Approve Entry & Open Barrier`, `Reject Access`, `Capture Weighment Ticket`). Variants: Primary (`bg-primary text-white`), Secondary Outline (`bg-surface border-outline-variant text-charcoal`), Danger (`bg-danger text-white`), Danger Outline (`border-danger text-danger`), Disabled/Locked (`bg-muted-grey/60 cursor-not-allowed`). |
| **Status Badges** | Rounded pill (`rounded-full` or `rounded-[6px]`), `label-md`/`label-sm` text: Success (`Compliant`, `Verified`, `Approved`, `Active Inside`, `Matched`, `Checked In`, `Online`), Warning (`Pending Approval`, `Awaiting Check`, `At Main Gate`, `Pre-Registered`, `Under Review`, `Doc Expired`), Danger (`Blacklisted`, `Critical`, `Licence Expired`, `Overstay`, `Seal Mismatch`, `Blocked`, `-4.2% Variance`), Neutral (`Exited`, `Checked Out`, `Off Shift`). |
| **Filter Toolbar** | White rounded bar containing search input (`rounded`, `border-outline-variant`), dropdown `<select>` filters (Ownership, Status, Gate, Department, Zone, Duration, Date Range), and right-aligned item count (`Showing 6 of 184 vehicles`). |
| **Enterprise Data Table** | White card wrapper (`rounded-lg border-outline overflow-hidden`), `surface-container-low` uppercase `label-sm` column headers, comfortable row padding, horizontal `1px solid #E3E4DC` row dividers, `JetBrains Mono` for plates/IDs/weights/timestamps/IPs, right-aligned contextual row actions (`View Details`, `Update Docs`, `View QR`, `Profile`). |
| **Forms & Controls** | Clear `label-lg`/`label-md` labels above `8px`-radius white inputs, focus ring in Forest Green (`#34483C`), inline validation messages in `#B94B45`, masked NIC notice where applicable, custom checkboxes/toggles for checklists & policy flags. |
| **Charts & Progress Bars** | Clean SVG/canvas line charts (Entries vs. Exits), dual-segment horizontal stacked bars (Incoming vs. Outgoing by Gate), donut chart (Vehicle Category Split), single-color Forest/Sage/Sand horizontal progress bars — zero glossy 3D effects or gradients. |

---

## 5. Screen-by-Screen UI Inventory (All 18 Stitch Screens)

| # | Screen | Key Layout & Functional Elements |
|---|---|---|
| 1 | **Sign In** (`sfgpacs_sign_in`) | Standalone Warm Ivory canvas. Top bar: SFGPACS logo left, `● Factory LAN · Online` pill right. Centered white card (`rounded-xl`): `Employee ID or Email`, `Password`, `Assigned Gate Terminal` dropdown, `Remember terminal assignment` + shift hours (`Day 06:00–18:00`), Forest Green `Sign In to SFGPACS` button, audit-log notice box. Footer: version/LAN deployment + IT Security contact. |
| 2 | **Main Dashboard** (`sfgpacs_main_dashboard`) | Header with `Live Cameras` & `Open Gate Console` CTAs. Filter bar (Date, Gate, Category) + 5 Quick-Action chips (`Create Gate Pass`, `Register Vehicle`, `Register Driver`, `Register Visitor`, `Pending Approvals (7)`). 2×4 grid of 8 KPI cards. Row 1 charts: Daily Vehicle Movement (line) + Incoming vs Outgoing by Gate (stacked bars). Row 2 charts (4-col): Vehicle Category Split (donut), Department Movement, Monthly Movement Trend, Supplier-Wise Movement. Row 3 (3-col): Document & Licence Alerts, Vehicle Overstay Summary, Hardware Connection health. Bottom 2-col: Recent Vehicle Activities table + Recent Goods Movement (left); Gate Status Overview + Recent Security Alerts (right). |
| 3 | **Gate Operations** (`sfgpacs_gate_operations`) | Header with status pill (`Security Verification Required`), `Incoming Entry` / `Outgoing Exit` segmented switch, state selector, and `Manual Identification` fallback button. 5-step horizontal progress stepper (`1. ANPR Detection -> 2. Driver ID Scan -> 3. Manager Approval -> 4. Security Officer -> 5. Barrier Release`). 3-column operational workspace: **Col 1 (Vehicle Detection):** Live gate camera feed (`CAM-G01-IN`), cropped plate thumbnail + `ANPR Detected Plate` + confidence badge (`98.4%`) + category, advisory disclaimer box, `Capture Image` & `Verify Vehicle` buttons. **Col 2 (Driver Identification & Gate Pass Verification):** Driver photo, name, company, masked NIC, contact, licence expiry, ID scan status, `Scan ID`, `Capture Driver Photo`, `Verify Driver Identity`; below it: Gate Pass card (`GP-2026-0842`, `QR Valid`), vehicle/driver match, department, validity window, visit purpose, manager approval signature, `Scan QR Code` & `Vehicle History`. **Col 3 (Security Checklist & Barrier Control):** 7-item interactive checklist (`5 / 7 Verified`), Barrier Control panel (`LOCKED`, state indicators `Locked · Ready · Opening · Open · Closing · Fault`), locked/unlocked `Approve Entry & Open Barrier`, `Approve Exit`, `Reject Access` buttons, plus `Emergency Manual Override` card requiring supervisor reason & audit log. |
| 4 | **Live Monitoring** (`sfgpacs_live_monitoring`) | Gate filter tabs (`All Gates (4)`, `Main Gate`, `Goods Entrance`, `Staff Gate`, `Dispatch Gate`). Main 2×2 camera feed grid (camera ID, LAN IP, type, resolution/FPS, `Online · REC` / `Alert · REC` pill, live frame with `Expand`, footer showing last ANPR plate/confidence/timestamp). Right column: `Suspicious Activity` alert cards + `Recent ANPR & Gate Events` feed. Bottom full-width card: `Recording Management & Event Playback` (camera filter, date picker, playback timeline scrubber, clip table with `Play`/`Download`). |
| 5 | **Vehicle Management** (`sfgpacs_vehicle_management`) | Top-right `+ Register Vehicle` CTA. 4 KPI cards (`Total Registered`, `Active & Compliant`, `Expiring / Expired Docs`, `Blacklisted`). Filter bar (search, ownership dropdown, status dropdown, result count). Data table: `Plate Number`, `Category & Model`, `Ownership / Company`, `Insurance & Fitness`, `Status`, `Actions` (`View Details`, `Update Docs`, `View Record`). |
| 6 | **Driver Management** (`sfgpacs_driver_management`) | Top-right `+ Register Driver` CTA. 4 KPI cards (`Verified Drivers`, `Valid Licences`, `Expired / Expiring Licences`, `Suspended / Blocked`). Filter bar with `NIC numbers are masked for privacy compliance` notice. Data table: `Driver` (avatar + name + company), `Masked NIC`, `Licence No. & Expiry`, `Assigned Vehicle`, `Status`, `Actions` (`Profile`, `Renew Hold`). |
| 7 | **Gate Pass Management** (`sfgpacs_gate_pass_management`) | Top-right `Create Gate Pass` (QR icon) CTA. 4 KPI cards (`Active Today`, `Pending Manager Sign-Off`, `Completed / Closed`, `Expired / Revoked`). Data table: `Pass ID`, `Vehicle & Driver`, `Type & Direction`, `Department`, `Validity Window`, `Status`, `QR / Actions` (`View QR`, `Review`). |
| 8 | **Approval Management** (`sfgpacs_approval_management`) | Header summary pill (`7 Pending · 3 Urgent`). 2-column layout: Left (`Pending Approval Requests` list with department filter; each card shows Pass ID, `Urgent` & Department badges, Plate + Driver + Company, cargo/purpose + DN + validity window, and `Reject` / `Approve Pass` buttons — plus Request Info capability per Proposal); Right (`Two-Stage Access Policy` explainer card emphasizing separation of duties between Manager Approval and Security Verification). |
| 9 | **Goods & Deliveries** (`sfgpacs_goods_deliveries`) | Top-right `+ Log Delivery Note` CTA. 4 KPI cards (`Incoming Today`, `Outgoing Dispatches`, `Pending Cargo Inspection`, `Seal Discrepancies`). Search + Direction & Department filters. Data table: `DN / PO Number`, `Direction`, `Cargo Description`, `Supplier / Recipient`, `Vehicle & Pass`, `Seal / Bay`, `Inspection Status`. |
| 10 | **Weighbridge Management** (`sfgpacs_weighbridge_management`) | Status pills (`Scale WB-01 · Stable`, `Max Capacity: 60,000 kg`). 2-column layout: Left (`Live Scale Readout` card showing serial port/baud, large tabular `CURRENT GROSS WEIGHT` in kg, `Zero-Drift Verified · Vehicle Stationary` pill, 3-up `Tare` / `Net Cargo` / `Variance` tiles, `Active Vehicle & Pass` selector, `Capture Weighment Ticket` & `Zero Scale` buttons); Right (`Recent Weighment Tickets` table with date selector: `Ticket ID`, `Vehicle / Pass`, `Gross (kg)`, `Tare (kg)`, `Net (kg)`, `Status` showing `Matched` or `-4.2% Variance`). |
| 11 | **Visitor & Supplier Management** (`sfgpacs_visitor_supplier_management`) | Top-right `+ Register Visitor` CTA. 3 KPI cards (`Visitors Currently Inside`, `Pre-Registered Today`, `Approved Suppliers`). Table card (`Today's Visitor & Contractor Log`) with search & status filter: `Badge ID`, `Visitor Name & NIC` (masked), `Company / Category`, `Host & Department`, `Vehicle` (plate or Walk-In), `Check-In`, `Status` (`Checked In`, `Pre-Registered`, `Checked Out`). *(Plus Supplier tab/directory per Proposal Section 11.10).* |
| 12 | **Vehicle Inside Monitoring** (`sfgpacs_vehicle_inside_monitoring`) | Top-right `Open Exit Console` CTA. 4 KPI cards (`Total Inside Yard` with bay capacity %, `External Logistics`, `Company Fleet`, `Overstay Alerts (>4h)`). `Active Yard Occupancy` table with Zone & Duration filters: `Plate & Vehicle`, `Driver`, `Gate Pass & Entry Gate`, `Assigned Zone`, `Entry Time`, `Elapsed` (highlighted red on overstay), `Status` (`Overstay`, `Loading`, `Normal`, `Extended Shift`). |
| 13 | **Security Alerts** (`sfgpacs_security_alerts`) | Active severity summary badge (`2 Critical · 1 Warning Active`). Vertical incident queue cards: Critical alerts have crisp red `1px` border, icon tile, Alert ID, severity+type pill (`Critical · Blacklist Attempt`, `Critical · Seal & Weight Variance`, `Warning · Overstay Threshold`), timestamp & gate/bay location, summary & action description, and contextual action buttons (`View Camera` / `Inspect Ticket` / `Yard Status` + `Acknowledge & Log`). |
| 14 | **Blacklist Management** (`sfgpacs_blacklist_management`) | Top-right red `Add Blacklist Entry` CTA. `Active Restrictions` card with search bar. Table: `Entity Type` (`Vehicle`/`Driver`), `Identifier / Plate` (masked NIC for drivers), `Reason for Restriction`, `Added By`, `Effective Until` (`Permanent` or expiry date), `Status` (`Blocked`, `Suspended`, `Under Review`). |
| 15 | **Reports & Analytics** (`sfgpacs_reports_analytics`) | Date range & Factory Gate filter dropdowns. 4 KPI cards (`Monthly Vehicle Movements`, `Avg Gate Turnaround`, `Weighbridge Tonnage`, `Compliance Pass Rate`). 2-column bottom grid: Left (`Throughput by Factory Gate` horizontal progress bar breakdown); Right (`Standard Report Templates` list with `Generate` / PDF & Excel export buttons: Daily Gate Movement Register, Weighbridge Variance Summary, Security Incidents & Overrides, plus proposal department/goods/driver/category reports). |
| 16 | **User & Role Management** (`sfgpacs_user_role_management`) | Top-right `+ Add System User` CTA. Data table: `User & Employee ID` (name, EMP ID, email), `Role` pill, `Department / Assigned Gate`, `Last Active` (mono timestamp), `Status` (`Active`, `On Shift`, `Off Shift`). |
| 17 | **Audit Logs** (`sfgpacs_audit_logs`) | Search input (`Filter by actor, plate, or event...`) + `All Events` dropdown. Immutable trail table: `Timestamp` (mono), `Actor & Role`, `Module` badge (`Gate Operations`, `Security Alert`, `Approvals`, `Weighbridge`), `Action & Details` (with masked NIC), `LAN Workstation` (mono IP address). |
| 18 | **System Settings** (`sfgpacs_system_settings`) | Top-right `Save Configuration` CTA. 2-column layout: Left (`Access & Security Policies` form: Vehicle Overstay Alert Threshold in hours, Weighbridge Variance Tolerance %, ANPR Confidence Advisory Threshold %, Two-Stage Approval Enforcement toggle); Right (`LAN Hardware & Services` health & configuration list: Python ANPR Recognition Service, Laravel Reverb WebSocket Broker, Modbus TCP Barrier Controllers G-01–G-04, Weighbridge WB-01 Serial Bridge). *(Expandable tabs for Company, Gates, Cameras, Scanners, Notifications, Backup per Proposal Section 11.17).* |

---

## 6. Responsive & Accessibility Requirements

- **Primary Target:** Desktop security consoles and admin workstations (`1280px+`) with full `256px` left sidebar and multi-column operational layouts.
- **Tablet / Compact (`768px–1279px`):** Collapsible `72px` icon-only sidebar; 4-column KPI grids stack cleanly to 2 columns; 3-column Gate Operations console stacks logically (Camera/ANPR + Driver/Pass -> Checklist/Barrier); data tables scroll horizontally inside rounded card containers without breaking layout.
- **Mobile (`<768px`):** Slide-over sidebar drawer triggered from top bar; single-column KPI and form stacks; manager approval queue remains cleanly actionable on mobile browsers inside the factory Wi-Fi/LAN.
- **Accessibility:** Minimum WCAG AA contrast across all text/surface pairs (`#343A35` on `#FFFFFF`/`#F3F2ED`, `#FFFFFF` on `#34483C`), semantic landmarks (`<aside>`, `<nav>`, `<header>`, `<main>`), explicit `aria-label` on icon buttons, `aria-current="page"` on active nav links, keyboard focus rings, and non-color-only status indicators (text labels + icons alongside colors).
