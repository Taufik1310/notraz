<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProductClick extends Model
{
    public $timestamps = false;
    protected $fillable = ['product_id', 'variant_label'];
    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}
