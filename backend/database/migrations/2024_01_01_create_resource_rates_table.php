<?php
// database/migrations/2024_01_01_000002_create_resource_rates_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('resource_rates', function (Blueprint $table) {
            $table->id();
            $table->string('resource_type', 20);  // vm, db, lb, store
            $table->string('hardware_metric', 40); // base, core, ram_gb, storage_gb, rps
            $table->decimal('cost_per_unit', 10, 4);
            $table->timestamps();

            $table->unique(['resource_type', 'hardware_metric']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('resource_rates');
    }
};
