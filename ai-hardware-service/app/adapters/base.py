from abc import ABC, abstractmethod
from app.schemas.events import (
    AnprDetectionAdvisory,
    AnprSimulationRequest,
    BarrierCommandRequest,
    BarrierStatusResponse,
    DeviceHealth,
    WeighbridgeReading,
    WeighbridgeSimulationRequest,
)


class HardwareBridgeAdapter(ABC):
    """Abstract contract for LAN factory hardware integration or deterministic simulation."""

    @abstractmethod
    def get_device_health(self) -> list[DeviceHealth]:
        raise NotImplementedError

    @abstractmethod
    def process_anpr_observation(
        self, payload: AnprSimulationRequest, confidence_threshold: float
    ) -> AnprDetectionAdvisory:
        raise NotImplementedError

    @abstractmethod
    def capture_weighbridge_reading(
        self, payload: WeighbridgeSimulationRequest, variance_tolerance_pct: float
    ) -> WeighbridgeReading:
        raise NotImplementedError

    @abstractmethod
    def execute_barrier_command(
        self, gate_code: str, payload: BarrierCommandRequest
    ) -> BarrierStatusResponse:
        raise NotImplementedError
