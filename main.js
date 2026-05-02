let todos = [];
let currentFilter = 'all';


const input = document.getElementById("input");
const priority = document.getElementById("priority");
const dateInput = document.getElementById("due-date");
const addbutton = document.getElementById("add-btn");
const todoList = document.getElementById("todolist");
const deleteAllBtn = document.getElementById("delete-all-btn");

deleteAllBtn.addEventListener("click", function() {
    if (confirm("Yakin ingin menghapus semua tugas?")) {
        todos = []; 
        renderTodos(); 
    }
});

document.querySelectorAll('.filter').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelector('.filter.active').classList.remove('active');
        e.target.classList.add('active');
        currentFilter = e.target.getAttribute('data-filter');
        renderTodos();
    });
});

addbutton.addEventListener("click", addToList);


function addToList() {
    const taskText = input.value;
    const deadlineValue = dateInput.value;
    const taskPriority = priority.value;

    if (taskText.trim() === "" || deadlineValue === ""){
        alert("Silahkan lengkapi semuanya") 
        return
    };

    const now = new Date();
    const createdDate = now.toLocaleDateString('id-ID', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });

    const newTodo = {
        id: Date.now(),
        text: taskText,
        date: deadlineValue,
        createdAt: createdDate,
        priority: taskPriority,
        priority: taskPriority,
        done: false
    };

    todos.push(newTodo);
    renderTodos();
    input.value = "";
    dateInput.value = "";
}


function renderTodos() {
    const today = new Date();
    today.setHours(0,0,0,0);

    const filteredTodos = todos.filter(t => {
        const deadline = new Date(t.date);
        deadline.setHours(0,0,0,0);
        const isOverdue = deadline < today && !t.done;

        if (currentFilter === 'all') return true;
        if (currentFilter === 'done') return t.done;
        if (currentFilter === 'active') return !t.done;
        if (currentFilter === 'overdue') return isOverdue;
        return true;
    });

    todoList.innerHTML = ''; 

    filteredTodos.forEach((todo) => {
        const deadline = new Date(todo.date);
        deadline.setHours(0,0,0,0);
        const isOverdue = deadline < today && !todo.done;

        const li = document.createElement("li");
        li.className = `todo-item ${todo.done ? 'done-item' : ''} ${isOverdue ? 'overdue' : ''}`;

        li.innerHTML = `
            <input type="checkbox" ${todo.done ? 'checked' : ''} onclick="toggleDone(${todo.id})">
            <div class="task-info">
                <span class="task-text">${todo.text}</span>
                <div class="meta-data">
                    <small class="created-at">Dibuat: ${todo.createdAt}</small>
                    <small class="task-date">Deadline: ${todo.date} ${isOverdue ? '<strong>(LATE)</strong>' : ''}</small>
                </div>
                <span class="badge ${todo.priority}">${todo.priority.toUpperCase()}</span>
            </div>
            <span class="delete-btn" onclick="deleteTodo(${todo.id})">x</span>
        `;
        todoList.appendChild(li);
    });
}

function toggleDone(id) {
    todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t);
    renderTodos();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}