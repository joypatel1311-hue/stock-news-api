# 📈 Stock Portfolio & News REST API

A RESTful API that allows users to manage stock investments and retrieve relevant daily news for the stocks they own.

This project is designed as a **learning-focused, real-world backend application**, demonstrating clean REST API design, authentication, database modeling, and external API integration.

---

## 🚀 Features

* User registration & login (JWT authentication)
* Manage stock investments (CRUD)
* Portfolio overview endpoint
* Stock-related news aggregation
* Clean RESTful URL design
* SQLite database (easy local setup)
* Ready to extend with live stock prices

---

## 🛠 Tech Stack

* **Node.js**
* **Express**
* **Sequelize ORM**
* **SQLite**
* **JWT Authentication**
* **Axios (external APIs)**
* **dotenv**

---

## 📁 Project Structure

```
src/
├── app.js
├── config/
│   └── db.js
├── models/
│   ├── index.js
│   ├── user.model.js
│   └── investment.model.js
├── controllers/
├── routes/
├── middleware/
├── services/
└── seed.js
```

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the repository

```bash
git clone <your-repo-url>
cd stock-portfolio-api
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create `.env`

Create a `.env` file in the project root:

```
JWT_SECRET=your_generated_secret
PORT=4000
NEWS_API_KEY=your_news_api_key
```

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

---

### 4️⃣ Seed the database (optional)

Creates a test user:

```bash
node src/seed.js
```

Test user:

```
email: test@example.com
password: password123
```

---

### 5️⃣ Start the server

```bash
npm run dev
```

Health check:

```
GET http://localhost:4000/
```

---

## 🔐 Authentication

This API uses **JWT Bearer tokens**.

Example header:

```
Authorization: Bearer <your_token>
```

---

## 📚 API Endpoints

### Auth

| Method | Endpoint              | Description       |
| ------ | --------------------- | ----------------- |
| POST   | /api/v1/auth/register | Register new user |
| POST   | /api/v1/auth/login    | Login             |

---

### Investments

| Method | Endpoint                | Description       |
| ------ | ----------------------- | ----------------- |
| POST   | /api/v1/investments     | Add investment    |
| GET    | /api/v1/investments     | List investments  |
| DELETE | /api/v1/investments/:id | Delete investment |

---

### Portfolio

| Method | Endpoint                   | Description                    |
| ------ | -------------------------- | ------------------------------ |
| GET    | /api/v1/portfolio/overview | Portfolio summary + stock news |

---

## 📊 Example Portfolio Response

```json
{
  "portfolioValue": 1500,
  "holdings": [
    {
      "symbol": "AAPL",
      "shares": 10,
      "avgPrice": 150,
      "news": [
        {
          "title": "Apple announces new product",
          "source": "ExampleNews"
        }
      ]
    }
  ]
}
```

---

## 🧠 Learning Goals

This project focuses on:

* REST API best practices
* Resource-oriented design
* Authentication & authorization
* Database relationships
* External API integration
* Clean backend architecture

---

## 🛣 Roadmap

* [ ] Live stock pricing
* [ ] Pagination & filtering
* [ ] Input validation
* [ ] API rate limiting
* [ ] Swagger / OpenAPI docs
* [ ] Docker support

---

## 📄 License

MIT
