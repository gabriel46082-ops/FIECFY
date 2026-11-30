<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ArtistaController;
use App\Http\Controllers\Albumcontroller;
use App\Http\Controllers\MusicaController;

Route::get('/', function () {
    return view('welcome');
});



Route::get('/artista', [ArtistaController::class, 'index']);
Route::get('/artista/{id}', [ArtistaController::class, 'show']);
Route::get('/albuns', [Albumcontroller::class, 'index']);
Route::get('/albuns/${id}', [Albumcontroller::class, 'show']);
Route::get('/musicaC', [MusicaController::class, 'index']);