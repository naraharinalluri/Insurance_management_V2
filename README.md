# 🛡️ Insurance Management System

![Node.js](https://img.shields.io/badge/Node.js-18.x-green?logo=node.js)
![Express](https://img.shields.io/badge/Express.js-Backend-blue?logo=express)
![Angular](https://img.shields.io/badge/Angular-20-red?logo=angular)
![MongoDB](https://img.shields.io/badge/MongoDB-In--Memory-brightgreen?logo=mongodb)

A comprehensive insurance management system built with **Node.js/Express backend** and **Angular frontend**, featuring **GraphQL API**, **JWT authentication**, and **role-based access control**.

---

## 🚀 Quick Start (Local Development)

This project is configured to run with an **in-memory MongoDB server**, so you don't need to install or run MongoDB locally.

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```
- **Port:** 5001 (Modified to avoid conflicts with macOS Control Center)
- **Database:** Automatic in-memory MongoDB
- **Seeding:** Default users and policy products are automatically seeded on startup.

### 2. Frontend Setup
```bash
cd frontend
npm install --legacy-peer-deps
npm start
```
- **Port:** 4200
- **Backend API:** Configured to point to http://localhost:5001

---

## 👥 Default Credentials

The system is pre-seeded with the following accounts (Password for all: `password123`):

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `password123` |
| **Agent** | `agent@example.com` | `password123` |
| **Customer** | `customer@example.com` | `password123` |

---

## 🏗️ Architecture
- **Backend:** Node.js, Express, GraphQL (Apollo Server), Mongoose
- **Frontend:** Angular 20, TypeScript, Tailwind CSS
- **Authentication:** JWT tokens with redirection logic
- **Database:** MongoDB (In-memory for development)

---

## 📊 Features
- **User Management:** Registration & Role-based authentication (Customer, Agent, Admin).
- **Policy Management:** Browse catalog, purchase policies, and manage user portfolios.
- **Claims Processing:** Submit claims and track their status through the lifecycle.
- **Payment Management:** Track payments and history.
- **Admin Dashboard:** Full system oversight, including user and policy management.

---

## 📂 Project Structure
- `/backend`: Node.js server, GraphQL API, and database models.
- `/frontend`: Angular application with reactive components and services.
