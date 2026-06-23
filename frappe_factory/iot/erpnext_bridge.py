"""ERPNext version-aware bridge for Frappe Factory.

Handles ERPNext v15 vs v16 API differences (Job Card fields, Workstation costs,
realtime status, etc.).
"""

from __future__ import annotations

import frappe


class ERPNextBridge:
    @staticmethod
    def is_available() -> bool:
        return "erpnext" in frappe.get_installed_apps()

    @staticmethod
    def get_erpnext_version() -> int:
        """Returns major version integer (15 or 16)."""
        if not ERPNextBridge.is_available():
            return 0
        try:
            import erpnext
            v = erpnext.__version__
            return int(v.split(".")[0])
        except Exception:
            return 15

    @staticmethod
    def get_active_job_card(workstation: str) -> dict | None:
        if not ERPNextBridge.is_available():
            return None
        fields = ["name", "work_order", "for_quantity", "status", "wip_warehouse"]
        v = ERPNextBridge.get_erpnext_version()
        if v >= 16:
            fields += [
                "manufactured_qty", "pending_qty", "is_paused",
                "track_semi_finished_goods", "finished_good", "secondary_items"
            ]
        else:
            fields += ["total_completed_qty"]
        return frappe.db.get_value(
            "Job Card",
            {"workstation": workstation, "status": ["in", ["Open", "Work In Progress", "Material Transferred"]]},
            fields,
            as_dict=True,
        )

    @staticmethod
    def update_job_card_qty(job_card_name: str, qty: float):
        """Update produced quantity — version-aware."""
        v = ERPNextBridge.get_erpnext_version()
        if v >= 16:
            doc = frappe.get_doc("Job Card", job_card_name)
            doc.set_manufactured_qty(qty)
        else:
            frappe.db.set_value("Job Card", job_card_name, "total_completed_qty", qty)

    @staticmethod
    def get_workstations(plant_floor: str) -> list:
        if not ERPNextBridge.is_available():
            return []
        from erpnext.manufacturing.doctype.workstation.workstation import get_workstations
        return get_workstations(plant_floor=plant_floor)

    @staticmethod
    def publish_status_realtime(workstation_name: str, new_status: str, old_status: str):
        """v16 only — emit Frappe realtime event for native Plant Floor update."""
        v = ERPNextBridge.get_erpnext_version()
        if v < 16:
            return
        color_map = {
            "Production": "green", "Off": "gray", "Idle": "gray",
            "Problem": "red", "Maintenance": "yellow", "Setup": "blue"
        }
        status_image_field = "on_status_image" if new_status == "Production" else "off_status_image"
        status_image = frappe.db.get_value("Workstation", workstation_name, status_image_field)
        frappe.publish_realtime(
            event="update_workstation_status",
            message={
                "name": workstation_name,
                "status": new_status,
                "color": color_map.get(new_status, "gray"),
                "old_color": color_map.get(old_status, "gray"),
                "status_image": status_image,
            }
        )
