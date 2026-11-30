<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class LoginController extends Controller
{
    //

public function login(Request $request, $id)
{

$validateUser = $request->validate([

"nome" => "required|string|max:255",
"email" => "required|string|unique|max:255",
"senha" => "required|string|max:255"

]);

$usuario = User::create($validateUser);


return response()->json([

"mensagem" => "Usuário cadastrado com sucesso!",
"Dados" => $usuario

]);

}


}
