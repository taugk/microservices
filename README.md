# 🚀 API Data Management System

Sistem manajemen data berbasis **Microservices** yang mengintegrasikan 4 layanan backend, API Gateway, dan frontend modern menggunakan **React, TypeScript, & Tailwind CSS**.

## 📋 Ringkasan Proyek

Sistem ini mendukung autentikasi berbasis peran (**RBAC**), operasi CRUD data, serta sistem pelaporan (reporting) yang terpusat melalui satu pintu (Gateway).

### Kredensial Default
| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@gmail.com` | `admin123` |
| **Pembeli** | `siti@kemenkes.go.id` | `password123` |

---

## 🏗️ Struktur Proyek

```text
api-data-system/
├── gateway/             # Entry point utama (Port 3000)
├── auth-service/        # Autentikasi & JWT (Port 3001)
├── rbac-service/        # Management Role & Access (Port 3002)
├── data-service/        # Core Data Logic & CRUD (Port 3003)
├── report-service/      # Service Pelaporan (Port 3004)
├── frontend/            # React + Vite + TS + Tailwind
├── docker-compose.yml   # Orchestration seluruh container
└── .env                 # Konfigurasi Environment global

## 📦 Struktur Proyek

```

api-data-system/
├── docker-compose.yml
├── .env
├── gateway/
│ └── src/
├── auth-service/
│ └── src/
├── rbac-service/
│ └── src/
├── data-service/
│ └── src/
├── report-service/
│ └── src/
└── frontend/
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── src/

````

---

## 🚀 Instalasi Cepat

### 1️⃣ Clone / Extract ZIP

```bash
unzip api-data-system.zip
cd api-data-system
````

### 2️⃣ Jalankan Semua Services

```bash
docker-compose up -d
```

- API Gateway: [http://localhost:3000](http://localhost:3000)
- Auth Service: [http://localhost:3001](http://localhost:3001)
- RBAC Service: [http://localhost:3002](http://localhost:3002)
- Data Service: [http://localhost:3003](http://localhost:3003)
- Report Service: [http://localhost:3004](http://localhost:3004)
- MySQL: ports 3307–3309

### 3️⃣ Jalankan Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend: [http://localhost:5173](http://localhost:5173)

---

## 🔧 Konfigurasi Docker

File `docker-compose.yml` sudah mengatur semua service backend dan database.
Database sudah siap pakai, **tidak perlu migration manual**.

**Environment file `.env`:**

```env
NODE_ENV=development
MYSQL_ROOT_PASSWORD=password123
JWT_SECRET=rahasia_api_data_2026
GATEWAY_SECRET=gateway-secret

GATEWAY_PORT=3000
AUTH_PORT=3001
RBAC_PORT=3002
DATA_PORT=3003
REPORT_PORT=3004
```

---

## 🎯 Cara Penggunaan

### Start Sistem Lengkap

```bash
docker-compose up -d
docker-compose ps
```

### Stop Sistem

```bash
docker-compose down
```

### Restart Service Tertentu

```bash
docker-compose restart data-service
```

### Lihat Logs

```bash
docker-compose logs -f gateway
docker-compose logs data-service
```

---

## 🚀 Fitur Utama

1. **Authentication & Authorization** – Login dengan role-based access (Admin / Pembeli)
2. **Data Management** – CRUD data melalui API
3. **Reporting System** – Generate dan manage report
4. **API Gateway** – Single entry point untuk semua service
5. **React Frontend** – Interface modern, responsive, TypeScript & Tailwind
6. **Microservices Architecture** – Service terpisah, mudah scale

---

**Login default:**

- Admin: `admin@gmail.com` / `admin123`
- Pembeli: `siti@kemenkes.go.id` / `password123`

Sistem siap digunakan hanya dengan:

```bash
docker-compose up -d
cd frontend && npm run dev
```

---
