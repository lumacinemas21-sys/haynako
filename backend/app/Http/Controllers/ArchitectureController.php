<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreArchitectureRequest;
use App\Models\Architecture;
use App\Services\TopologyValidator;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class ArchitectureController extends Controller
{
    public function __construct(private TopologyValidator $validator) {}

    /**
     * GET /api/architectures
     * List all layouts belonging to the authenticated user.
     */
    public function index(): JsonResponse
    {
        $architectures = Auth::user()
            ->architectures()
            ->orderByDesc('updated_at')
            ->get(['id', 'name', 'updated_at']);

        return response()->json($architectures);
    }

    /**
     * POST /api/architectures
     * Validate topology then upsert the layout under the user's account.
     */
    public function store(StoreArchitectureRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $layout    = $validated['canvas_layout_json'];

        // Second-pass: structural constraint check (field rules passed in FormRequest)
        $topologyErrors = $this->validator->check($layout);

        if (!empty($topologyErrors)) {
            return response()->json(['errors' => $topologyErrors], 422);
        }

        $architecture = Auth::user()->architectures()->updateOrCreate(
            // Match key: unique per user + layout name
            ['name' => $validated['name']],
            ['canvas_layout_json' => $layout]
        );

        return response()->json($architecture, 201);
    }

    /**
     * GET /api/architectures/{architecture}
     * Load a single layout (ownership enforced by policy).
     */
    public function show(Architecture $architecture): JsonResponse
    {
        $this->authorize('view', $architecture);
        return response()->json($architecture);
    }

    /**
     * DELETE /api/architectures/{architecture}
     */
    public function destroy(Architecture $architecture): JsonResponse
    {
        $this->authorize('delete', $architecture);
        $architecture->delete();
        return response()->json(null, 204);
    }
}
