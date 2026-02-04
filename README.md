# WhatsApp Chat CRUD App (Node.js + MongoDB)

This is a simple backend-focused CRUD application built using **Node.js, Express, MongoDB, and EJS**.  
The project simulates a basic WhatsApp-like chat system where users can create, read, update, and delete chat messages.

This project was created to practice **MongoDB CRUD operations** and **RESTful routing** in Express.

---

## 🚀 Features

- Create a new chat message
- View all chats
- Edit an existing message
- Delete a chat message
- Server-side rendering using EJS
- Clean and simple UI with CSS
- RESTful routes with method-override

---

## 🛠 Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB**
- **Mongoose**
- **EJS (Embedded JavaScript Templates)**
- **CSS**
- **Method-Override**

---

## 📂 Project Structure

.
├── models
│ └── chat.js
├── public
│ └── style.css
├── views
│ ├── index.ejs
│ ├── new.ejs
│ └── edit.ejs
├── index.js
├── package.json
└── README.md


---

## 🔁 CRUD Routes Overview

| Operation | Method | Route              | Description              |
|----------|--------|--------------------|--------------------------|
| Read     | GET    | /chats             | Show all chats           |
| Create   | GET    | /chats/new         | Form to create chat      |
| Create   | POST   | /chats             | Save new chat            |
| Update   | GET    | /chats/:id/edit    | Edit chat form           |
| Update   | PUT    | /chats/:id         | Update chat message      |
| Delete   | DELETE | /chats/:id         | Delete a chat            |

---

## ⚙️ How to Run This Project Locally

### 1️⃣ Clone the repository
```bash
git clone <your-repo-url>
cd <repo-folder>
2️⃣ Install dependencies
npm install
3️⃣ Start MongoDB
Make sure MongoDB is running locally on:

mongodb://127.0.0.1:27017/whatsapp
4️⃣ Start the server
node index.js
5️⃣ Open in browser
http://localhost:8080/chats
📚 What I Learned From This Project
How CRUD operations work in MongoDB

How to use Mongoose models and schemas

RESTful routing in Express

Using method-override for PUT and DELETE requests

Server-side rendering using EJS

Structuring a basic backend project

📌 Future Improvements
User authentication

Chat timestamps formatting

Confirmation popup before delete

Responsive UI improvements

Deploying the app online

👨‍💻 Author
Lalu Sahani
Backend Developer (Learning Phase)

⭐ Note
This project is built for learning purposes and practice.
Feedback and suggestions are always welcome!