# 🍳 Kitchen Notes

A modern recipe discovery application built with **React**, **Redux Toolkit**, **React Router**, and **Tailwind CSS**. Kitchen Notes provides an organized interface for browsing recipes, viewing detailed recipe information and saving recipes for later.

## ✨ Features

* 🍽️ **Dynamic Recipes** — Fetches recipe data from TheMealDB API
* 🔀 **Random Recipes** — Retrieves random meals using the API
* 📖 **Recipe Details** — Displays ingredients, measurements, instructions, category, and cuisine
* ❤️ **Saved Recipes** — Save recipes for later access
* 🧭 **Client-Side Routing** — Navigate between different application views
* 🗃️ **Redux State Management** — Manage recipe and saved-recipe state centrally
* 🧩 **Reusable Components** — Modular recipe cards, navigation, carousel, and detail components
* 📱 **Responsive UI** — Designed for different screen sizes

## 🛠️ Tech Stack

* **React** — UI development
* **JavaScript** — Application logic
* **Redux Toolkit** — State management
* **React Redux** — Connecting Redux with React
* **React Router** — Client-side routing
* **Tailwind CSS** — Styling and responsive layouts
* **DaisyUI** — UI components
* **Vite** — Development and build tooling

## 🌐 API Integration

This project uses **TheMealDB API** to retrieve recipe data dynamically.

### Endpoint

```text
https://www.themealdb.com/api/json/v1/1/random.php
```

The API returns the recipe data as JSON, which is then consumed by the React application and displayed through reusable components.

### Request Flow

```text
 TheMealDB API
      ↓
   Fetch data
      ↓
   React App
      ↓
 Redux Toolkit
      ↓
Reusable Components
      ↓
 Recipe UI
```

## 🧠 Application Structure

```text
src/
├── app/
├── components/
├── features/
│   └── recipe/
│       └── recipeSlice.js
├── Browse.jsx
├── Home.jsx
├── Saved.jsx
├── View.jsx
├── index.css
└── main.jsx
```

## 🔄 State Management

Redux Toolkit is used to manage recipe-related application state.

The recipe feature contains a dedicated Redux slice, allowing recipe data and saved recipes to be managed centrally across different parts of the application.

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/SanchitaGupta7/Recipe-App-2.0.git
cd Recipe-App-2.0
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 📸 Preview

<img width="959" height="495" alt="image" src="https://github.com/user-attachments/assets/62231275-3788-4844-9782-e42f570b3bc2" />

<img width="959" height="495" alt="image" src="https://github.com/user-attachments/assets/a4ca7fc0-3e0a-433f-89f5-f3626eec88c1" />

## 📚 What I Learned

This project helped me practice:

* Building a multi-page React application
* Managing shared state with Redux Toolkit
* Structuring a React project using feature-based organization
* Implementing client-side routing
* Creating reusable React components
* Building responsive interfaces with Tailwind CSS
* Designing a consistent UI system with DaisyUI
* Managing navigation between different application views

## 👩‍💻 Author

**Sanchita Gupta**

---
