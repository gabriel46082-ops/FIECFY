<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreAlbumRequest extends FormRequest
{
    public function authorize(): bool { return true; }

    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'release_year' => 'required|integer|min:1900|max:2030',
            'artist_id' => 'required|exists:artists,id',
            'cover_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',
        ];
    }
}