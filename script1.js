const STORAGE_KEY = "pacific_queen_tasks_v1";
const VALID_STATUSES = new Set(["incomplete", "midway", "complete"]);

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

let tasks = loadTasks();
renderTasks();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    text,
    status: "incomplete",
  });

  saveTasks();
  renderTasks();
  input.value = "";
  input.focus();
});

list.addEventListener("click", (event) => {
  const item = event.target.closest(".task-item");
  if (!item) return;

  const taskId = item.dataset.id;

  if (event.target.closest(".remove-btn")) {
    tasks = tasks.filter((task) => task.id !== taskId);
    saveTasks();
    renderTasks();
    return;
  }

  const statusBtn = event.target.closest(".status-btn");
  if (statusBtn) {
    const nextStatus = statusBtn.dataset.status;
    if (!VALID_STATUSES.has(nextStatus)) return;

    tasks = tasks.map((task) =>
      task.id === taskId ? { ...task, status: nextStatus } : task
    );
    saveTasks();
    renderTasks();
  }
});

function renderTasks() {
  list.innerHTML = "";

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "task-empty";
    empty.textContent = "No tasks yet. Add one above to get started.";
    list.appendChild(empty);
    return;
  }

  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task.id;
    li.dataset.status = VALID_STATUSES.has(task.status) ? task.status : "incomplete";

    const textEl = document.createElement("span");
    textEl.className = "task-item__text";
    textEl.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-item__actions";

    for (const status of ["incomplete", "midway", "complete"]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "status-btn";
      btn.dataset.status = status;
      btn.textContent = status.charAt(0).toUpperCase() + status.slice(1);
      actions.appendChild(btn);
    }

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "remove-btn";
    removeBtn.setAttribute("aria-label", `Remove ${task.text}`);
    removeBtn.textContent = "Remove";
    actions.appendChild(removeBtn);

    li.append(textEl, actions);
    list.appendChild(li);
  }
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultTasks();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getDefaultTasks();
  } catch {
    return getDefaultTasks();
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or privacy mode errors
  }
}

function getDefaultTasks() {
  return [
    { id: "1", text: "Draft voyage checklist", status: "incomplete" },
    { id: "2", text: "Review chart coordinates", status: "midway" },
    { id: "3", text: "Check tide table", status: "complete" },
  ];
}
