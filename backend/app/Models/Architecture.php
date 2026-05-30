<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Architecture extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'canvas_layout_json',
    ];

    /**
     * Automatically cast canvas_layout_json to/from array.
     * Laravel stores it as JSON text in MySQL and decodes on retrieval.
     */
    protected $casts = [
        'canvas_layout_json' => 'array',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
