import re
from datetime import datetime, timezone

from app.adapters.base import HardwareBridgeAdapter
from app.schemas.events import (
    AnprDetectionAdvisory,
    AnprSimulationRequest,
    BarrierCommandRequest,
    BarrierStatusResponse,
    DeviceHealth,
    WeighbridgeReading,
    WeighbridgeSimulationRequest,
)


def normalize_plate(raw_plate: str) -> str:
    cleaned = re.sub(r"[^A-Za-z0-9\-\s]", "", raw_plate).strip().upper()
    return re.sub(r"\s+", " ", cleaned)


class SimulatedHardwareAdapter(HardwareBridgeAdapter):
    """Deterministic hardware simulator for Phase 1–6 development and automated QA."""

    def __init__(self) -> None:
        self._barrier_states: dict[str, str] = {
            "G-01": "locked",
            "G-02": "locked",
            "G-03": "locked",
            "G-04": "locked",
        }

    def get_device_health(self) -> list[DeviceHealth]:
        return [
            DeviceHealth(
                device_code="CAM-G01-IN",
                device_type="anpr_camera",
                gate_code="G-01",
                protocol="rtsp",
                status="online",
                mode="simulator",
            ),
            DeviceHealth(
                device_code="CAM-G02-IN",
                device_type="anpr_camera",
                gate_code="G-02",
                protocol="rtsp",
                status="online",
                mode="simulator",
            ),
            DeviceHealth(
                device_code="CAM-G03-ST",
                device_type="anpr_camera",
                gate_code="G-03",
                protocol="onvif",
                status="online",
                mode="simulator",
            ),
            DeviceHealth(
                device_code="CAM-G04-WB",
                device_type="anpr_camera",
                gate_code="G-04",
                protocol="rtsp",
                status="online",
                mode="simulator",
            ),
            DeviceHealth(
                device_code="BAR-G01",
                device_type="boom_barrier",
                gate_code="G-01",
                protocol="modbus_tcp",
                status="online",
                mode="simulator",
            ),
            DeviceHealth(
                device_code="WB-01",
                device_type="weighbridge",
                gate_code="G-04",
                protocol="rs232",
                status="calibrated",
                mode="simulator",
            ),
        ]

    def process_anpr_observation(
        self, payload: AnprSimulationRequest, confidence_threshold: float
    ) -> AnprDetectionAdvisory:
        return AnprDetectionAdvisory(
            advisory_only=True,
            gate_code=payload.gate_code.upper(),
            raw_plate_text=payload.raw_plate_text,
            normalized_plate=normalize_plate(payload.raw_plate_text),
            confidence_score=payload.confidence_score,
            is_low_confidence=payload.confidence_score < confidence_threshold,
            ai_vehicle_category=payload.ai_vehicle_category,
            detected_at=datetime.now(timezone.utc),
        )

    def capture_weighbridge_reading(
        self, payload: WeighbridgeSimulationRequest, variance_tolerance_pct: float
    ) -> WeighbridgeReading:
        net_weight = round(max(0.0, payload.gross_weight_kg - payload.tare_weight_kg), 2)
        variance_pct: float | None = None
        status: str = "matched"

        if payload.declared_weight_kg is not None and payload.declared_weight_kg > 0:
            variance_pct = round(
                ((net_weight - payload.declared_weight_kg) / payload.declared_weight_kg) * 100.0,
                2,
            )
            if abs(variance_pct) > variance_tolerance_pct:
                status = "variance_flagged"

        return WeighbridgeReading(
            device_code=payload.device_code,
            gross_weight_kg=round(payload.gross_weight_kg, 2),
            tare_weight_kg=round(payload.tare_weight_kg, 2),
            net_weight_kg=net_weight,
            declared_weight_kg=payload.declared_weight_kg,
            variance_percent=variance_pct,
            status=status,  # type: ignore[arg-type]
            measured_at=datetime.now(timezone.utc),
        )

    def execute_barrier_command(
        self, gate_code: str, payload: BarrierCommandRequest
    ) -> BarrierStatusResponse:
        normalized_gate = gate_code.upper()
        previous_state = self._barrier_states.get(normalized_gate, "locked")
        now = datetime.now(timezone.utc)

        # Independent safety interlock prevents closing or unsafe motion when obstacle detected
        if payload.obstacle_detected and payload.command == "close":
            return BarrierStatusResponse(
                gate_code=normalized_gate,
                previous_state=previous_state,
                new_state="open",
                acknowledged=False,
                interlock_blocked=True,
                message="Physical safety interlock active: obstacle detected in barrier zone.",
                occurred_at=now,
            )

        state_map = {
            "open_entry": "open",
            "open_exit": "open",
            "close": "locked",
            "emergency_lock": "locked",
        }
        new_state = state_map[payload.command]
        self._barrier_states[normalized_gate] = new_state

        return BarrierStatusResponse(
            gate_code=normalized_gate,
            previous_state=previous_state,
            new_state=new_state,  # type: ignore[arg-type]
            acknowledged=True,
            interlock_blocked=False,
            message=f"Authorized command '{payload.command}' executed for {normalized_gate}.",
            occurred_at=now,
        )
