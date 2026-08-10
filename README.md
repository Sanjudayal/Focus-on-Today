# 🎯 Focus on Today

A simple productivity and daily goal-tracking web application built with **HTML, CSS, and JavaScript**.

The application allows users to set daily goals, mark goals as completed, track their progress, and save their goals in the browser using **Local Storage**, so the data remains available even after refreshing the page.

---

## 🚀 Live Demo

🔗 https://focus-on-today-by-sanjudayal.netlify.app/

---

## 📸 Preview

![Focus on Today](images/Screenshot.png)

---

## ✨ Features

- Add and manage daily goals
- Mark goals as completed
- Visual progress bar
- Displays completed goals count
- Dynamic motivational messages based on progress
- Prevents incomplete goals from being marked as completed
- Saves goals using Local Storage
- Restores saved goals after page refresh
- Responsive and clean user interface

---

## 🛠️ Built With

- HTML5
- CSS3
- JavaScript (ES6)
- Local Storage API

---

## 📚 JavaScript Concepts Practiced

This project helped me practice several important JavaScript concepts:

- DOM Manipulation
- `querySelector()` and `querySelectorAll()`
- Event Listeners
- Arrow Functions
- `forEach()`
- `filter()`
- `every()`
- `Object.values()`
- Spread Operator (`...`)
- Template Literals
- Conditional Statements
- Objects and Arrays
- JSON Parsing and Stringifying
- Local Storage
- Dynamic CSS manipulation
- Event handling
- Form/input events

---

## 💾 Data Persistence

The application uses the browser's **Local Storage** to save the user's goals.

When a goal is added or completed, the goal data is stored in Local Storage using:

```javascript
localStorage.setItem("allGoals", JSON.stringify(allGoals));
```

When the application loads, the saved data is retrieved using:

```javascript
JSON.parse(localStorage.getItem("allGoals"));
```

This allows the goals and their completion status to remain available after refreshing the page.

---

## 📊 Progress Tracking

The application dynamically calculates the number of completed goals and updates:

- Progress bar
- Completed goals count
- Motivational message

For example:

```text
2/3 completed
```

The progress bar also changes according to the percentage of completed goals.

---

## 📂 Project Structure

```text
focus-on-today/
│
├── index.html
├── style.css
├── script.js
├── images/
│   └── screenshot.png
└── README.md
```

---

## ▶️ How to Run Locally

1. Clone the repository:

```bash
git clone https://github.com/sanjudayal/focus-on-today.git
```

2. Open the project folder.

3. Open `index.html` in your browser.

---

## 🎯 What I Learned

While building this project, I learned how to create a more interactive JavaScript application and improved my understanding of:

- DOM manipulation
- Event-driven programming
- Working with objects and arrays
- Array methods such as `filter()`, `every()`, and `forEach()`
- Local Storage
- JSON data
- Updating the UI dynamically
- Managing application state
- Creating a progress tracking system
- Handling user input and validation

---

## 🚀 Future Improvements

- Allow users to add unlimited goals
- Add the ability to edit and delete goals
- Add different goal categories
- Add daily/weekly progress history
- Add dark mode
- Add animations
- Add a reset goals option
- Improve accessibility
- Add a backend for user accounts and cloud data storage

---

## 👨‍💻 Author

**Sanju Dayal**

GitHub: https://github.com/sanjudayal

LinkedIn: https://linkedin.com/in/your-linkedin-profile
