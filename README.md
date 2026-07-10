# 🚀 ForgeAPI

ForgeAPI is a modern full-stack API hub that helps developers discover, explore, and integrate public APIs with ease. It provides categorized APIs, authentication, API details, search functionality, and a clean developer-friendly interface.

---

## 🌟 Features

- 🔍 Search APIs by name
- 📂 Browse APIs by category
- 📄 Detailed API documentation page
- 🔐 User Authentication (Login/Signup)
- ❤️ Save favorite APIs (optional)
- 📱 Fully Responsive UI
- ⚡ Fast API loading
- 🎨 Modern UI built with React & Tailwind CSS

---

## 🛠 Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport Authentication
- bcrypt.js
- Cookie Parser

### Tools
- Git
- GitHub
- Postman
- VS Code

---

## 📁 Project Structure

```text
ForgeAPI/
│
├── Backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── app.js
│   └── package.json
│
├── Frontend/
│   └── ForgeAPI/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/ForgeAPI.git
```

```bash
cd ForgeAPI
```

---

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Run backend

```bash
npm start
```

or

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd Frontend/ForgeAPI
npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000
```

Run frontend

```bash
npm run dev
```

---

## 📷 Screenshots

### Home Page

(Add Screenshot)

### API Details

(Add Screenshot)

### Login Page

(Add Screenshot)

---

## 🔐 Authentication

- User Signup
- User Login
- JWT Authentication
- Protected Routes
- Logout

---

## Future Improvements

- API Rating System
- API Reviews
- API Collections
- Dark Mode
- API Testing Console
- OAuth Login
- Admin Dashboard


## 👨‍💻 Author

**Shahzeb Ahmad**

## ⭐ Show Your Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
