<?php

use App\Http\Controllers\ArchitectureController;
use App\Http\Controllers\RateController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| CloudSim API Routes
|--------------------------------------------------------------------------
|
| All routes here are prefixed with /api automatically by Laravel.
| auth:sanctum middleware validates the Bearer token on every request,
| returning 401 before any controller logic runs if the token is invalid.
|
*/

// Public: no auth required
Route::get('/health', fn () => response()->json(['status' => 'ok']));

// Protected: Sanctum token required
Route::middleware('auth:sanctum')->group(function () {

    // Pricing catalog — fetched by React on boot
    Route::get('/resource-rates', [RateController::class, 'index']);

    // Architecture layouts
    Route::get('/architectures',           [ArchitectureController::class, 'index']);
    Route::post('/architectures',          [ArchitectureController::class, 'store']);
    Route::get('/architectures/{architecture}',    [ArchitectureController::class, 'show']);
    Route::delete('/architectures/{architecture}', [ArchitectureController::class, 'destroy']);
});
