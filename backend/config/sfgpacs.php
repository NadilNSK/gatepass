<?php

return [
    'ai_service_url' => env('AI_SERVICE_URL', 'http://ai-hardware-service:8085'),
    'internal_service_token' => env('INTERNAL_SERVICE_TOKEN', ''),
    'overstay_threshold_hours' => (int) env('OVERSTAY_THRESHOLD_HOURS', 4),
    'weighbridge_variance_tolerance_pct' => (float) env('WEIGHBRIDGE_VARIANCE_TOLERANCE_PCT', 1.5),
    'anpr_confidence_threshold_pct' => (float) env('ANPR_CONFIDENCE_THRESHOLD_PCT', 90.0),
    'enforce_two_stage_approval' => (bool) env('ENFORCE_TWO_STAGE_APPROVAL', true),
];
