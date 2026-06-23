# Frappe Factory

IoT-powered factory management for **ERPNext v16**. Provides factory telemetry ingestion, ThingsBoard integration, plant floor design, and edge-to-cloud sync for the OpsEdge Workstation.

## v16 Differences

- Job Card quantity updates use `set_manufactured_qty()` (not `total_completed_qty`).
- Telemetry receivers emit `update_workstation_status` realtime events so ERPNext's native Visual Plant Floor updates live.
- Job Card `is_paused` state is synced to ThingsBoard attributes.
- Machine Detail Drawer shows `manufactured_qty`, `pending_qty`, and `is_paused`.
- `ERPNextBridge` handles version-aware API calls between v15 and v16.

## Module Overview

- **IOT** (`frappe_factory/iot/`) — ThingsBoard REST client, webhook receivers, and production-lag checks.
- **Sync** (`frappe_factory/sync/`) — Endpoints consumed by the `opsedge-sync` service for edge-to-cloud data sync.
- **Plant Floor Designer** (`frappe_factory/page/plant_floor_designer/`) — Desk page for designing and viewing live factory floor layouts.

## Doctypes

| Doctype | Purpose |
|---|---|
| IoT Device Registry | Master device records linked to ThingsBoard |
| Machine Telemetry Log | High-volume sensor readings from ThingsBoard |
| Production Floor Event | Submittable audit log of floor events |
| Plant Floor Layout | Floor plan + machine widget placement |
| Plant Floor Widget | Child table of Plant Floor Layout |
| Shift Attendance Summary | Per-shift attendance summary |
| OpsEdge Sync Log | Sync transaction audit trail |
| Factory Configuration | Single-record site settings |

## Install

```bash
bench --site opscloud.local install-app frappe_factory
bench --site opscloud.local migrate
```

## Contact

I-Varse Technologies NG — dev@itechnologies.ng
