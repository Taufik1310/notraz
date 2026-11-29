<?php

namespace App\Models\Concerns;

use Illuminate\Support\Str;

trait HasSlug
{
    protected static function bootHasSlug(): void
    {
        static::creating(function ($model) {
            $base = Str::slug($model->slug ?: $model->name);
            $slug = $base;
            $i = 2;

            while (
                static::withoutGlobalScopes()
                ->where('slug', $slug)
                ->exists()
            ) {
                $slug = $base . '-' . $i++;
            }

            $model->slug = $slug;
        });
    }
}
