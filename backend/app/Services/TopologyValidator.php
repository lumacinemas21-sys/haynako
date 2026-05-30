<?php

namespace App\Services;

class TopologyValidator
{
    /**
     * Run structural constraint checks on the canvas layout.
     * Returns an array of human-readable error strings.
     * Empty array = valid topology.
     */
    public function check(array $layout): array
    {
        $errors      = [];
        $nodes       = collect($layout['nodes'] ?? []);
        $connections = collect($layout['connections'] ?? []);

        // Build adjacency: node_id => [connected_node_id, ...]
        $adjacency = $nodes->pluck('id')->mapWithKeys(fn ($id) => [$id => collect()]);

        foreach ($connections as $conn) {
            $adjacency[$conn['from']]?->push($conn['to']);
            $adjacency[$conn['to']]?->push($conn['from']);
        }

        foreach ($nodes as $node) {
            $peers = $adjacency[$node['id']] ?? collect();

            // Rule 1: Every storage block must have at least one connection
            if ($node['type'] === 'store' && $peers->isEmpty()) {
                $errors[] = "{$node['id']} has no access channel — storage must connect to a VM or DB.";
            }

            // Rule 2: Load balancers must connect to at least one VM
            if ($node['type'] === 'lb') {
                $peerTypes = $nodes
                    ->whereIn('id', $peers->toArray())
                    ->pluck('type');

                if (!$peerTypes->contains('vm')) {
                    $errors[] = "{$node['id']} is not linked to any virtual machine.";
                }
            }

            // Rule 3: No completely isolated nodes (warn as error)
            if ($peers->isEmpty() && $node['type'] !== 'store') {
                // store is already caught above with a more specific message
                $errors[] = "{$node['id']} is isolated — all nodes must be connected.";
            }
        }

        // Rule 4: Connection endpoints must reference existing node IDs
        $nodeIds = $nodes->pluck('id');
        foreach ($connections as $conn) {
            if (!$nodeIds->contains($conn['from'])) {
                $errors[] = "Connection references unknown node '{$conn['from']}'.";
            }
            if (!$nodeIds->contains($conn['to'])) {
                $errors[] = "Connection references unknown node '{$conn['to']}'.";
            }
        }

        return $errors;
    }
}
