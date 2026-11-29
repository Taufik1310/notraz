<?php

use App\Http\Controllers\Admin;
use App\Http\Controllers\CatalogController;
use Illuminate\Support\Facades\Route;

// Publik
Route::get('categories', [CatalogController::class, 'categories']);
Route::get('products', [CatalogController::class, 'products']);
Route::get('products/{slug}', [CatalogController::class, 'product']);
Route::post('products/{product}/click', [CatalogController::class, 'click'])->middleware('throttle:30,1');
Route::get('promotions', [CatalogController::class, 'promotions']);

// Admin
Route::prefix('admin')->group(function () {
    Route::post('login', [Admin\AuthController::class, 'login'])->middleware('throttle:5,1');

    Route::middleware(['auth:sanctum', 'role:admin,owner'])->group(function () {
        Route::get('me', [Admin\AuthController::class, 'me']);
        Route::post('logout', [Admin\AuthController::class, 'logout']);
        Route::get('dashboard', Admin\DashboardController::class);

        Route::apiResource('products', Admin\ProductController::class);
        Route::post('products/{product}/images', [Admin\ProductImageController::class, 'store']);
        Route::delete('images/{image}', [Admin\ProductImageController::class, 'destroy']);

        Route::apiResource('categories', Admin\CategoryController::class)->except('show');
        Route::apiResource('promotions', Admin\PromotionController::class)->except('show');

        Route::get('inventory', [Admin\InventoryController::class, 'index']);
        Route::post('inventory/adjust', [Admin\InventoryController::class, 'adjust']);
        Route::get('inventory/history', [Admin\InventoryController::class, 'history']);

        Route::get('reports', Admin\ReportController::class)->middleware('role:owner');
    });
});
