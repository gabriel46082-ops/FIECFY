<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Artist;

class ArtistaController extends Controller
{

public function store(Request $request) {

$novoArtista = $request->validate([
    'name' => "required|string|max:255",
    'genre' => "required|string|max:255",
    'profile_pic_url' => "nullable|string|max:255"
]);

$artistas = Artist::create($novoArtista);

return response()->json($artistas, 201);

}



public function index() 
    {
     $artista = Artist::all();

        return response()->json([
            "dados" => $artista], 200);
    }



public function show($id) {

$artista = Artist::with('albums')->findOrFail($id);

return response()->json($artista, 201);
}



public function update(Request $request, $id) {
    $artista = Artist::findOrFail($id);

    $artista->update($request->all());

    return response()->json($artista, 200);
}




public function destroy($id){

    $artista = Artist::findOrFail($id);

    $artista->delete($id);
    
    return response()->json([
        "mensagem" => "excluido com sucesso"
    ], 201);
}
}
