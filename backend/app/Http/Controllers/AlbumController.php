<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreAlbumRequest;
use App\Models\Album;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AlbumController extends Controller
{
    public function index(Request $request)
    {
        $query = Album::with(['artist', 'songs']);

        if ($request->filled('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        return response()->json($query->paginate(12), 200);
    }

    public function store(StoreAlbumRequest $request)
    {
        $data = $request->validated();

        if ($request->hasFile('cover_image')) {
            $path = $request->file('cover_image')->store('covers', 'public');
            $data['cover_image'] = asset('storage/' . $path);
        }

        $album = Album::create($data);
        return response()->json($album->load('artist'), 201);
    }

    public function show($id)
    {
        $album = Album::with(['artist', 'songs'])->findOrFail($id);
        return response()->json($album, 200);
    }

    public function update(Request $request, $id)
    {
        $album = Album::findOrFail($id);
        $album->update($request->only(['title', 'release_year', 'artist_id']));
        return response()->json($album, 200);
    }

    public function destroy($id)
    {
        $album = Album::findOrFail($id);
        $album->delete(); // SoftDelete
        return response()->json(['message' => 'Álbum movido para a lixeira com sucesso.'], 200);
    }
}