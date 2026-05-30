<?php

namespace App\Http\Controllers;

use App\Models\ResourceRate;
use Illuminate\Http\JsonResponse;

class RateController extends Controller
{
    /**
     * GET /api/resource-rates
     * Returns the full pricing catalog used by the React boot hook.
     * Response is cached for 10 minutes to avoid repeated DB reads.
     */
    public function index(): JsonResponse
    {
        $rates = cache()->remember('resource_rates', 600, function () {
            return ResourceRate::all(['resource_type', 'hardware_metric', 'cost_per_unit']);
        });

        return response()->json($rates);
    }
}
