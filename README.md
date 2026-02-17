# 🚀 Daily Puzzle Engine

A full-stack, offline-first daily puzzle system built for retention, engagement, and scalability.

---

## 🧠 Overview

Daily Puzzle Engine is a production-ready architecture demonstrating:

- Deterministic daily puzzle generation
- Offline-first IndexedDB storage
- Background sync with backend
- Secure Prisma + PostgreSQL validation
- Streak tracking system
- GitHub-style activity heatmap
- Mobile-optimized UI
- Performance-optimized frontend

---

## 🏗 Tech Stack

### Frontend
- React (Vite)
- TailwindCSS
- IndexedDB (offline storage)
- Firebase Authentication
- Dynamic imports & lazy loading

### Backend
- Express.js
- Prisma ORM
- PostgreSQL
- Secure API validation
- Upsert-based daily scoring

---

## ✨ Features

### 🎯 Puzzle Engine
- Deterministic seed-based generation (SHA logic)
- Multiple puzzle types (Word + Number)
- Client-side validation
- Timer + scoring system
- Limited daily hints

### 🔥 Retention System
- Streak tracking
- Daily unlock system
- GitHub-style heatmap
- Locked past-day logic

### 🌐 Offline-First Architecture
- IndexedDB primary storage
- Sync flag marking system
- Background sync when internet returns
- Server validation to prevent tampering

### 🔐 Backend Security
- Reject future dates
- Reject invalid score ranges
- Reject unrealistic completion times
- Prevent duplicate daily entries (Prisma upsert)

---

## 📊 Performance

- < 100ms client-side puzzle generation
- Lazy-loaded heatmap
- Code splitting for puzzle types
- Optimized mobile Lighthouse score
- Responsive design

---

## 🧩 Architecture Design

Frontend → IndexedDB (Primary Store)  
Backend → PostgreSQL (Source of Truth)  

Sync Flow:
1. User completes puzzle
2. Stored locally
3. Sync attempted if online
4. Marked as synced
5. Background retry if offline

---

## 📁 Project Structure

# 🚀 Daily Puzzle Engine

A full-stack, offline-first daily puzzle system built for retention, engagement, and scalability.

---

## 🧠 Overview

Daily Puzzle Engine is a production-ready architecture demonstrating:

- Deterministic daily puzzle generation
- Offline-first IndexedDB storage
- Background sync with backend
- Secure Prisma + PostgreSQL validation
- Streak tracking system
- GitHub-style activity heatmap
- Mobile-optimized UI
- Performance-optimized frontend

---

## 🏗 Tech Stack

### Frontend
- React (Vite)
- TailwindCSS
- IndexedDB (offline storage)
- Firebase Authentication
- Dynamic imports & lazy loading

### Backend
- Express.js
- Prisma ORM
- PostgreSQL
- Secure API validation
- Upsert-based daily scoring

---

## ✨ Features

### 🎯 Puzzle Engine
- Deterministic seed-based generation (SHA logic)
- Multiple puzzle types (Word + Number)
- Client-side validation
- Timer + scoring system
- Limited daily hints

### 🔥 Retention System
- Streak tracking
- Daily unlock system
- GitHub-style heatmap
- Locked past-day logic

### 🌐 Offline-First Architecture
- IndexedDB primary storage
- Sync flag marking system
- Background sync when internet returns
- Server validation to prevent tampering

### 🔐 Backend Security
- Reject future dates
- Reject invalid score ranges
- Reject unrealistic completion times
- Prevent duplicate daily entries (Prisma upsert)

---

## 📊 Performance

- < 100ms client-side puzzle generation
- Lazy-loaded heatmap
- Code splitting for puzzle types
- Optimized mobile Lighthouse score
- Responsive design

---

## 🧩 Architecture Design

Frontend → IndexedDB (Primary Store)  
Backend → PostgreSQL (Source of Truth)  

Sync Flow:
1. User completes puzzle
2. Stored locally
3. Sync attempted if online
4. Marked as synced
5. Background retry if offline

---

## 📁 Project Structure

internship/
├── backend/
│ ├── prisma/
│ ├── server.js
│
├── daily-puzzle-app/
│ ├── src/
│ ├── components/
│ ├── puzzles/
│
└── README.md


---

## 🚀 Future Improvements

- Leaderboard system
- Achievement badges
- Deployment (Render + Vercel)
- Advanced analytics
- Real-time multiplayer mode

---

## 🧠 Key Learning Outcomes

- Offline-first system design
- IndexedDB architecture
- Background synchronization strategy
- Prisma & PostgreSQL integration
- Performance optimization
- Production-ready frontend patterns

---

## 👨‍💻 Author

Built as part of internship project demonstrating scalable engagement systems.
