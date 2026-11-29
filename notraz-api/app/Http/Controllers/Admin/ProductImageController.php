<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\ProductResource;
use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductImageController extends Controller
{
    public function store(Request $request, Product $product)
    {
        $request->validate([
            'images' => 'required|array|max:8',
            'images.*' => 'image|mimes:jpg,jpeg,png,webp|max:3072',
        ]);

        $order = (int) $product->images()->max('sort_order');
        foreach ($request->file('images') as $file) {
            $product->images()->create([
                'path' => $file->store("products/{$product->id}", 'public'),
                'sort_order' => ++$order,
            ]);
        }

        return new ProductResource($product->load(['category', 'images', 'variants']));
    }

    public function destroy(ProductImage $image)
    {
        Storage::disk('public')->delete($image->path);
        $image->delete();
        return response()->noContent();
    }
}
