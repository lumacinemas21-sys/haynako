<?php

namespace Database\Seeders;

use App\Models\ResourceRate;
use Illuminate\Database\Seeder;

class ResourceRateSeeder extends Seeder
{
    /**
     * Pricing modeled loosely on AWS ap-southeast-1 on-demand rates.
     * React uses:  cost = base + (sliderA_index * core_rate) + (sliderB_index * ram_rate)
     */
    public function run(): void
    {
        $rates = [
            // Virtual machine
            ['resource_type' => 'vm', 'hardware_metric' => 'base',       'cost_per_unit' => 5.00],
            ['resource_type' => 'vm', 'hardware_metric' => 'core',        'cost_per_unit' => 8.50],
            ['resource_type' => 'vm', 'hardware_metric' => 'ram_gb',      'cost_per_unit' => 1.20],

            // Managed database (RDS-equivalent)
            ['resource_type' => 'db', 'hardware_metric' => 'base',        'cost_per_unit' => 15.00],
            ['resource_type' => 'db', 'hardware_metric' => 'core',        'cost_per_unit' => 12.00],
            ['resource_type' => 'db', 'hardware_metric' => 'ram_gb',      'cost_per_unit' => 2.50],

            // Load balancer
            ['resource_type' => 'lb', 'hardware_metric' => 'base',        'cost_per_unit' => 10.00],
            ['resource_type' => 'lb', 'hardware_metric' => 'rps',         'cost_per_unit' => 0.008],
            ['resource_type' => 'lb', 'hardware_metric' => 'region',      'cost_per_unit' => 4.00],

            // Object / block storage
            ['resource_type' => 'store', 'hardware_metric' => 'base',     'cost_per_unit' => 2.00],
            ['resource_type' => 'store', 'hardware_metric' => 'storage_gb','cost_per_unit' => 0.023],
            ['resource_type' => 'store', 'hardware_metric' => 'iops',     'cost_per_unit' => 0.065],
        ];

        foreach ($rates as $rate) {
            ResourceRate::updateOrCreate(
                ['resource_type' => $rate['resource_type'], 'hardware_metric' => $rate['hardware_metric']],
                ['cost_per_unit' => $rate['cost_per_unit']]
            );
        }
    }
}
