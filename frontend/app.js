const API_URL = "http://localhost:5000/tasks";

const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");
const searchBox = document.getElementById("searchBox");
const taskCount = document.getElementById("taskCount");

let allTasks = [];
let currentFilter = "all";

// ✅ ADD TASK
addTaskBtn.onclick = async function () {
    const name = document.getElementById("taskName").value.trim();
    const description = document.getElementById("taskDesc").value.trim();

    if (!name) {
        alert("Enter task name");
        return;
    }

    try {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name,
                description,
                status: "Pending"
            })
        });

        const data = await res.json();
        console.log("Added:", data);

        document.getElementById("taskName").value = "";
        document.getElementById("taskDesc").value = "";

        loadTasks();

    } catch (err) {
        console.error(err);
        alert("❌ Backend not connected");
    }
};

// ✅ LOAD TASKS
async function loadTasks() {
    try {
        const res = await fetch(API_URL);
        allTasks = await res.json();
        displayTasks();
    } catch (err) {
        console.error(err);
    }
}

// ✅ DISPLAY TASKS
function displayTasks() {
    taskList.innerHTML = "";

    let filtered = [...allTasks];

    if (currentFilter !== "all") {
        filtered = filtered.filter(t => t.status === currentFilter);
    }

    const search = searchBox.value.toLowerCase();
    filtered = filtered.filter(t => t.name.toLowerCase().includes(search));

    taskCount.innerText = "Total Tasks: " + filtered.length;

    filtered.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            <b>${task.name}</b>
            <p>${task.description}</p>
            <small>${task.status}</small><br>

            <button onclick="toggleStatus('${task._id}', '${task.status}')">Toggle</button>
            <button onclick="deleteTask('${task._id}')">Delete</button>
        `;

        taskList.appendChild(li);
    });
}

// ✅ DELETE
async function deleteTask(id) {
    await fetch(API_URL + "/" + id, { method: "DELETE" });
    loadTasks();
}

// ✅ TOGGLE
async function toggleStatus(id, status) {
    const newStatus = status === "Pending" ? "Completed" : "Pending";

    await fetch(API_URL + "/" + id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
    });

    loadTasks();
}

// ✅ FILTER
function filterTasks(filter) {
    currentFilter = filter;
    displayTasks();
}

// ✅ SEARCH
searchBox.oninput = displayTasks;

// INIT
loadTasks();