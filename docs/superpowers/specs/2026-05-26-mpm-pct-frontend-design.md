# MPM-PCT Frontend Design Spec
**Date:** 2026-05-26  
**Stack:** React + TypeScript + Vite + Tailwind CSS + shadcn/ui  
**Routing:** React Router v6

---

## 1. Overview

MPM-PCT (MPM Program Control Tower) là web app quản lý NPI (New Product Introduction) cho Compal Next. Màn hình chính hiển thị bảng tổng hợp trạng thái các key areas theo từng phase dự án.

---

## 2. Folder Structure

```
src/
├── assets/
├── components/
│   └── layout/
│       ├── AppLayout.tsx
│       ├── Header.tsx
│       └── Sidebar.tsx
├── pages/
│   ├── FileApproval/index.tsx
│   ├── NPISchedule/index.tsx
│   ├── ListReady/
│   │   ├── index.tsx
│   │   └── tabs/
│   │       ├── SummaryTab.tsx
│   │       ├── NUDDTab.tsx
│   │       ├── SupplyChainTab.tsx
│   │       ├── ProcessCapTab.tsx
│   │       ├── BuildPlanningTab.tsx
│   │       ├── QualityPlanTab.tsx
│   │       └── DemaaItmTab.tsx
│   ├── ActivityLog/index.tsx
│   ├── SystemSettings/index.tsx
│   └── HandBook/index.tsx
├── router/index.tsx
├── App.tsx
├── main.tsx
└── index.css
```

---

## 3. Routing

| Path | Component | Notes |
|---|---|---|
| `/` | redirect | → `/list-ready/summary` |
| `/file-approval` | FileApproval | placeholder |
| `/npi-schedule` | NPISchedule | placeholder |
| `/list-ready` | ListReady layout | breadcrumb + tabs |
| `/list-ready/summary` | SummaryTab | trang chính |
| `/list-ready/nudd` | NUDDTab | placeholder |
| `/list-ready/supply-chain` | SupplyChainTab | placeholder |
| `/list-ready/process-cap` | ProcessCapTab | placeholder |
| `/list-ready/build-plan` | BuildPlanningTab | placeholder |
| `/list-ready/quality-plan` | QualityPlanTab | placeholder |
| `/list-ready/demaa-itm` | DemaaItmTab | placeholder |
| `/activity-log` | ActivityLog | placeholder |
| `/system-settings` | SystemSettings | placeholder |
| `/handbook` | HandBook | placeholder |

---

## 4. Layout Components

### AppLayout
- Shell component: Header (h-16) trên cùng, Sidebar (w-64) trái, `<Outlet>` chiếm phần còn lại
- Background toàn app: `#EEF4FF`

### Header
- Trái: COMPAL NEXT logo + "MPM-PCT" text + subtitle "MPM program control tower"
- Phải: Button "管理員" (icon user) + Button "登出" (icon logout)
- Background: white, bottom border nhẹ

### Sidebar
- Nav items (icon + label + sublabel):
  - 文件簽核 / File Approval → `/file-approval`
  - NPI Schedule → `/npi-schedule`
  - List Ready / List Ready → `/list-ready/summary` (active state)
  - 操作記錄 / Activity Log → `/activity-log`
  - 系統設置 / System Settings → `/system-settings`
  - 使用說明 / Hand Book → `/handbook`
- Active item: gradient background `from-blue-500 to-cyan-500`, text white, rounded-lg
- Bottom: 3D decorative illustration (asset image)

---

## 5. ListReady Page

### Breadcrumb
`MPM-PCT > List Ready > Summary` — text links, dấu `>` phân tách

### Tab Navigation (shadcn Tabs)
7 tabs: Summary | NUDD | Supply chain | Process capability | Build planning | Quality plan | DEMAA & ITM  
Active tab: text blue-500, bottom border blue-500

### Project Selector
Label "Project" + shadcn `Select` dropdown, default value "Montu GN1x"

---

## 6. SummaryTab — Table

Dữ liệu tĩnh (`const summaryData`), không kết nối API ở giai đoạn này.

**Columns:** Key Areas Report | Phase 1–8 | ODM Functional | Status

**Row types:**
- **Group header:** full-width, background `blue-100`, text medium, no phase marks
- **Data row:** tên item, "V" trong các phase applicable, ODM Functional text, Status badge

**Status badge:** border `blue-500`, text `blue-500`, rounded, text "待處理"

**Data groups & rows:**

| Group | Row | Phases with V | ODM Functional |
|---|---|---|---|
| NUDD | NUDD summary and update | 1,2,3,4,5,6,7,8 | Phase 1RD Phase2~8OPSPE/SQE |
| Supply chain | Supply chain map | 2,7 | MPM/Sales |
| Supply chain | Single/sole source summary | 3,4,5,6,7,8 | MPM/Sales |
| Process capability | PFMEA & QC flow chart | 1,2,3,4,5,6,7,8 | OPS PE ME/EE |
| Build planning | L3/L6 packaging validation plan | 3,4,5 | MPM |
| Build planning | RTB checklist | 3,4,5,6,7 | MPM |
| Build planning | Test plan | 2,3,4,5,6,7 | PE EE/TE |
| Build planning | FAI audit report | 4,5,6 | OBE |

---

## 7. Color Tokens

| Token | Value | Usage |
|---|---|---|
| App bg | `#EEF4FF` | toàn app background |
| Sidebar active | `from-blue-500 to-cyan-500` | active nav item |
| Tab active | `blue-500` | active tab underline + text |
| Table group bg | `blue-100` | group header rows |
| Table border | `slate-200` | row dividers |
| Status badge | `blue-500` border + text | "待處理" badge |

---

## 8. shadcn/ui Components Used

- `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` — ListReady tab navigation
- `Select`, `SelectTrigger`, `SelectContent`, `SelectItem` — Project dropdown
- `Badge` — Status column
- `Button` — Header user/logout buttons
- `Separator` — optional row separators

---

## 9. Out of Scope (giai đoạn này)

- API integration / data fetching
- Authentication logic
- Nội dung các tab ngoài SummaryTab
- Nội dung các trang ngoài ListReady
- Responsive mobile layout
