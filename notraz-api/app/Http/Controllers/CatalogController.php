<?php

namespace App\Http\Controllers;

use App\Http\Resources\ProductResource;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductClick;
use App\Models\Promotion;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CatalogController extends Controller
{
    public function categories()
    {
        return Category::where('is_active', true)
            ->withCount(['products as products_count' => fn($q) => $q->where('is_active', true)])
            ->orderBy('name')
            ->get()
            ->map(function (Category $c) {
                $covers = Product::active()
                    ->where('category_id', $c->id)
                    ->whereHas('images')
                    ->with('images')
                    ->latest()->limit(2)->get()
                    ->map(fn($p) => Storage::disk('public')->url($p->images->first()->path))
                    ->values();

                return [
                    'id' => $c->id,
                    'name' => $c->name,
                    'slug' => $c->slug,
                    'description' => $c->description,
                    'products_count' => $c->products_count,
                    'covers' => $covers,
                ];
            })->values();
    }

    public function products(Request $request)
    {
        $query = Product::active()->with(['category', 'images', 'variants'])
            ->when($request->query('search'), fn($q, $s) => $q->where(
                fn($w) => $w->where('name', 'ilike', "%{$s}%")->orWhere('description', 'ilike', "%{$s}%")
            ))
            ->when($request->query('category'), fn($q, $c) => $q->whereHas(
                'category',
                fn($x) => $x->where('slug', $c)->where('is_active', true)
            ))
            ->when($request->boolean('featured'), fn($q) => $q->where('is_featured', true));

        match ($request->query('sort')) {
            'price_asc' => $query->orderBy('price'),
            'price_desc' => $query->orderByDesc('price'),
            default => $query->latest(),
        };

        $perPage = min((int) $request->query('per_page', 12), 48);

        return ProductResource::collection($query->paginate($perPage)->withQueryString());
    }

    public function product(string $slug)
    {
        $product = Product::active()->with(['category', 'images', 'variants'])
            ->where('slug', $slug)->firstOrFail();

        return new ProductResource($product);
    }

    public function click(Request $request, Product $product)
    {
        ProductClick::create([
            'product_id' => $product->id,
            'variant_label' => $request->filled('variant') ? mb_substr($request->input('variant'), 0, 60) : null,
        ]);
        return response()->noContent();
    }

    public function promotions()
    {
        return Promotion::where('is_active', true)
            ->where(fn($q) => $q->whereNull('starts_at')->orWhere('starts_at', '<=', now()))
            ->where(fn($q) => $q->whereNull('ends_at')->orWhere('ends_at', '>=', now()))
            ->latest()->get();
    }
}
