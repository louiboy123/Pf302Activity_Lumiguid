const form = document.getElementById('todo-form');
const taskInput = document.getElementById("task-input");
const todolist = document.getElementById("todo-list");

form.addEventListener("submit",function(event) {
    event.preventDefault();
    const tasktext = taskInput.ariaValueMax.trim();

    if (tasktext === "") {
        return


    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = tasktext;

    const deletebutton = document.createElement("button");


 }