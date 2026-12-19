# Frontend CampusTalk

Folder ini berisi implementasi frontend yang disesuaikan dengan route, controller, dan model di `Backend/`. Modul grup sudah menyediakan daftar, pencarian, tambah, edit, dan hapus; modul lain masih menjadi pekerjaan lanjutan.

## Temuan dari backend

- Backend menyediakan endpoint CRUD untuk groups; users dan channels menyediakan baca/buat, sedangkan messages menyediakan baca/buat/hapus.
- Model user memiliki `password`, tetapi route user hanya menyediakan `GET /users`, `GET /users/:id`, dan `POST /users`. Tidak ada endpoint login, token/session, logout, atau verifikasi password yang terlihat.
- Controller `GET /users` mengembalikan dokumen user tanpa menyaring field `password`; backend perlu menyembunyikan field sensitif sebelum data ini dipakai di antarmuka.
- Backend juga belum memiliki middleware autentikasi/otorisasi. Middleware yang ada hanya menangani error.
- Karena itu, login dan route guard frontend dicatat sebagai pekerjaan yang menunggu dukungan autentikasi backend. Jangan menganggap `POST /users` sebagai endpoint login.

## Daftar TODO

### Autentikasi (belum didukung backend)

- `components/auth/LoginForm.jsx` — buat form email dan password, validasi input, status proses, serta tampilan kesalahan setelah endpoint login tersedia.
- `pages/LoginPage.jsx` — susun halaman login dan arahkan hasil autentikasi ke halaman aplikasi setelah alur backend ditentukan.
- `services/authService.js` — hubungkan login/logout dan penyimpanan atau penghapusan kredensial/token hanya setelah backend menyediakan kontrak autentikasi yang aman.
- `middleware/authMiddleware.js` — rencanakan penjagaan halaman (route guard) berdasarkan status autentikasi; ini penjagaan di sisi frontend, bukan pengganti middleware keamanan backend.

### Pengguna

- `components/users/UserList.jsx` — tampilkan daftar pengguna dari `GET /users`, termasuk metadata pagination (`data`, `page`, `limit`, `total`).
- `components/users/UserForm.jsx` — sediakan form pembuatan pengguna untuk `POST /users`, mengikuti field wajib `nama`, `email`, `password`, dan `role`; `role` harus sesuai enum backend.
- `pages/UsersPage.jsx` — gabungkan daftar dan form pengguna serta tangani kondisi loading, kosong, dan error. Backend belum menyediakan update atau delete pengguna.
- `services/userService.js` — integrasikan `GET /users`, `GET /users/:id`, dan `POST /users`; dukung query filter/pagination yang tersedia.

### Grup

- `components/groups/GroupList.jsx` — daftar grup, pagination, serta aksi edit dan hapus.
- `components/groups/GroupForm.jsx` — form buat/edit grup dengan nama dan deskripsi; pembuatan juga meminta `pembuatId`.
- `pages/GroupsPage.jsx` — halaman grup dengan pencarian nama, konfirmasi hapus, dan status loading/error.
- `services/groupService.js` — integrasikan endpoint daftar, detail, buat, edit, dan hapus grup.
- Bootstrap 5 digunakan sebagai CSS framework frontend.

Endpoint grup: `GET /groups`, `GET /groups/:id`, `POST /groups`, `PATCH /groups/:id`, dan `DELETE /groups/:id`. Field `deskripsi` bersifat opsional, maksimal 500 karakter.

### Channels

- `components/channels/ChannelList.jsx` — tampilkan daftar channel dari `GET /channels` beserta pagination.
- `components/channels/ChannelForm.jsx` — sediakan form `POST /channels` dengan field wajib `name`, `kelas`, dan `dosenId`.
- `pages/ChannelsPage.jsx` — gabungkan daftar dan form channel serta tangani loading, kosong, dan error.
- `services/channelService.js` — integrasikan `GET /channels`, `GET /channels/:id`, dan `POST /channels`, termasuk filter `name`/`kelas`/`dosenId` dan pagination.

### Messages

- `components/messages/MessageList.jsx` — tampilkan pesan dari `GET /messages`, mendukung filter `userId`, `channelId`, `groupId`, atau `isi`, pagination, dan aksi hapus jika diperlukan.
- `components/messages/MessageForm.jsx` — sediakan form `POST /messages` dengan `userId` dan `isi` serta tujuan `channelId` atau `groupId` sesuai alur produk.
- `pages/MessagesPage.jsx` — gabungkan daftar dan form pesan; tampilkan status loading/error dan konfirmasi sebelum hapus.
- `services/messageService.js` — integrasikan `GET /messages`, `POST /messages`, dan `DELETE /messages/:id`; backend tidak menyediakan `GET /messages/:id` meskipun controllernya memiliki handler tersebut.

## Bentuk response yang perlu diperhatikan

Endpoint daftar mengembalikan `{ data, page, limit, total }`. Endpoint pembuatan mengembalikan dokumen baru dengan status `201`; endpoint penghapusan mengembalikan `{ message }`. Error backend mengembalikan `{ message }`.
