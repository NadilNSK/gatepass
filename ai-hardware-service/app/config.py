from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "SFGPACS AI & Hardware Service"
    app_version: str = "0.1.0"
    app_env: str = "local"
    hardware_mode: str = "simulator"
    anpr_confidence_threshold: float = 90.0
    weighbridge_variance_tolerance_pct: float = 1.5
    internal_service_token: str = "dev-lan-service-token"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


def get_settings() -> Settings:
    return Settings()
