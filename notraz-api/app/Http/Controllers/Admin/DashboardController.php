<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use App\Models\ProductClick;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $since = now()->subDays(29)->startOfDay();

        $perDay = ProductClick::where('created_at', '>=', $since)
            ->selectRaw('DATE(created_at) as day, COUNT(*) as total')
            ->groupBy('day')->orderBy('day')->get();

        $top = ProductClick::where('created_at', '>=', $since)
            ->selectRaw('product_id, COUNT(*) as total')
            ->groupBy('product_id')->orderByDesc('total')->limit(5)
            ->with('product:id,name')->get();

        $products = Product::with('variants')->get();
        $attention = $products->filter(fn($p) => $p->stock_status !== 'in_stock')->values();

        return [
            'active_products' => $products->where('is_active', true)->count(),
            'categories' => Category::count(),
            'total_stock' => $products->sum(fn($p) => $p->total_stock),
            'clicks_30d' => (int) $perDay->sum('total'),
            'clicks_per_day' => $perDay,
            'top_products' => $top->map(fn($c) => ['name' => $c->product?->name, 'total' => (int) $c->total]),
            'needs_attention' => $attention->take(10)->map(fn($p) => [
                'id' => $p->id,
                'name' => $p->name,
                'stock' => $p->total_stock,
                'status' => $p->stock_status,
            ]),
            'recent_products' => Product::latest()->limit(5)->get(['id', 'name', 'created_at']),
        ];
    }
}
