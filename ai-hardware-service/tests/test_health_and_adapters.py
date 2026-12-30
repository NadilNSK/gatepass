from fastapi.testclient import TestClient

from app.config import get_settings
from app.main import app

client = TestClient(app)


def _auth_headers() -> dict[str, str]:
    return {"X-Internal-Service-Token": get_settings().internal_service_token}


def test_health_endpoint_returns_ok() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["hardware_mode"] == "simulator"


def test_internal_endpoints_reject_missing_token() -> None:
    response = client.get("/api/v1/devices/health")
    assert response.status_code == 401


def test_devices_health_returns_simulated_lan_devices() -> None:
    response = client.get("/api/v1/devices/health", headers=_auth_headers())
    assert response.status_code == 200
    devices = response.json()
    codes = {d["device_code"] for d in devices}
    assert {"CAM-G01-IN", "BAR-G01", "WB-01"}.issubset(codes)


def test_anpr_observation_is_strictly_advisory_and_flags_low_confidence() -> None:
    high_resp = client.post(
        "/api/v1/simulate/anpr",
        headers=_auth_headers(),
        json={
            "gate_code": "g-01",
            "raw_plate_text": " wp  kx-4567 ",
            "confidence_score": 98.4,
            "ai_vehicle_category": "External Truck",
        },
    )
    assert high_resp.status_code == 200
    high_data = high_resp.json()
    assert high_data["advisory_only"] is True
    assert high_data["normalized_plate"] == "WP KX-4567"
    assert high_data["is_low_confidence"] is False

    low_resp = client.post(
        "/api/v1/simulate/anpr",
        headers=_auth_headers(),
        json={
            "gate_code": "G-02",
            "raw_plate_text": "WP HG-3310",
            "confidence_score": 74.2,
        },
    )
    assert low_resp.status_code == 200
    assert low_resp.json()["is_low_confidence"] is True


def test_weighbridge_calculates_net_weight_and_flags_variance() -> None:
    matched = client.post(
        "/api/v1/simulate/weighbridge",
        headers=_auth_headers(),
        json={
            "device_code": "WB-01",
            "gross_weight_kg": 22640,
            "tare_weight_kg": 8420,
            "declared_weight_kg": 14200,
        },
    )
    assert matched.status_code == 200
    m_data = matched.json()
    assert m_data["net_weight_kg"] == 14220.0
    assert m_data["status"] == "matched"

    flagged = client.post(
        "/api/v1/simulate/weighbridge",
        headers=_auth_headers(),
        json={
            "device_code": "WB-01",
            "gross_weight_kg": 15120,
            "tare_weight_kg": 6800,
            "declared_weight_kg": 8685,
        },
    )
    assert flagged.status_code == 200
    f_data = flagged.json()
    assert f_data["net_weight_kg"] == 8320.0
    assert f_data["status"] == "variance_flagged"


def test_barrier_interlock_blocks_close_when_obstacle_detected() -> None:
    open_resp = client.post(
        "/api/v1/barriers/G-01/command",
        headers=_auth_headers(),
        json={
            "command": "open_entry",
            "officer_id": "EMP-1004",
            "security_verification_id": "VER-001",
        },
    )
    assert open_resp.status_code == 200
    assert open_resp.json()["new_state"] == "open"

    blocked_resp = client.post(
        "/api/v1/barriers/G-01/command",
        headers=_auth_headers(),
        json={
            "command": "close",
            "officer_id": "EMP-1004",
            "security_verification_id": "VER-001",
            "obstacle_detected": True,
        },
    )
    assert blocked_resp.status_code == 200
    b_data = blocked_resp.json()
    assert b_data["interlock_blocked"] is True
    assert b_data["acknowledged"] is False
    assert b_data["new_state"] == "open"
