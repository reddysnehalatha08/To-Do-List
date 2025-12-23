

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function render() {
    const ul = document.getElementById("taskList");
    ul.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

      
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.addEventListener("change", () => toggleDone(index));

  
        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = task.done ? "done" : "";
        span.addEventListener("click", () => toggleDone(index));

      
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "❌";
        removeBtn.addEventListener("click", () => removeTask(index));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(removeBtn);
        ul.appendChild(li);
    });
}


function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();
    if (!text) return;

    tasks.push({ text, done: false }); 
    input.value = "";
    save();
    render();
}


function toggleDone(index) {
    tasks[index].done = !tasks[index].done;
    save();
    render();
}


function removeTask(index) {
    tasks.splice(index, 1);
    save();
    render();
}


function clearCompleted() {
    tasks = tasks.filter(t => !t.done); 
    save();
    render();
}


function clearAll() {
    if (confirm("Delete all tasks?")) {
        tasks = [];
        save();
        render();
    }
}


document.getElementById("taskInput").addEventListener("keydown", function(e) {
    if (e.key === "Enter") addTask();
});

render();
