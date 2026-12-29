# Frappe Factory

![Version](https://img.shields.io/badge/version-4.1.0-blue)

IoT-powered factory management (MES + SCADA layer) for **Frappe v15 / v16**.

Provides plant-floor telemetry, live mimics, alarms, production runs, downtime, quality holds, and edge-to-cloud sync. Designed to run as a focused operations app.

## Deployment model (recommended)

**Default: Standalone Frappe Factory on the edge + remote ERPNext**

- The OpsEdge box (or local server) runs plain Frappe + `frappe_factory` only.
- ERPNext (accounting, stock valuation, costing, company masters) lives remotely — OpsCloud, head office, or the customer’s existing ERPNext instance.
- Integration is via API key + secret (same pattern as Frappe Helpdesk and CRM).
- Same-site install (Factory + ERPNext together) remains fully supported when the customer prefers it.

This keeps sensitive company data off the physical factory box while still giving head office live visibility and proper financial documents.

See `docs/decisions.md` (section **29 Dec 2026 · Default deployment model**) and `docs/architecture.md` for the full rationale and sync contract.

Versioning: `MAJOR.MINOR.PATCH` — major for features, minor for major fixes, patch for minor fixes.

## Security & Performance

- Database-stored API keys and webhook tokens
- IP allowlisting for guest endpoints
- Rate limiting on guest endpoints
- Audit log (`OpsEdge Audit Log`) for all webhook/scheduler/sync actions
- Optional bulk telemetry insert and deduplication
- Dedicated system user for scheduler tasks
- Edge box holds only plant-relevant data (no full company ledger by default)

## Auto-versioning

Use [Conventional Commits](https://www.conventionalcommits.org/). Install the hooks:

```bash
cp scripts/prepare-commit-msg-hook.sh .git/hooks/prepare-commit-msg
chmod +x .git/hooks/prepare-commit-msg
cp scripts/commit-msg-hook.sh .git/hooks/commit-msg
chmod +x .git/hooks/commit-msg
```

Bump version:

```bash
python scripts/bump_version.py --strict
```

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
