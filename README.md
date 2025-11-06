# Vue Socket Axios Starter Kit

Starter kit lengkap untuk Vue.js dengan integrasi Socket.io dan Axios.

## Fitur

- ✅ Vue 3 dengan Composition API
- ✅ Socket.io Client terintegrasi
- ✅ Axios untuk HTTP requests
- ✅ Vite untuk development yang cepat
- ✅ Plugin system untuk reusability
- ✅ Contoh komponen yang bisa langsung digunakan
- ✅ Responsive dan modern UI

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Copy file environment:
```bash
cp .env.example .env
```

3. Edit file `.env` sesuai dengan konfigurasi server Anda:
```
VITE_SOCKET_URL=http://localhost:3001
VITE_API_URL=http://localhost:3001/api
```

## Penggunaan

### Menjalankan Server (PENTING!)

Sebelum menjalankan aplikasi Vue, pastikan server Socket.io sudah berjalan:

1. Install dependencies server (opsional - jika ingin menggunakan server example):
```bash
# Buat folder baru untuk server atau install di folder ini
npm install express socket.io cors
# Atau copy package.json dari server-package.json dan install
```

2. Jalankan server example:
```bash
# Menggunakan npm script (disarankan)
npm run server

# Atau langsung dengan node
node server-example.js
```

Server akan berjalan di `http://localhost:3001`

### Development
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

**Catatan:** Jika Anda melihat error `ERR_CONNECTION_REFUSED`, pastikan server Socket.io sudah berjalan terlebih dahulu!

### Build untuk Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Struktur Project

```
├── src/
│   ├── components/          # Komponen Vue
│   │   ├── SocketExample.vue
│   │   └── ApiExample.vue
│   ├── plugins/             # Plugin untuk Socket dan API
│   │   ├── socket.js
│   │   └── api.js
│   ├── App.vue              # Komponen utama
│   └── main.js              # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Penggunaan Socket.io

### Menggunakan Plugin
```javascript
import { useSocket } from '@/plugins/socket'

const socket = useSocket()

// Connect
socket.connect()

// Emit event
socket.emit('message', { text: 'Hello' })

// Listen to event
socket.on('response', (data) => {
  console.log(data)
})
```

### Atau melalui inject
```javascript
import { inject } from 'vue'

const socket = inject('socket')
```

## Penggunaan Axios

### Menggunakan Plugin
```javascript
import { useApi } from '@/plugins/api'

const api = useApi()

// GET request
const response = await api.get('/users')

// POST request
const response = await api.post('/users', { name: 'John' })
```

### Atau melalui inject
```javascript
import { inject } from 'vue'

const api = inject('api')
```

## Konfigurasi

### Socket.io
Edit file `src/plugins/socket.js` untuk menyesuaikan konfigurasi koneksi Socket.io.

### Axios
Edit file `src/plugins/api.js` untuk:
- Menambahkan interceptors
- Mengatur headers default
- Menambahkan error handling

## Troubleshooting

### Error: ERR_CONNECTION_REFUSED

Jika Anda melihat error `ERR_CONNECTION_REFUSED` di console browser:

1. **Pastikan server sudah berjalan:**
   ```bash
   node server-example.js
   ```

2. **Cek URL di file `.env`:**
   Pastikan `VITE_SOCKET_URL` sesuai dengan URL server Anda

3. **Cek apakah server mendengarkan di port yang benar:**
   Default adalah port `3001`

4. **Aplikasi sudah diperbaiki untuk:**
   - ✅ Tidak auto-connect saat load (menghindari spam error)
   - ✅ Menampilkan pesan error yang jelas
   - ✅ Status indicator untuk connection state
   - ✅ Timeout handling untuk connection

### Error Handling

Aplikasi sekarang memiliki:
- ✅ Error message yang user-friendly
- ✅ Connection state indicator (Connected/Connecting/Error/Disconnected)
- ✅ Timeout handling (5 detik)
- ✅ Auto-disable reconnection untuk mencegah spam errors

## Contoh Server

File `server-example.js` sudah disediakan untuk testing. Untuk menjalankan:

```bash
# Install dependencies server
npm install express socket.io cors

# Jalankan server
node server-example.js
```

Server akan:
- ✅ Menjalankan Socket.io di `http://localhost:3001`
- ✅ Menyediakan REST API di `http://localhost:3001/api`
- ✅ Menerima dan mengirim pesan Socket.io
- ✅ Support CORS untuk development

## Lisensi

MIT

