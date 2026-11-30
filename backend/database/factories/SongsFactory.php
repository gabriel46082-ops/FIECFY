<?php

namespace Database\Factories;

use App\Models\Songs;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Songs>
 */
class SongsFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            //
            'title' => fake()->words(4, true),
            'release_year' => fake()->year(),
            'cover_image' => fake()->imageUrl(),
            'album_id' => \App\Models\Album::factory()
        ];
    }
}
