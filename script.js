// ===============================
// DOM ELEMENTS
// ===============================

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const priority = document.getElementById("priority");

const addTaskBtn = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

const searchTask = document.getElementById("searchTask");

const filters = document.querySelectorAll(".filter");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const emptyMessage = document.getElementById("emptyMessage");

// ===============================
// GLOBAL VARIABLES
// ===============================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// ===============================
// SAVE
// ===============================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===============================
// UPDATE STATS
// ===============================

function updateStats() {

    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;

}

// ===============================
// FORMAT DATE
// ===============================

function formatDate(date) {

    if (!date) return "No Date";

    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}

// ===============================
// CREATE UNIQUE ID
// ===============================

function generateID() {

    return Date.now().toString() +
        Math.random().toString(16).slice(2);

}

// ===============================
// FIND TASK
// ===============================

function findTask(id) {

    return tasks.find(task => task.id === id);

}

// ===============================
// RENDER
// ===============================

function renderTasks() {

    taskList.innerHTML = "";

    let filtered = [...tasks];

    // Filter

    if (currentFilter === "pending") {

        filtered = filtered.filter(task => !task.completed);

    }

    if (currentFilter === "completed") {

        filtered = filtered.filter(task => task.completed);

    }

    // Search

    const keyword = searchTask.value.toLowerCase();

    filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(keyword)
    );

    emptyMessage.classList.toggle(
        "hidden",
        filtered.length !== 0
    );

    filtered.forEach(task => {

        const li = document.createElement("li");

        li.className = `task ${
            task.completed ? "completed" : ""
        }`;

        li.innerHTML = `

<div class="task-left">

<input
type="checkbox"
${task.completed ? "checked" : ""}
onclick="toggleTask('${task.id}')">

<div class="task-content">

<div class="task-title">
${task.title}
</div>

<div class="task-info">

<span>

<i class="fa-solid fa-calendar-days"></i>

${formatDate(task.date)}

</span>

<span>

<i class="fa-regular fa-clock"></i>

${task.time || "No Time"}

</span>

</div>

<span class="priority ${task.priority.toLowerCase()}">

${task.priority}

</span>

</div>

</div>

<div class="actions">

<button
class="edit-btn"
onclick="editTask('${task.id}')">

<i class="fa-solid fa-pen"></i>

</button>

<button
class="delete-btn"
onclick="deleteTask('${task.id}')">

<i class="fa-solid fa-trash"></i>

</button>

</div>

`;

        taskList.appendChild(li);

    });

    updateStats();

    saveTasks();

}

// ===============================
// ADD TASK
// ===============================

function addTask() {

    const title = taskInput.value.trim();

    if (!title) {

        alert("Please enter a task.");

        taskInput.focus();

        return;

    }

    tasks.unshift({

        id: generateID(),

        title,

        date: taskDate.value,

        time: taskTime.value,

        priority: priority.value,

        completed: false,

        createdAt: new Date().toISOString()

    });

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
    priority.value = "High";

    renderTasks();

}

// ===============================
// COMPLETE
// ===============================

function toggleTask(id) {

    const task = findTask(id);

    if (!task) return;

    task.completed = !task.completed;

    renderTasks();

}

// ===============================
// DELETE
// ===============================

function deleteTask(id) {

    if (!confirm("Delete this task?"))
        return;

    tasks = tasks.filter(task => task.id !== id);

    renderTasks();

}

// ===============================
// EDIT
// ===============================

function editTask(id) {

    const task = findTask(id);

    if (!task) return;

    const title = prompt(
        "Edit Task",
        task.title
    );

    if (title === null)
        return;

    if (!title.trim()) {

        alert("Task cannot be empty.");

        return;

    }

    task.title = title.trim();

    renderTasks();

}

// ===============================
// SEARCH
// ===============================

searchTask.addEventListener(
    "input",
    renderTasks
);

// ===============================
// FILTER
// ===============================

filters.forEach(button => {

    button.addEventListener("click", () => {

        filters.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderTasks();

    });

});

// ===============================
// BUTTON
// ===============================

addTaskBtn.addEventListener(
    "click",
    addTask
);

// ===============================
// ENTER KEY
// ===============================

taskInput.addEventListener(
    "keydown",
    e => {

        if (e.key === "Enter") {

            addTask();

        }

    }
);

// ===============================
// LOAD
// ===============================

renderTasks();