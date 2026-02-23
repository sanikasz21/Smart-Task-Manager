let tasks = []; 

const inputField = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');
const messageDisplay = document.getElementById('message');

addBtn.addEventListener('click', addTask);


inputField.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskText = inputField.value.trim();
    if (taskText === "") {
        messageDisplay.textContent = "Please enter a task!";
        return; // Stop execution
    } else {
        messageDisplay.textContent = ""; // Clear error message
    }

    const newTask = {
        id: Date.now(), // Unique ID based on timestamp
        text: taskText,
        completed: false
    };

    tasks.push(newTask); // Add to array

    inputField.value = "";

    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];

        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = task.text;
        
        if (task.completed) {
            span.classList.add('completed');
        }

        span.addEventListener('click', () => toggleComplete(task.id));

        const buttonDiv = document.createElement('div');
        buttonDiv.classList.add('action-buttons');

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add('btn-delete');
        
        deleteBtn.addEventListener('click', () => deleteTask(task.id));

        buttonDiv.appendChild(deleteBtn);
        li.appendChild(span);
        li.appendChild(buttonDiv);
        taskList.appendChild(li);
    }

    updateCount();
}

function toggleComplete(id) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === id) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

function updateCount() {
    taskCount.textContent = tasks.length;
    
    if (tasks.length === 0) {
        taskList.innerHTML = "<p style='text-align:center; color:#888;'>No tasks added yet.</p>";
    }
}

renderTasks();