<?php

namespace App\Http\Requests;

use App\Models\Architecture;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\Auth;

class StoreArchitectureRequest extends FormRequest
{
    /**
     * Ensure the user is authenticated AND, if overwriting an existing
     * layout by name, that it belongs to them.
     */
    public function authorize(): bool
    {
        if (!Auth::check()) return false;

        $existing = Auth::user()->architectures()
            ->where('name', $this->input('name'))
            ->first();

        // If a layout with this name exists for another user — deny
        if ($existing && $existing->user_id !== Auth::id()) return false;

        return true;
    }

    /**
     * Field-level validation rules.
     * Structural (topology) rules are handled in TopologyValidator.
     */
    public function rules(): array
    {
        return [
            'name'                                    => 'required|string|max:120',
            'canvas_layout_json'                      => 'required|array',
            'canvas_layout_json.nodes'                => 'required|array|min:1',
            'canvas_layout_json.nodes.*.id'           => 'required|string|max:20',
            'canvas_layout_json.nodes.*.type'         => 'required|string|in:vm,db,lb,store',
            'canvas_layout_json.nodes.*.x'            => 'required|integer|min:0',
            'canvas_layout_json.nodes.*.y'            => 'required|integer|min:0',
            'canvas_layout_json.nodes.*.online'       => 'required|boolean',
            'canvas_layout_json.nodes.*.sliderA'      => 'required|integer|min:1',
            'canvas_layout_json.nodes.*.sliderB'      => 'required|integer|min:1',
            'canvas_layout_json.connections'          => 'present|array',
            'canvas_layout_json.connections.*.from'   => 'required|string',
            'canvas_layout_json.connections.*.to'     => 'required|string',
        ];
    }

    public function messages(): array
    {
        return [
            'canvas_layout_json.nodes.*.type.in' =>
                'Node type must be one of: vm, db, lb, store.',
        ];
    }
}
