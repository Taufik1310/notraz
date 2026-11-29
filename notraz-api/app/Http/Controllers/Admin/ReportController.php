<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProductClick;
use Illuminate\Http\Request;

class ReportController extends Controller
{
    public function __invoke(Request $request)
    {
        $from = ($request->date('from') ?? now()->subDays(29))->startOfDay();
        $to = ($request->date('to') ?? now())->endOfDay();

        $rows = ProductClick::whereBetween('created_at', [$from, $to])
            ->selectRaw('product_id, COUNT(*) as total')
            ->groupBy('product_id')->orderByDesc('total')
            ->with('product:id,name,price')->get()
            ->map(fn($c) => [
                'name' => $c->product?->name,
                'price' => $c->product?->price,
                'clicks' => (int) $c->total,
            ]);

        return [
            'from' => $from->toDateString(),
            'to' => $to->toDateString(),
            'products' => $rows,
            'total_clicks' => $rows->sum('clicks')
        ];
    }
}
