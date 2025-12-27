let input = document.getElementById("taskInput");
let list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(task => {
  createTask(task.text, task.done);
});

function addTask() {
  if (input.value === "") return;

  createTask(input.value, false);
  tasks.push({ text: input.value, done: false });

  saveTasks();
  input.value = "";
}

function createTask(text, done) {
  let li = document.createElement("li");
  li.innerText = text;

  if (done) {
    li.classList.add("done");
  }

  li.onclick = function () {
    li.classList.toggle("done");
    updateTasks();
  };

  li.oncontextmenu = function (e) {
    e.preventDefault();
    li.remove();
    updateTasks();
  };

  list.appendChild(li);
}

function updateTasks() {
  tasks = [];
  document.querySelectorAll("li").forEach(li => {
    tasks.push({
      text: li.innerText,
      done: li.classList.contains("done")
    });
  });

  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}