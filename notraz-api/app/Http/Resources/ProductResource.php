<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ProductResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'care_info' => $this->care_info,
            'price' => $this->price,
            'stock' => $this->stock,
            'shopee_url' => $this->shopee_url,
            'is_featured' => $this->is_featured,
            'is_active' => $this->is_active,
            'total_stock' => $this->total_stock,
            'stock_status' => $this->stock_status,
            'created_at' => $this->created_at,
            'category' => $this->whenLoaded('category', fn() => $this->category?->only('id', 'name', 'slug')),
            'images' => $this->whenLoaded('images', fn() => $this->images->map(fn($i) => [
                'id' => $i->id,
                'url' => Storage::disk('public')->url($i->path),
            ])),
            'variants' => $this->whenLoaded('variants', fn() => $this->variants->map->only('id', 'color', 'size', 'sku', 'stock')),
        ];
    }
}
