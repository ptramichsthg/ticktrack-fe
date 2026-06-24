# 🎫 TickTrack Frontend

Frontend application untuk TickTrack - Sistem Manajemen Tiket Support yang dibangun dengan Vue.js 3.

## 🚀 Tech Stack

- **Vue.js 3** - Progressive JavaScript Framework
- **Pinia** - State Management
- **Vue Router** - Routing
- **Axios** - HTTP Client
- **Tailwind CSS** - Utility-first CSS Framework
- **Feather Icons** - Beautiful Icon Set
- **Vite** - Build Tool

## 📁 Struktur Folder

```
src/
├── assets/          # Static assets (images, fonts, etc.)
├── components/      # Reusable components
│   └── admin/       # Admin-specific components
├── layouts/         # Layout components
│   ├── Auth.vue     # Layout untuk halaman auth
│   ├── App.vue      # Layout untuk user pages
│   └── Admin.vue    # Layout untuk admin pages
├── plugins/         # Plugin configurations
│   └── axios.js     # Axios configuration
├── router/          # Vue Router configuration
│   └── index.js     # Route definitions
├── stores/          # Pinia stores
│   ├── auth.js      # Authentication state
│   ├── ticket.js    # Ticket management
│   ├── user.js      # User management
│   ├── category.js  # Category management
│   └── notification.js # Notification state
├── views/           # Page components
│   ├── auth/        # Authentication pages
│   ├── app/         # User pages
│   └── admin/       # Admin pages
├── App.vue          # Root component
└── main.js          # Application entry point
```

## 🎨 Fitur UI

### Layouts
- **Auth Layout** - Untuk halaman login dan register
- **App Layout** - Untuk halaman user (dashboard, tickets, profile)
- **Admin Layout** - Untuk halaman admin dengan sidebar

### Pages

**Authentication:**
- Login
- Register

**User Pages:**
- Dashboard - Overview tiket user
- Create Ticket - Form buat tiket baru
- My Tickets - Daftar tiket user
- Ticket Detail - Detail dan reply tiket
- Notifications - Daftar notifikasi
- Profile - Kelola profil user
- Settings - Pengaturan akun

**Admin Pages:**
- Admin Dashboard - Statistik semua tiket
- Ticket List - Kelola semua tiket
- User Management - CRUD pengguna
- Category Management - CRUD kategori
- Reports - Laporan dan analitik

## 🔧 Setup & Installation

### Prerequisites
- Node.js 18+ dan npm/yarn
- Backend API sudah running

### Installation

```bash
# Install dependencies
npm install

# Copy environment file (jika ada)
cp .env.example .env

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## ⚙️ Configuration

### API Base URL

Edit file `src/plugins/axios.js` untuk mengatur base URL API:

```javascript
const instance = axios.create({
  baseURL: 'http://localhost:8000/api', // Sesuaikan dengan backend URL
  timeout: 10000,
})
```

### Router Configuration

Routes didefinisikan di `src/router/index.js` dengan middleware:
- `requireAuth` - Halaman yang memerlukan login
- `requireAdmin` - Halaman khusus admin
- `guest` - Halaman untuk user yang belum login

## 🎯 State Management (Pinia)

### Auth Store (`stores/auth.js`)
- Login/Logout
- Get current user
- Check authentication status

### Ticket Store (`stores/ticket.js`)
- Fetch tickets dengan filter
- Create ticket
- Update ticket status/priority
- Reply to ticket
- Delete ticket

### User Store (`stores/user.js`)
- Fetch users dengan filter
- Create user
- Update user
- Delete user
- Toggle user status

### Category Store (`stores/category.js`)
- Fetch categories
- Create category
- Update category
- Delete category

### Notification Store (`stores/notification.js`)
- Fetch notifications
- Mark as read
- Mark all as read
- Delete notification

## 🎨 Styling

Project ini menggunakan **Tailwind CSS** untuk styling dengan konfigurasi custom:

### Color Palette
- Primary: Blue (#3B82F6)
- Success: Green (#10B981)
- Warning: Yellow (#F59E0B)
- Danger: Red (#EF4444)
- Info: Purple (#8B5CF6)

### Components
- Buttons dengan berbagai variant
- Form inputs dengan validation states
- Cards dengan shadow dan border
- Modals dengan backdrop
- Badges untuk status
- Loading spinners
- Empty states

## 🔐 Authentication Flow

1. User login melalui `/login`
2. Token disimpan di localStorage
3. Axios interceptor menambahkan token ke setiap request
4. Router guard mengecek authentication
5. Redirect ke dashboard jika berhasil

## 📱 Responsive Design

Aplikasi fully responsive dengan breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚦 Route Guards

### Guest Routes
Hanya bisa diakses jika belum login:
- `/login`
- `/register`

### Protected Routes
Memerlukan authentication:
- `/dashboard`
- `/tickets/*`
- `/profile`
- `/notifications`

### Admin Routes
Memerlukan role admin:
- `/admin/*`

## 🎭 Icons

Menggunakan **Feather Icons** dengan component wrapper:

```vue
<FeatherIcon name="user" class="w-5 h-5" />
```

Icons di-render dengan `feather.replace()` setelah component mounted.

## 🔄 API Integration

Semua API calls menggunakan Axios dengan:
- Base URL configuration
- Request/Response interceptors
- Error handling
- Token authentication

### Example API Call

```javascript
// Di Pinia store
async fetchTickets() {
  try {
    const response = await axios.get('/tickets')
    this.tickets = response.data.data
  } catch (error) {
    console.error('Error fetching tickets:', error)
    throw error
  }
}
```

## 🐛 Error Handling

- API errors ditangkap di store
- Error messages ditampilkan dengan alert/toast
- Validation errors ditampilkan per field
- Network errors dengan retry option

## 📦 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

Output akan ada di folder `dist/`

### Deploy
Upload folder `dist/` ke web server atau hosting:
- Netlify
- Vercel
- GitHub Pages
- Nginx/Apache

## 🔧 Troubleshooting

### CORS Error
Pastikan backend sudah mengatur CORS dengan benar di `config/cors.php`

### 401 Unauthorized
- Check token di localStorage
- Pastikan token valid
- Login ulang jika token expired

### API Connection Failed
- Pastikan backend running
- Check base URL di axios config
- Check network/firewall

## 📚 Resources

- [Vue.js Documentation](https://vuejs.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Feather Icons](https://feathericons.com/)

## 📄 License

MIT License

---

<p align="center">Built with ❤️ using Vue.js 3</p>
