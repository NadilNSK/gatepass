<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Throwable;

class HealthController extends Controller
{
    public function __invoke(): JsonResponse
    {
        $databaseStatus = 'down';
        $databaseDriver = config('database.default');

        try {
            DB::connection()->getPdo();
            DB::select('SELECT 1');
            $databaseStatus = 'ok';
        } catch (Throwable) {
            $databaseStatus = 'down';
        }

        $aiStatus = 'unreachable';
        $aiUrl = rtrim((string) config('sfgpacs.ai_service_url'), '/').'/health';

        try {
            $response = Http::timeout(2)->acceptJson()->get($aiUrl);
            if ($response->successful()) {
                $aiStatus = (string) ($response->json('status') ?? 'ok');
            }
        } catch (Throwable) {
            $aiStatus = 'unreachable';
        }

        $healthy = $databaseStatus === 'ok';

        return response()->json([
            'status' => $healthy ? 'ok' : 'degraded',
            'service' => 'sfgpacs-backend',
            'version' => '0.1.0',
            'checks' => [
                'database' => [
                    'status' => $databaseStatus,
                    'connection' => $databaseDriver,
                ],
                'ai_hardware_service' => [
                    'status' => $aiStatus,
                ],
            ],
            'timestamp' => now()->toIso8601String(),
        ], $healthy ? 200 : 503);
    }
}
