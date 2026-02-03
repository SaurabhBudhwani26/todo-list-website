document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');

    // Load tasks from local storage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    const saveTasks = () => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    const renderTasks = () => {
        taskList.innerHTML = '';
        tasks.forEach((task, index) => {
            const listItem = document.createElement('li');
            if (task.completed) {
                listItem.classList.add('completed');
            }
            listItem.innerHTML = `
                <span class="task-text">${task.text}</span>
                <div class="task-actions">
                    <button data-index="${index}">Delete</button>
                </div>
            `;
            taskList.appendChild(listItem);
        });
    };

    const addTask = () => {
        const taskText = taskInput.value.trim();
        if (taskText !== '') {
            tasks.push({ text: taskText, completed: false });
            taskInput.value = '';
            saveTasks();
            renderTasks();
        }
    };

    const toggleTaskComplete = (e) => {
        if (e.target.classList.contains('task-text')) {
            const listItem = e.target.closest('li');
            const index = Array.from(taskList.children).indexOf(listItem);
            if (index > -1) {
                tasks[index].completed = !tasks[index].completed;
                saveTasks();
                renderTasks();
            }
        }
    };

    const deleteTask = (e) => {
        if (e.target.tagName === 'BUTTON') {
            const index = e.target.dataset.index;
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        }
    };

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });
    taskList.addEventListener('click', toggleTaskComplete);
    taskList.addEventListener('click', deleteTask);

    renderTasks();
});
