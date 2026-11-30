<?php

namespace App\Http\Controllers;

use App\Models\Playlist;
use Illuminate\Http\Request;

class PlaylistController extends Controller
{
    public function index(Request $request)
    {
        $playlists = Playlist::with(['songs.album.artist'])
            ->where('user_id', $request->user()->id)
            ->get();

        return response()->json($playlists, 200);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'img_url_playlist' => 'nullable|string|max:500',
        ]);

        $data['user_id'] = $request->user()->id;
        $playlist = Playlist::create($data);

        return response()->json($playlist->load('songs'), 201);
    }

    public function show(Request $request, $id)
    {
        $playlist = Playlist::with(['songs.album.artist'])
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json($playlist, 200);
    }

    public function destroy(Request $request, $id)
    {
        $playlist = Playlist::where('user_id', $request->user()->id)->findOrFail($id);
        $playlist->delete(); // SoftDelete
        return response()->json(['message' => 'Playlist removida com sucesso.'], 200);
    }

    public function addSong(Request $request, $id)
    {
        $request->validate(['song_id' => 'required|exists:songs,id']);
        $playlist = Playlist::where('user_id', $request->user()->id)->findOrFail($id);
        $playlist->songs()->syncWithoutDetaching([$request->song_id]);

        return response()->json($playlist->load('songs.album.artist'), 200);
    }

    public function removeSong(Request $request, $id, $songId)
    {
        $playlist = Playlist::where('user_id', $request->user()->id)->findOrFail($id);
        $playlist->songs()->detach($songId);

        return response()->json($playlist->load('songs.album.artist'), 200);
    }
}