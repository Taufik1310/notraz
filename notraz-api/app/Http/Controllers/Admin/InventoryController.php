<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\StockHistory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        $rows = Product::with('variants')->orderBy('name')->get()->flatMap(function ($p) {
            if ($p->variants->isEmpty()) {
                return [[
                    'product_id' => $p->id,
                    'variant_id' => null,
                    'name' => $p->name,
                    'label' => null,
                    'stock' => $p->stock,
                    'low' => $p->stock <= Product::LOW_STOCK,
                ]];
            }
            return $p->variants->map(fn($v) => [
                'product_id' => $p->id,
                'variant_id' => $v->id,
                'name' => $p->name,
                'label' => trim("{$v->color} {$v->size}"),
                'stock' => $v->stock,
                'low' => $v->stock <= Product::LOW_STOCK,
            ]);
        })->values();

        return $request->boolean('low') ? $rows->where('low', true)->values() : $rows;
    }

    public function adjust(Request $request)
    {
        $data = $request->validate([
            'product_id' => 'required|exists:products,id',
            'variant_id' => 'nullable|exists:product_variants,id',
            'change' => 'required|integer|not_in:0',
            'note' => 'nullable|string|max:255',
        ]);

        $newStock = DB::transaction(function () use ($data, $request) {
            $model = ! empty($data['variant_id'])
                ? ProductVariant::where('product_id', $data['product_id'])->lockForUpdate()->findOrFail($data['variant_id'])
                : Product::lockForUpdate()->findOrFail($data['product_id']);

            $new = $model->stock + $data['change'];
            if ($new < 0) {
                throw ValidationException::withMessages(['change' => ['Stok tidak boleh negatif.']]);
            }

            $model->update(['stock' => $new]);
            StockHistory::create([
                'product_id' => $data['product_id'],
                'variant_id' => $data['variant_id'] ?? null,
                'user_id' => $request->user()->id,
                'change' => $data['change'],
                'stock_after' => $new,
                'note' => $data['note'] ?? null,
            ]);

            return $new;
        });

        return ['stock' => $newStock];
    }

    public function history()
    {
        return StockHistory::with('product:id,name')->latest()->limit(50)->get();
    }
}
