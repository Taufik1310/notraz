<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Promotion;
use Illuminate\Http\Request;

class PromotionController extends Controller
{
    private function rules(): array
    {
        return [
            'title' => 'required|string|max:150',
            'description' => 'nullable|string',
            'image_url' => 'nullable|url|max:500',
            'link_url' => 'nullable|url|max:500',
            'starts_at' => 'nullable|date',
            'ends_at' => 'nullable|date|after_or_equal:starts_at',
            'is_active' => 'boolean',
        ];
    }

    public function index()
    {
        return Promotion::latest()->get();
    }

    public function store(Request $request)
    {
        return response()->json(Promotion::create($request->validate($this->rules())), 201);
    }

    public function update(Request $request, Promotion $promotion)
    {
        $promotion->update($request->validate($this->rules()));
        return $promotion;
    }

    public function destroy(Promotion $promotion)
    {
        $promotion->delete();
        return response()->noContent();
    }
}
