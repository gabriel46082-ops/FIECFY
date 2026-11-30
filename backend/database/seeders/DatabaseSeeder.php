<?php

namespace Database\Seeders;

use App\Models\Album;
use App\Models\Artist;
use App\Models\Playlist;
use App\Models\Song;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::create([
            'name' => 'Aluno FIEC',
            'email' => 'aluno@fiecfy.com',
            'password' => Hash::make('123456'),
        ]);

        // CATALOGO DE MUSICAS PRÉ REGISTRADO NO FIECFY
        $catalogo = [
            [
                'artist' => 'Queen',
                'genre' => 'Rock Clássico',
                'album' => 'Queen',
                'year' => 1975,
                'cover' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCeM0ZbWgM-MUxOt-VcC-4AiVlgjEoOnkTUQl2LpjUgg&s=10',
                'song' => 'Bohemian Rhapsody',
                'duration' => 354,
                'url' => url('api/stream/musica1.mp3'),
            ],
            [
                'artist' => 'Korn',
                'genre' => 'Nu Metal',
                'album' => 'Korn',
                'year' => 1994,
                'cover' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVI_LGCg7LVW5WYbgZUlTdehT7vyoNHl5yugN75_8AVw&s=10',
                'song' => 'Blind',
                'duration' => 258,
                'url' => url('api/stream/musica2.mp3'),
            ],
            [
                'artist' => 'Metallica',
                'genre' => 'Heavy Metal',
                'album' => 'Metallica',
                'year' => 1991,
                'cover' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSb8_fOy-yp8YNQDgtcYF7Z-1XwtoOPVen7kNsJoUxFzg&s=10',
                'song' => 'Enter Sandman',
                'duration' => 331,
                'url' => url('api/stream/musica3.mp3'),
            ],
            [
                'artist' => 'Limp Bizkit',
                'genre' => 'Nu Metal',
                'album' => 'Limp Bizkit',
                'year' => 2000,
                'cover' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuE_SLPGtlCsAJL2t42_I3XFZoscWWKvKFY3d-TcbpiA&s=10',
                'song' => 'My Generation',
                'duration' => 221,
                'url' => url('api/stream/musica4.mp3'),
            ],
            [
                'artist' => 'Slipknot',
                'genre' => 'Nu Metal',
                'album' => 'Slipknot',
                'year' => 2004,
                'cover' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvaumpXrCgZks5nHZhyuCheP_zBSSw0CeJSGyQ7KJKnQ&s=10',
                'song' => 'Duality',
                'duration' => 211,
                'url' => url('api/stream/musica5.mp3'),
            ]
        ];

        foreach ($catalogo as $item) {
            $artist = Artist::create([
                'name' => $item['artist'],
                'genre' => $item['genre'],
                'profile_pic_url' => $item['cover'],
            ]);

            $album = Album::create([
                'title' => $item['album'],
                'release_year' => $item['year'],
                'cover_image' => $item['cover'],
                'artist_id' => $artist->id,
            ]);

            Song::create([
                'title' => $item['song'],
                'duration' => $item['duration'],
                'release_year' => $item['year'],
                'cover_image' => $item['cover'],
                'audio_url' => $item['url'],
                'album_id' => $album->id,
            ]);
        }

        // factory pedido na atividade
        Artist::factory(4)->create();

        $playlist = Playlist::create([
            'name' => 'Músicas curtidas',
            'description' => 'Melhores Rocks',
            'img_url_playlist' => 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLtmAsGN5Tk-d9FfJU89dCK_VAtGP-zm65l1G8MbYwVA&s=10',
            'user_id' => $user->id,
        ]);

        $playlist->songs()->attach(Song::take(4)->pluck('id'));
    }
}