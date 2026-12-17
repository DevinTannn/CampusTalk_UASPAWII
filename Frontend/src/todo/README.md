# TODO Frontend CampusTalk

Kerangka frontend ini mengikuti resource pada backend. File-file di bawah sengaja hanya berupa placeholder dan belum berisi implementasi.

## Resource backend

- `users` → pengguna (`nama`, `email`, `npm`, `nidn`, `role`)
- `groups` → grup (`nama`, `pembuatId`)
- `channels` → channel (`name`, `kelas`, `dosenId`)
- `messages` → pesan (`userId`, `channelId`, `groupId`, `isi`)

## Endpoint yang perlu dihubungkan nanti

- `GET/POST /users`, `GET /users/:id`
- `GET/POST /groups`, `GET /groups/:id`
- `GET/POST /channels`, `GET /channels/:id`
- `GET/POST /messages`, `DELETE /messages/:id`
