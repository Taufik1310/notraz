<?php

namespace App\Models;

use App\Models\Concerns\HasSlug;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use HasSlug, SoftDeletes;

    public const LOW_STOCK = 5;

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'care_info',
        'price',
        'shopee_url',
        'stock',
        'is_featured',
        'is_active',
    ];

    protected $casts = [
        'price' => 'integer',
        'stock' => 'integer',
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
    ];

    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }
    public function images(): HasMany
    {
        return $this->hasMany(ProductImage::class)->orderBy('sort_order');
    }
    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function scopeActive($q)
    {
        return $q->where('is_active', true);
    }

    public function getTotalStockAttribute(): int
    {
        return $this->variants->isNotEmpty() ? (int) $this->variants->sum('stock') : $this->stock;
    }

    public function getStockStatusAttribute(): string
    {
        $s = $this->total_stock;
        return $s <= 0 ? 'sold_out' : ($s <= self::LOW_STOCK ? 'low_stock' : 'in_stock');
    }
}
