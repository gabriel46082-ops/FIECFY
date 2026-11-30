<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class musicaController extends Controller
{
    //

public function index() {
    $musicaController = [
        ["musica" => "Too Many Puppies", "banda" => "Primus"],
        ["musica" => "" , "banda" => ""],
        ["musica" => "", "banda" => ""]
    ];

    return response()->json([
        "sucesso" => true,
        "Playlist" => $musicaController
    ]);
}


public function show($id) {
    return response()->json([
        "sucesso" => true,
        "Playlista" => "Artista achado com sucesso"
    ]);
}

}
