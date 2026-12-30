<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class HealthEndpointTest extends TestCase
{
    public function test_health_endpoint_reports_database_and_ai_service_status(): void
    {
        Http::fake([
            '*/health' => Http::response(['status' => 'ok', 'service' => 'sfgpacs-ai-hardware'], 200),
        ]);

        $response = $this->getJson('/api/v1/health');

        $response
            ->assertOk()
            ->assertJson([
                'status' => 'ok',
                'service' => 'sfgpacs-backend',
                'checks' => [
                    'database' => [
                        'status' => 'ok',
                    ],
                    'ai_hardware_service' => [
                        'status' => 'ok',
                    ],
                ],
            ]);
    }

    public function test_health_endpoint_remains_healthy_when_ai_service_is_unreachable(): void
    {
        Http::fake([
            '*/health' => Http::response(null, 503),
        ]);

        $response = $this->getJson('/api/v1/health');

        $response
            ->assertOk()
            ->assertJsonPath('status', 'ok')
            ->assertJsonPath('checks.database.status', 'ok')
            ->assertJsonPath('checks.ai_hardware_service.status', 'unreachable');
    }
}
