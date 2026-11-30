<?php

namespace App\Http\Controllers;

use App\Http\Requests\GenreRequest;
use App\Models\Artist;
use App\Models\Genre;
use Illuminate\Http\Request;

class GenreController extends Controller
{
    //Create

 public function store(GenreRequest $request) {

 $validateDate = $request->only(['nome', 'description']);

$genre = Genre::create($validateDate);

return response()->json([
   "mensagem" => "Seu gênero foi criado com sucesso",
   "Gênero" => $genre
]);

 }

// Read

public function index() {

$artistas = Artist::all();

return response()->json($artistas, 200);

}

public function show($id) {
   

$artista = Artist::findOrFail($id);

return response()->json($artista, 200);

}

// Update
public function update(Request $request, $id) {

$artista = Artist::findOrFail($id);

$artista->update($request->all());

return response()->json($artista, 200);

}


// Delete
public function destroy($id) {
   $artista = Artist::findOrFail($id);

   $artista->delete();

   return response()->json(['Mensagem' => 'Apagado com sucesso!'], 200);
}


}
