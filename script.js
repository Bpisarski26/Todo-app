const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', () => {
const task = taskInput.value.trim(); 
if (task) {
    const li = document.createElement('li');
    li.textContent = task;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete'; deleteBtn.addEventListener('click', () => {
        li.remove();
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = '';
}
});

taskInput.addEventListener('keypress', (e) => {
if (e.key === 'Enter') {
    addTaskBtn.click();
}
});