<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    private function rules(): array
    {
        return ['name' => 'required|string|max:100', 'description' => 'nullable|string', 'is_active' => 'boolean'];
    }

    public function index()
    {
        return Category::withCount('products')->orderBy('name')->get();
    }

    public function store(Request $request)
    {
        return response()->json(Category::create($request->validate($this->rules())), 201);
    }

    public function update(Request $request, Category $category)
    {
        $category->update($request->validate($this->rules()));
        return $category;
    }

    public function destroy(Category $category)
    {
        $category->delete(); // produk jadi tanpa kategori (nullOnDelete)
        return response()->noContent();
    }
}
