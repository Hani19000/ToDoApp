"use strict";
let tasks = [];
let taskID = 0;
const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');
addTaskButton.addEventListener('click', () => {
    const taskDescription = taskInput.value;
    if (taskDescription) {
        addTask(taskDescription);
        taskInput.value = "";
    }
});
function addTask(description) {
    const newTask = {
        id: taskID++,
        title: description,
        completed: false
    };
    tasks.push(newTask);
    renderTasks();
}
function markAsdeleted(taskId) {
    tasks = tasks.filter((t) => t.id !== taskId);
    renderTasks();
}
function markAsCompleted(taskId) {
    const task = tasks.find((t) => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
    }
    renderTasks();
}
function createButton(text, className, onClick) {
    const button = document.createElement('button');
    button.textContent = text;
    button.className = className;
    button.addEventListener('click', onClick);
    return button;
}
function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        const togglebutton = createButton(task.completed ? 'to do' : 'done', `task-button ${task.completed ? 'completed' : 'undo'}`, () => { markAsCompleted(task.id); });
        const deleteButton = createButton('Delete', 'task-button delete', () => { markAsdeleted(task.id); });
        const span = document.createElement('span');
        span.textContent = task.title;
        li.appendChild(span);
        li.appendChild(deleteButton);
        li.appendChild(togglebutton);
        taskList.appendChild(li);
    });
}
