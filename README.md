# 🏥 Hospital Employee Management System

A full-stack web application for managing hospital employees — handling records, roles, departments, and administrative workflows.

---

## 📁 Project Structure

```
Hospital_Employee_Management/
├── backend/          # Node.js / Express REST API
├── database/         # SQL schema & seed scripts
├── frontend/         # Vanilla HTML / CSS / JS UI
└── .gitignore
```

---

## 🛠️ Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | HTML5, CSS3, JavaScript     |
| Backend   | Node.js, Express.js         |
| Database  | MySQL                       |

---

## ⚙️ Setup & Installation

### Prerequisites

- Node.js ≥ 18.x
- MySQL ≥ 8.x
- npm

### 1. Clone the repository

```bash
git clone https://github.com/Probot-01/Hospital_Employee_Management.git
cd Hospital_Employee_Management
```

### 2. Set up the database

```bash
mysql -u root -p < database/schema.sql
# If seed data exists:
mysql -u root -p < database/seed.sql
```

### 3. Configure environment

Create a `.env` file inside `backend/`:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=hospital_emp_db
```

### 4. Install dependencies & run backend

```bash
cd backend
npm install
npm start
```

### 5. Open the frontend

Open `frontend/index.html` directly in a browser, or serve it with a static server:

```bash
npx serve ../frontend
```

---

## 🔑 Features

- Add, view, update, and delete employee records
- Department and role management
- Search and filter employees
- RESTful API with JSON responses

---

## 📡 API Endpoints (Backend)

| Method | Route                  | Description              |
|--------|------------------------|--------------------------|
| GET    | `/api/employees`       | Fetch all employees      |
| GET    | `/api/employees/:id`   | Fetch single employee    |
| POST   | `/api/employees`       | Add new employee         |
| PUT    | `/api/employees/:id`   | Update employee          |
| DELETE | `/api/employees/:id`   | Delete employee          |

---

## 🤝 Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m "feat: add your feature"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
