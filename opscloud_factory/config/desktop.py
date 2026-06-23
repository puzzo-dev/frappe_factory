from __future__ import annotations

import frappe


def get_data():
    return [
        {
            "module_name": "OpsCloud Factory",
            "color": "grey",
            "icon": "octicon octicon-cpu",
            "type": "module",
            "label": "OpsCloud Factory",
        }
    ]


def has_app_permission():
    return True
