# 🚀 IdeaVault – Startup Idea Sharing Platform

<p align="center">
  <img src="./screenshots/banner.png" alt="IdeaVault Banner" width="100%">
</p>

<p align="center">
A modern platform where innovators can share startup ideas, discover inspiring projects, and collaborate with the community.
</p>

---

## 🌐 Live Demo

🔗 **Live Website:** https://your-live-site.vercel.app

💻 **Client Repository:** https://github.com/mstjulie/idea-vault-client

🖥️ **Server Repository:** https://github.com/mstjulie/idea-vault-server

---

# 📖 Project Overview

IdeaVault is a full-stack MERN application that allows users to share innovative startup ideas, explore ideas from others, and interact through comments. It provides a clean, responsive interface and secure authentication to create a collaborative platform for entrepreneurs and developers.

---

# ✨ Features

- 🔐 Secure User Authentication
- 📝 Add, Update & Delete Startup Ideas
- ❤️ View and Explore Trending Ideas
- 💬 Comment on Ideas
- 🔍 Search & Filter Ideas by Category
- 📱 Fully Responsive Design
- 🚀 Fast Performance with Next.js
- 🎨 Modern UI with Tailwind CSS & DaisyUI
- 🌙 Beautiful User Experience

---

# 🛠️ Tech Stack

### Frontend

- Next.js
- React
- Tailwind CSS
- DaisyUI
- React Hook Form
- SweetAlert2

### Backend

- Node.js
- Express.js
- MongoDB
- Better Auth / Firebase Authentication (use the one you're actually using)

### Deployment

- Vercel
- MongoDB Atlas

---

# 📸 Screenshots

## 🏠 Home Page

<p align="center">
<img src="./screenshots/home.png" width="100%">
</p>

---

## 💡 Add Idea Page

<p align="center">
<img src="Screenshot 2026-07-30 155021.png" width="100%">
</p>

---

## 📋 Idea Details

<p align="center">
<img src="./screenshots/details.png" width="100%">
</p>

---

# 📦 Dependencies

### Client

```bash
next
react
tailwindcss
daisyui
react-hook-form
sweetalert2
axios
lucide-react
```

### Server

```bash
express
mongodb
cors
dotenv
better-auth
```

---

# ⚙️ Installation Guide

## Clone the repositories

```bash
git clone https://github.com/mstjulie/idea-vault-client.git

git clone https://github.com/mstjulie/idea-vault-server.git
```

---

## Install Dependencies

### Client

```bash
cd idea-vault-client

npm install
```

### Server

```bash
cd idea-vault-server

npm install
```

---

# 🔑 Environment Variables

### Client (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000

NEXT_PUBLIC_AUTH_URL=http://localhost:3000
```

---

### Server (.env)

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

BETTER_AUTH_SECRET=your_secret_key

BETTER_AUTH_URL=http://localhost:3000
```

---

# ▶️ Run Locally

### Start Server

```bash
npm run dev
```

### Start Client

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

# 📂 Project Structure

```
IdeaVault

├── client
│   ├── app
│   ├── components
│   ├── hooks
│   ├── public
│   └── lib
│
├── server
│   ├── routes
│   ├── models
│   ├── middleware
│   └── index.js
```

---

# 🎯 Future Improvements

- 🔔 Real-time Notifications
- ❤️ Like & Bookmark Ideas
- 📈 Trending Algorithm
- 🤝 Team Collaboration
- 🌍 Multi-language Support
- 📊 Dashboard Analytics

---

# 👩‍💻 Author

## Karima Yeasmin

**MERN Stack Developer**

- 🌐 Portfolio: https://portfolio-liart-three-21.vercel.app/
- 💼 LinkedIn: https://linkedin.com/in/mst-karima-yeasmin-25804a3b4
- 📧 Email: mstjulie610@gmail.com

---

## ⭐ Support

If you like this project, don't forget to ⭐ the repository.

It really motivates me to build more awesome projects.
## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
