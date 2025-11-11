# 🌟 React Sign-Up Form — Day 5 Project

![React](https://img.shields.io/badge/React-18.0-blue?logo=react)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.0-38BDF8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Progress-Day_5_Success-blueviolet)

---



## 👩‍💻 Author
**Hodan**

---

## 🧠 What I Learned Today

Day 5 focused on building an interactive **Sign-Up Form using React, Vite, and Tailwind CSS**.  
I learned how to manage form state with `useState`, handle input events, validate user data, and debug JSX structure errors.

This project strengthened my understanding of:
- ✅ React state management (`useState`)
- ✅ Controlled input fields
- ✅ Form submission handling
- ✅ Tailwind CSS layout styling
- ✅ Common React syntax errors and scope debugging

---

## ⚛️ Key Concepts Covered

### 1️⃣ `useState` Hook – Managing Component State
Stores and updates input values dynamically.

```jsx
const [formData, setFormData] = useState({
  name: "",
  email: "",
  password: "",
});
