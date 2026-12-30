from datetime import datetime, timezone
from fastapi import Depends, FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.adapters.simulator import SimulatedHardwareAdapter
from app.config import Settings, get_settings
from app.schemas.events import (
    AnprDetectionAdvisory,
    AnprSimulationRequest,
    BarrierCommandRequest,
    BarrierStatusResponse,
    DeviceHealth,
    HealthResponse,
    WeighbridgeReading,
    WeighbridgeSimulationRequest,
)
from app.security import verify_internal_service_token

adapter = SimulatedHardwareAdapter()

app = FastAPI(
    title="SFGPACS AI & Hardware Integration Service",
    version="0.1.0",
    description=(
        "Decoupled Python service for advisory ANPR/YOLO/OCR processing and "
        "LAN hardware integration (Cameras, Scanners, Boom Barriers, Weighbridge)."
    ),
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Authorization", "Content-Type", "X-Internal-Service-Token"],
)


@app.get("/health", response_model=HealthResponse, tags=["System"])
def health_check(settings: Settings = Depends(get_settings)) -> HealthResponse:
    return HealthResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        hardware_mode=settings.hardware_mode,
        timestamp=datetime.now(timezone.utc),
    )


@app.get(
    "/api/v1/devices/health",
    response_model=list[DeviceHealth],
    dependencies=[Depends(verify_internal_service_token)],
    tags=["Hardware"],
)
def devices_health() -> list[DeviceHealth]:
    return adapter.get_device_health()


@app.post(
    "/api/v1/simulate/anpr",
    response_model=AnprDetectionAdvisory,
    dependencies=[Depends(verify_internal_service_token)],
    tags=["AI Advisory"],
)
def simulate_anpr_detection(
    payload: AnprSimulationRequest,
    settings: Settings = Depends(get_settings),
) -> AnprDetectionAdvisory:
    return adapter.process_anpr_observation(payload, settings.anpr_confidence_threshold)


@app.post(
    "/api/v1/simulate/weighbridge",
    response_model=WeighbridgeReading,
    dependencies=[Depends(verify_internal_service_token)],
    tags=["Weighbridge"],
)
def simulate_weighbridge(
    payload: WeighbridgeSimulationRequest,
    settings: Settings = Depends(get_settings),
) -> WeighbridgeReading:
    return adapter.capture_weighbridge_reading(
        payload, settings.weighbridge_variance_tolerance_pct
    )


@app.post(
    "/api/v1/barriers/{gate_code}/command",
    response_model=BarrierStatusResponse,
    dependencies=[Depends(verify_internal_service_token)],
    tags=["Barriers"],
)
def barrier_command(
    gate_code: str,
    payload: BarrierCommandRequest,
) -> BarrierStatusResponse:
    return adapter.execute_barrier_command(gate_code, payload)
