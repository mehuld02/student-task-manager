const taskList = document.getElementById("taskList");

function loadTasks() {
  fetch("/tasks")
    .then((res) => res.json())
    .then((tasks) => {
      taskList.innerHTML = "";

      if (tasks.length === 0) {
        taskList.innerHTML =
          "<p style='text-align:center;'>No tasks yet 🎯</p>";
      }

      tasks.forEach((task) => {
        const li = document.createElement("li");

        li.innerHTML = `
          <span>${task.title}</span>
          <button class="delete-btn" onclick="deleteTask(${task.id})">🗑</button>
        `;

        taskList.appendChild(li);
      });
    });
}

function addTask() {
  const input = document.getElementById("taskInput");
  const title = input.value.trim();

  if (title === "") return;

  fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then(() => {
    input.value = "";
    loadTasks();
  });
}

function deleteTask(id) {
  fetch(`/tasks/${id}`, {
    method: "DELETE",
  }).then(() => loadTasks());
}

loadTasks();
