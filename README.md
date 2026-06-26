# SpringMart — Full-Stack E-Commerce App

A full-stack e-commerce application built with **Spring Boot 3** (backend) and **React + Vite** (frontend), featuring JWT authentication, product management, a shopping cart, and Cloudinary image uploads.

---

## 📸 Screenshots

> *(Add screenshots here by placing images in the repo and linking them below)*
>
> ```
> ![Home Page](docs/screenshots/home.png)
> ![Product Detail](docs/screenshots/product.png)
> ![Login](docs/screenshots/login.png)
> ```

---

## 🧱 Tech Stack

| Layer     | Technology                            |
|-----------|---------------------------------------|
| Backend   | Java 17, Spring Boot 3, Spring Security, JWT |
| Database  | PostgreSQL                            |
| Frontend  | React 18, Vite, React Router, Bootstrap 5 |
| Images    | Cloudinary                            |
| Auth      | JWT (stateless)                       |

---

## 📁 Project Structure

```
Ecommerce Website/
├── ecommerce/          # Spring Boot backend
│   └── src/main/
│       ├── java/       # Controllers, Services, Filters, Entities
│       └── resources/
│           └── application.properties
└── frontend/           # React + Vite frontend
    └── src/
        ├── components/
        ├── Context/
        └── utils/
```

---

## ⚙️ Environment Variables

The application requires the following environment variables to be set before running. **Never commit real values to Git.**

### Backend (`ecommerce/`)

Set the following as **shell / system environment variables** before starting the app.

> ⚠️ Spring Boot does **not** automatically read `.env` files. You must export these in your terminal or set them in your IDE run configuration.

| Variable      | Description                                      |
|---------------|--------------------------------------------------|
| `JWT_SECRET`  | Secret key for signing JWTs (min 32 characters)  |
| `DB_PASSWORD` | Password for your PostgreSQL `postgres` user     |

**PowerShell (Windows — set before each session, or add to your profile):**
```powershell
$env:JWT_SECRET="your_very_long_random_secret_here_at_least_32_chars"
$env:DB_PASSWORD="your_postgres_password"
```

**Bash / macOS / Linux:**
```bash
export JWT_SECRET="your_very_long_random_secret_here_at_least_32_chars"
export DB_PASSWORD="your_postgres_password"
```

**IntelliJ IDEA:** Run → Edit Configurations → Environment variables → add `JWT_SECRET` and `DB_PASSWORD`

> **Tip:** Generate a strong JWT secret with:
> ```bash
> openssl rand -base64 48
> ```

### Frontend (`frontend/`)

Copy `frontend/.env.example` to `frontend/.env` and fill in your [Cloudinary](https://cloudinary.com/) credentials:

| Variable                       | Description                       |
|--------------------------------|-----------------------------------|
| `VITE_CLOUDINARY_CLOUD_NAME`   | Your Cloudinary cloud name        |
| `VITE_CLOUDINARY_UPLOAD_PRESET`| Your unsigned upload preset name  |

```bash
cp frontend/.env.example frontend/.env
# then edit frontend/.env with your real values
```

---

## 🚀 Getting Started

### Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+ and npm
- PostgreSQL 14+

### 1. Clone the repo

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd "Ecommerce Website"
```

### 2. Set up the database

Create the PostgreSQL database:
```sql
CREATE DATABASE ecommerce_db;
```

### 3. Configure environment variables

Set `JWT_SECRET` and `DB_PASSWORD` in your shell (see [Environment Variables](#️-environment-variables) above).

### 4. Run the backend

```powershell
cd ecommerce
./mvnw spring-boot:run
```

Backend runs on **http://localhost:8080**

### 5. Configure and run the frontend

```bash
cd frontend
cp .env.example .env
# Edit .env with your Cloudinary credentials
npm install
npm run dev
```

Frontend runs on **http://localhost:5173**

---

## 🔑 API Endpoints

| Method | Endpoint                     | Auth Required | Description           |
|--------|------------------------------|---------------|-----------------------|
| POST   | `/register`                  | ❌            | Register new user     |
| POST   | `/login`                     | ❌            | Login, returns JWT    |
| GET    | `/api/products`              | ❌            | List all products     |
| GET    | `/api/product/{id}`          | ❌            | Get product by ID     |
| GET    | `/api/products/search`       | ❌            | Search products       |
| POST   | `/api/product`               | ✅            | Add new product       |
| PUT    | `/api/product/{id}`          | ✅            | Update product        |
| DELETE | `/api/product/{id}`          | ✅            | Delete product        |

---

## 🛡️ Security Notes

- JWT tokens expire after **30 minutes**
- Passwords are hashed with **BCrypt**
- No secrets are stored in source code — all read from environment variables
- `frontend/.env` and `ecommerce/.env` are gitignored

---

## 📄 License

This project is for educational purposes.
