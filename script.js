const addTaskBtn = document.getElementById('addTaskBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const loadTasksBtn = document.getElementById('loadTasksBtn');

// Add new task
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Please enter a task.');
    return;
  }

  addTaskToDOM(taskText);
  taskInput.value = ''; // clear input
});

// Function to add task to DOM
function addTaskToDOM(taskText) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = taskText;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.classList.add('delete-btn');

  deleteBtn.addEventListener('click', () => li.remove());

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// Fetch example tasks using Fetch API
loadTasksBtn.addEventListener('click', () => {
  fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')
    .then(response => response.json())
    .then(data => {
      data.forEach(task => {
        addTaskToDOM(task.title);
      });
    })
    .catch(error => {
      console.error('Error fetching tasks:', error);
      alert('Failed to load example tasks.');
    });
});