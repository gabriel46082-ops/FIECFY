# 🎵 fiecfy

Aplicação desenvolvida com **Laravel** no back-end e **React + Tailwind CSS** no front-end.

Caso queira rodar o repositorio local configuro e arquivo .env:


### Front-end (`frontend/.env`)
VITE_API_URL=http://localhost:8000/api

### Back-end (`backend/.env`)

APP_NAME=FIECfy
APP_ENV=local
APP_KEY=
APP_URL=http://localhost:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=fiecfy
DB_USERNAME=root
DB_PASSWORD=

MAIL_MAILER=log
---

## ✨ Funcionalidades

- **Autenticação completa:** Cadastro de novos usuários, login e logout com tokens via **Laravel Sanctum**.
- **Player de áudio:** Reprodução contínua de músicas com suporte a streaming (`Accept-Ranges`).
- **Playlists e Catálogo:** Criação e gerenciamento de playlists personalizadas, listagem de músicas, artistas e álbuns.
- **Interface responsiva:** Layout moderno adaptado para desktop e dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

### Front-end
- **React** (Vite)
- **React Router DOM** (Gerenciamento de rotas)
- **Tailwind CSS** (Estilização)
- **Axios** (Comunicação com a API)
- **Sonner** (Notificações toast)

### Back-end
- **PHP 8+ / Laravel**
- **Laravel Sanctum** (Autenticação via API Token)
- **MySQL** (Banco de dados relacional)

### Infraestrutura & Deploy
- **Vercel** (Hospedagem do Front-end)
- **Railway** (Hospedagem da API Laravel e Banco de Dados MySQL)

---

## 📂 Estrutura do Projeto

```bash
fiecfy/
├── backend/     # API RESTful em Laravel
└── frontend/    # Interface web em React + Vite
