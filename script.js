// =========================
// DATE & TIME
// =========================

const clock = document.getElementById('clock');
const date = document.getElementById('date');
const greeting = document.getElementById('greeting');

function updateDateTime() {
  const now = new Date();clock.textContent = now.toLocaleTimeString();

  date.textContent = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const hour = now.getHours();

  let greet = 'Good Evening';

  if (hour < 12) {
    greet = 'Good Morning';
  } else if (hour < 18) {
    greet = 'Good Afternoon';
  }

  const savedName = localStorage.getItem('username');

  greeting.textContent = savedName
    ? `${greet}, ${savedName}`
    : greet;
}

setInterval(updateDateTime, 1000);
updateDateTime();
// =========================
// SAVE NAME
// =========================

const nameInput = document.getElementById('nameInput');
const saveNameBtn = document.getElementById('saveNameBtn');

saveNameBtn.addEventListener('click', () => {
  const name = nameInput.value.trim();

  if (name) {
    localStorage.setItem('username', name);
    updateDateTime();
    nameInput.value = '';
  }
});
// =========================
// DARK MODE
// =========================

const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');

  if (document.body.classList.contains('dark')) {
    localStorage.setItem('theme', 'dark');
  } else {
    localStorage.setItem('theme', 'light');
  }
});

// =========================
// TIMER
// =========================
const timerDisplay = document.getElementById('timerDisplay');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const setTimeBtn = document.getElementById('setTimeBtn');
const customMinutes = document.getElementById('customMinutes');

let defaultTime = 25 * 60;
let time = defaultTime;
let timer;

function updateTimerDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

startBtn.addEventListener('click', () => {
  clearInterval(timer);

  timer = setInterval(() => {
    if (time > 0) {
      time--;
      updateTimerDisplay();
    } else {
      clearInterval(timer);
      alert('Time is up!');
    }
  }, 1000);
});

stopBtn.addEventListener('click', () => {
  clearInterval(timer);
});

resetBtn.addEventListener('click', () => {
  clearInterval(timer);
  time = defaultTime;
  updateTimerDisplay();
});

setTimeBtn.addEventListener('click', () => {
  const minutes = parseInt(customMinutes.value);

  if (minutes > 0) {
    defaultTime = minutes * 60;
    time = defaultTime;
    updateTimerDisplay();
  }
});

updateTimerDisplay();
// =========================
// TODO LIST
// =========================

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const sortAZ = document.getElementById('sortAZ');
const sortDone = document.getElementById('sortDone');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item';

    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.completed ? 'checked' : ''}>
        <span class="${task.completed ? 'completed' : ''}">
          ${task.text}
        </span>
      </div>

      <div class="task-buttons">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;
const checkbox = li.querySelector('input');
    const editBtn = li.querySelector('.edit-btn');
    const deleteBtn = li.querySelector('.delete-btn');

    checkbox.addEventListener('change', () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    editBtn.addEventListener('click', () => {
      const updatedTask = prompt('Edit task:', task.text);

      if (updatedTask) {
        task.text = updatedTask;
        saveTasks();
        renderTasks();
      }
    });

    deleteBtn.addEventListener('click', () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
}
addTaskBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();

  if (!taskText) {
    return;
  }

  // Prevent duplicate tasks
  const duplicate = tasks.some(task =>
    task.text.toLowerCase() === taskText.toLowerCase()
  );

  if (duplicate) {
    alert('Task already exists!');
    return;
  }

  tasks.push({
    text: taskText,
    completed: false
  });

  saveTasks();
  renderTasks();
  taskInput.value = '';
});

sortAZ.addEventListener('click', () => {
  tasks.sort((a, b) => a.text.localeCompare(b.text));
  saveTasks();
  renderTasks();
});

sortDone.addEventListener('click', () => {
  tasks.sort((a, b) => b.completed - a.completed);
  saveTasks();
  renderTasks();
});

renderTasks();

// =========================
// QUICK LINKS
// =========================

const linkName = document.getElementById('linkName');
const linkURL = document.getElementById('linkURL');
const addLinkBtn = document.getElementById('addLinkBtn');
const quickLinks = document.getElementById('quickLinks');

let links = JSON.parse(localStorage.getItem('links')) || [];
function saveLinks() {
  localStorage.setItem('links', JSON.stringify(links));
}

function renderLinks() {
  quickLinks.innerHTML = '';

  links.forEach((link, index) => {
    const a = document.createElement('a');
    a.href = link.url;
    a.target = '_blank';
    a.className = 'quick-link';
    a.textContent = link.name;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.style.marginLeft = '10px';

    deleteBtn.addEventListener('click', () => {
      links.splice(index, 1);
      saveLinks();
      renderLinks();
    });

    const wrapper = document.createElement('div');
    wrapper.style.marginBottom = '10px';

    wrapper.appendChild(a);
    wrapper.appendChild(deleteBtn);

    quickLinks.appendChild(wrapper);
  });
}
addLinkBtn.addEventListener('click', () => {
  const name = linkName.value.trim();
  const url = linkURL.value.trim();

  if (!name || !url) {
    return;
  }

  links.push({ name, url });

  saveLinks();
  renderLinks();

  linkName.value = '';
  linkURL.value = '';
});

renderLinks();