from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field


class HealthResponse(BaseModel):
    status: Literal["ok"] = "ok"
    service: str
    version: str
    hardware_mode: str
    timestamp: datetime


class DeviceHealth(BaseModel):
    device_code: str
    device_type: Literal[
        "anpr_camera",
        "cctv_camera",
        "id_scanner",
        "qr_scanner",
        "boom_barrier",
        "weighbridge",
    ]
    gate_code: str
    protocol: str
    status: Literal["online", "offline", "calibrated", "fault"]
    mode: Literal["simulator", "hardware"]


class AnprSimulationRequest(BaseModel):
    gate_code: str = Field(..., min_length=2, max_length=16, examples=["G-01"])
    raw_plate_text: str = Field(..., min_length=3, max_length=32, examples=["WP KX-4567"])
    confidence_score: float = Field(..., ge=0.0, le=100.0, examples=[98.4])
    ai_vehicle_category: str = Field(default="External Truck", examples=["External Truck"])


class AnprDetectionAdvisory(BaseModel):
    """Advisory camera observation only — never authorizes gate entry or exit."""

    advisory_only: Literal[True] = True
    gate_code: str
    raw_plate_text: str
    normalized_plate: str
    confidence_score: float
    is_low_confidence: bool
    ai_vehicle_category: str
    detected_at: datetime


class WeighbridgeSimulationRequest(BaseModel):
    device_code: str = Field(default="WB-01")
    gross_weight_kg: float = Field(..., ge=0.0, le=100000.0)
    tare_weight_kg: float = Field(..., ge=0.0, le=100000.0)
    declared_weight_kg: float | None = Field(default=None, ge=0.0, le=100000.0)


class WeighbridgeReading(BaseModel):
    device_code: str
    gross_weight_kg: float
    tare_weight_kg: float
    net_weight_kg: float
    declared_weight_kg: float | None
    variance_percent: float | None
    status: Literal["matched", "variance_flagged"]
    measured_at: datetime


class BarrierCommandRequest(BaseModel):
    command: Literal["open_entry", "open_exit", "close", "emergency_lock"]
    officer_id: str = Field(..., min_length=1, max_length=64)
    security_verification_id: str = Field(..., min_length=1, max_length=64)
    obstacle_detected: bool = False


class BarrierStatusResponse(BaseModel):
    gate_code: str
    previous_state: str
    new_state: Literal["locked", "ready", "opening", "open", "closing", "fault"]
    acknowledged: bool
    interlock_blocked: bool
    message: str
    occurred_at: datetime
