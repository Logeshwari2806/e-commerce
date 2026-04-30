<<<<<<< HEAD
# Simple E-commerce Website

A complete, beginner-friendly yet premium e-commerce platform built with Node.js, Express, MongoDB, and Vanilla HTML/CSS/JS.

## Features
- **Frontend**: Responsive UI, Modern Design, Glassmorphism elements.
- **Backend**: RESTful API with Express.
- **Authentication**: Secure Login / Registration using JWT and Bcrypt.
- **Database**: MongoDB for Users, Products, and Orders.

## Prerequisites
- Node.js installed (v14 or higher)
- MongoDB installed locally and running (or a MongoDB URI)

## Step-by-Step Instructions

### 1. Install Dependencies
Open a terminal in the project directory (`c:\Users\ADMIN\OneDrive\Desktop\e-commerce`) and run:
```bash
npm install
```

### 2. Environment Variables
A `.env` file is already created for you with default configurations. If your MongoDB is running somewhere else, update the `MONGODB_URI` in that file.

### 3. Start the Server
Run the following command to start both the backend APIs and serve the frontend files:
```bash
node server.js
```
You should see:
```text
Server running on port 5000
MongoDB Connected: 127.0.0.1
```

### 4. Seed First Products!
By default, the database is empty. You can instantly inject sample products for testing by sending a POST request to the seed endpoint. If you have PowerShell, run:
```powershell
Invoke-RestMethod -Uri http://localhost:5000/api/products/seed -Method Post
```
*(Or simply use Postman or curl)*

### 5. Open the Website
Open your browser and navigate to:
[http://localhost:5000](http://localhost:5000)

Enjoy building and extending this project!
=======
# e-commerce
>>>>>>> 7a0353c2335ad347a5e2c4c9ded8bdd86e0fe714
