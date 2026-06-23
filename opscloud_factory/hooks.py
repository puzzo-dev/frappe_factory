app_name = "opscloud_factory"
app_title = "OpsCloud Factory"
app_publisher = "I-Varse Technologies NG"
app_description = "IoT-powered factory management for Frappe/ERPNext v16 — factory telemetry, ThingsBoard integration, and plant floor design"
app_email = "dev@itechnologies.ng"
app_version = "1.0.0"
app_license = "mit"
required_apps = []

# Add to Apps Screen
add_to_apps_screen = [
    {
        "name": "opscloud_factory",
        "logo": "/assets/opscloud_factory/opscloud_factory.svg",
        "title": app_title,
        "route": "/app/opscloud_factory",
        "has_permission": "opscloud_factory.config.desktop.has_app_permission",
    }
]

# Includes in <head>
# ------------------
app_include_js = []
app_include_css = []

# Fixtures
# --------
fixtures = [
    {"dt": "Role", "filters": [["name", "in", [
        "Factory Manager", "Floor Supervisor",
        "Machine Operator", "Quality Inspector", "Storekeeper"
    ]]]},
    {"dt": "Custom DocPerm"},
]

# Document Events
# ---------------
doc_events = {
    "Attendance": {
        "on_submit": "opscloud_factory.iot.webhooks.on_attendance_submit"
    },
    "Quality Inspection": {
        "on_submit": "opscloud_factory.iot.webhooks.on_quality_submit"
    },
    "Work Order": {
        "on_update": "opscloud_factory.iot.webhooks.on_work_order_update"
    }
}

# Scheduled Tasks
# ---------------
scheduler_events = {
    "hourly": [
        "opscloud_factory.iot.webhooks.check_production_lag",
    ],
    "daily": [
        "opscloud_factory.sync.api.cleanup_old_sync_logs",
    ],
}

# Testing
# -------
before_tests = "opscloud_factory.tests.before_tests"

after_install = "opscloud_factory.install.after_install"

# Permissions
# -----------
permission_query_conditions = {}
has_permission = {}

# User Data Protection
# --------------------
user_data_fields = []
