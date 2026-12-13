# 🛒 Full-Stack E-Commerce Web Application

A full-stack e-commerce platform built with a **React + Vite** frontend and a **Node.js / Express** MVC backend, deployed on Vercel.

⚙️ **Live Backend API:** [e-commerce-8piy.vercel.app](https://vercel.app)
🌐 **Live Storefront (Frontend):**  https://e-commerce-aadijvd-3461.vercel.app/
---

## ✨ Key Features

* **User Authentication & Authorization:** Secure user registration, login, and protected routes via custom middleware.
* **Product Catalog:** Browse, search, and filter products dynamically.
* **Shopping Cart & Checkout:** Add items, manage quantities, and process orders seamlessly.
* **Database Seeding:** Includes a built-in `seed.js` script to populate initial product/category data quickly.
* **Modular Backend Architecture:** Organized into `config`, `controllers`, `models`, `routes`, `services`, `middleware`, and `utils`.
* **SPA Routing Support:** Configured with `vercel.json` for smooth client-side routing in production.

---

## 🛠️ Tech Stack

* **Frontend:** React, Vite, JavaScript (ES6+), CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB / Mongoose *(update if using SQL)*
* **Deployment:** Vercel

---

## 📂 Project Structure

```text
E-Commerce/
├── backend/                 # Express REST API & database logic
│   ├── config/              # Database & environment configurations
│   ├── controllers/         # Route request handlers
│   ├── data/                # Static/sample data for seeding
│   ├── middleware/          # Auth & error-handling middleware
│   ├── models/              # Database schemas/models
│   ├── routes/              # API endpoints
│   ├── services/            # Business logic layer
│   ├── utils/               # Helper functions
│   ├── seed.js              # Database seeder script
│   ├── server.js            # Application entry point
│   └── package.json
├── frontend/                # React + Vite client application
│   ├── public/              # Static assets
│   ├── src/                 # React components, pages, hooks, and API calls
│   ├── index.html
│   ├── vite.config.js
│   ├── vercel.json          # Vercel deployment & rewrite rules
│   └── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **npm**
* **MongoDB** (local instance or MongoDB Atlas URI)

### 1. Clone the Repository
```bash
git clone https://github.com
cd E-Commerce
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` directory and add your environment variables:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

*(Optional)* Seed the database with initial sample data:
```bash
node seed.js
```

Start the backend server:
```bash
node server.js
# Or if you have nodemon/dev script configured:
# npm run dev
```

### 3. Frontend Setup
Open a new terminal window, navigate to the `frontend/` directory, and install dependencies:
```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend/` directory and point it to your local backend API:
```env
VITE_API_URL=http://localhost:5000
```

Start the Vite development server:
```bash
npm run dev
```
Your frontend will be running at `http://localhost:5173`.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
1. Fork the project
2. Create your feature branch (`git checkout -b feature/NewFeature`)
3. Commit your changes (`git commit -m 'Add NewFeature'`)
4. Push to the branch (`git push origin feature/NewFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
