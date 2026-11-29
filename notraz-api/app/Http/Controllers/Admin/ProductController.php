<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    private function rules(): array
    {
        return [
            'name' => 'required|string|max:150',
            'category_id' => 'nullable|exists:categories,id',
            'description' => 'nullable|string',
            'care_info' => 'nullable|string',
            'price' => 'required|integer|min:0',
            'shopee_url' => 'nullable|url|max:500',
            'stock' => 'nullable|integer|min:0',
            'is_featured' => 'boolean',
            'is_active' => 'boolean',
            'variants' => 'nullable|array',
            'variants.*.id' => 'nullable|integer',
            'variants.*.color' => 'nullable|string|max:50',
            'variants.*.size' => 'nullable|string|max:20',
            'variants.*.stock' => 'required|integer|min:0',
        ];
    }

    private function syncVariants(Product $product, array $variants): void
    {
        $keep = [];
        foreach ($variants as $v) {
            $variant = $product->variants()->updateOrCreate(
                ['id' => $v['id'] ?? null],
                Arr::only($v, ['color', 'size', 'stock'])
            );
            $keep[] = $variant->id;
        }
        $product->variants()->whereNotIn('id', $keep)->delete();
    }

    public function index(Request $request)
    {
        $products = Product::with(['category', 'images', 'variants'])
            ->when($request->query('search'), fn($q, $s) => $q->where('name', 'ilike', "%{$s}%"))
            ->latest()->paginate(15);

        return ProductResource::collection($products);
    }

    public function show(Product $product)
    {
        return new ProductResource($product->load(['category', 'images', 'variants']));
    }

    public function store(Request $request)
    {
        $data = $request->validate($this->rules());

        $product = DB::transaction(function () use ($data) {
            $product = Product::create(Arr::except($data, ['variants']));
            $this->syncVariants($product, $data['variants'] ?? []);
            return $product;
        });

        return (new ProductResource($product->load(['category', 'images', 'variants'])))
            ->response()->setStatusCode(201);
    }

    public function update(Request $request, Product $product)
    {
        $data = $request->validate($this->rules());

        DB::transaction(function () use ($product, $data) {
            $product->update(Arr::except($data, ['variants']));
            $this->syncVariants($product, $data['variants'] ?? []);
        });

        return new ProductResource($product->fresh()->load(['category', 'images', 'variants']));
    }

    public function destroy(Product $product)
    {
        $product->delete(); // soft delete; untuk menonaktifkan saja, set is_active = false
        return response()->noContent();
    }
}
