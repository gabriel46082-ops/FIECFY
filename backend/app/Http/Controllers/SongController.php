<?php

namespace App\Http\Controllers;

use App\Http\Resources\SongResource;
use App\Models\Song;
use Illuminate\Http\Request;

class SongController extends Controller
{
    public function index(Request $request)
    {
        $query = Song::with(['album.artist']);

        if ($request->filled('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }

        return SongResource::collection($query->paginate(15));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'duration' => 'required|integer|min:1',
            'release_year' => 'required|integer',
            'album_id' => 'required|exists:albums,id',
            'cover_image' => 'nullable|string',
            'audio_file' => 'nullable|file|mimes:mp3,wav,ogg|max:15360',
            'audio_url' => 'nullable|string',
        ]);

        if ($request->hasFile('audio_file')) {
            $path = $request->file('audio_file')->store('songs', 'public');
            $data['audio_url'] = asset('storage/' . $path);
        }

        $song = Song::create($data);
        return new SongResource($song->load('album.artist'));
    }

    public function show($id)
    {
        $song = Song::with(['album.artist'])->findOrFail($id);
        return new SongResource($song);
    }

    public function update(Request $request, $id)
    {
        $song = Song::findOrFail($id);
        $song->update($request->only(['title', 'duration', 'release_year', 'album_id', 'audio_url']));
        return new SongResource($song->load('album.artist'));
    }

    public function destroy($id)
    {
        $song = Song::findOrFail($id);
        $song->delete();
        return response()->json(['message' => 'Música excluída com sucesso!'], 200);
    }
}