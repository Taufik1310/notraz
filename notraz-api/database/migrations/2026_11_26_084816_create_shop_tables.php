<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::table('users', fn(Blueprint $t) => $t->string('role')->default('admin')->after('email'));

        Schema::create('categories', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('slug')->unique();
            $t->text('description')->nullable();
            $t->string('image')->nullable();
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });

        Schema::create('products', function (Blueprint $t) {
            $t->id();
            $t->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $t->string('name');
            $t->string('slug')->unique();
            $t->text('description')->nullable();
            $t->text('care_info')->nullable();
            $t->unsignedBigInteger('price');
            $t->string('shopee_url', 500)->nullable();
            $t->integer('stock')->default(0);
            $t->boolean('is_featured')->default(false);
            $t->boolean('is_active')->default(true);
            $t->timestamps();
            $t->softDeletes();
            $t->index(['is_active', 'created_at']);
        });

        Schema::create('product_images', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->string('path');
            $t->unsignedSmallInteger('sort_order')->default(0);
            $t->timestamps();
        });

        Schema::create('product_variants', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->string('color', 50)->nullable();
            $t->string('size', 20)->nullable();
            $t->string('sku')->nullable()->unique();
            $t->integer('stock')->default(0);
            $t->timestamps();
        });

        Schema::create('promotions', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->text('description')->nullable();
            $t->string('image_url', 500)->nullable();
            $t->string('link_url', 500)->nullable();
            $t->timestamp('starts_at')->nullable();
            $t->timestamp('ends_at')->nullable();
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });

        Schema::create('stock_histories', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->foreignId('variant_id')->nullable()->constrained('product_variants')->nullOnDelete();
            $t->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $t->integer('change');
            $t->integer('stock_after');
            $t->string('note')->nullable();
            $t->timestamps();
        });

        Schema::create('product_clicks', function (Blueprint $t) {
            $t->id();
            $t->foreignId('product_id')->constrained()->cascadeOnDelete();
            $t->string('variant_label', 60)->nullable();
            $t->timestamp('created_at')->useCurrent()->index();
        });

        // AC-006: stok tidak boleh negatif, dijaga langsung oleh database
        DB::statement('ALTER TABLE products ADD CONSTRAINT products_stock_nonneg CHECK (stock >= 0)');
        DB::statement('ALTER TABLE product_variants ADD CONSTRAINT variants_stock_nonneg CHECK (stock >= 0)');
    }

    public function down(): void
    {
        foreach (['product_clicks', 'stock_histories', 'promotions', 'product_variants', 'product_images', 'products', 'categories'] as $t) {
            Schema::dropIfExists($t);
        }
        Schema::table('users', fn(Blueprint $t) => $t->dropColumn('role'));
    }
};
