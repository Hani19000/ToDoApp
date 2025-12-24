interface Task {
    id: number
    title: string
    completed: boolean
    description?: string
}

let tasks: Task[] = []
let taskID = 0

const taskInput = document.getElementById('taskInput') as HTMLInputElement
const addTaskButton = document.getElementById('addTaskButton') as HTMLButtonElement
const taskList = document.getElementById('taskList') as HTMLUListElement

addTaskButton.addEventListener('click', () => {
    const taskDescription = taskInput.value
    if (taskDescription) {
        addTask(taskDescription)
        taskInput.value = ""
    }
})

function addTask(description: string): void {
    const newTask: Task = {
        id: taskID++,
        title: description,
        completed: false
    }
    tasks.push(newTask)
    renderTasks()
}


function markAsdeleted(taskId: number): void {
    tasks = tasks.filter((t) => t.id !== taskId)
    renderTasks()
}


function markAsCompleted(taskId: number): void {
    const task = tasks.find((t) => t.id === taskId)
    if (task) {
        task.completed = !task.completed
    }
    renderTasks()
}


function createButton(text: string, className: string, onClick: () => void): HTMLButtonElement {
    const button = document.createElement('button')
    button.textContent = text
    button.className = className
    button.addEventListener('click', onClick)
    return button
}


function renderTasks(): void {
    taskList.innerHTML = ''
    tasks.forEach(task => {
        const li = document.createElement('li')

        const togglebutton = createButton(task.completed ? 'to do' : 'done', `task-button ${task.completed ? 'completed' : 'undo'}`, () => {markAsCompleted(task.id)})


        const deleteButton = createButton('Delete', 'task-button delete', () => {markAsdeleted(task.id)})


        const span = document.createElement('span')
        span.textContent = task.title


        li.appendChild(span)
        li.appendChild(deleteButton)
        li.appendChild(togglebutton)
        taskList.appendChild(li)
    })
}