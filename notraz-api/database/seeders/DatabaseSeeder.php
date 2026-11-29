<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        \App\Models\User::updateOrCreate(
            ['email' => 'medshitt@notraz.id'],
            ['name' => 'medshitt', 'password' => \Hash::make('medshitt'), 'role' => 'owner']
        );

        foreach (['T-Shirt', 'Accessories'] as $name) {
            \App\Models\Category::firstOrCreate(['slug' => \Str::slug($name)], ['name' => $name]);
        }
    }
}
