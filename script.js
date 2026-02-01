const todoList = document.getElementById("todoList");
const doneList = document.getElementById("doneList");
const overDueList = document.getElementById("overDueList");

function updateTime() {
  const now = new Date();
  document.getElementById("time").innerText = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
updateTime();

function loadTodos() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}

function saveTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function addTodo() {
  const text = document.getElementById("todoText").value;
  const date = document.getElementById("todoDate").value;
  const priority = document.getElementById("priority").value;

  if (!text || !date) {
    alert("Todo dan tanggal wajib diisi");
    return;
  }

  const todos = loadTodos();

  todos.push({ text, date, priority, done: false });

  saveTodos(todos);
  renderTodos();
  todoText.value = "";
  todoDate.value = "";
}

function renderTodos() {
  todoList.innerHTML = "";
  doneList.innerHTML = "";
  overDueList.innerHTML = "";

  const todos = loadTodos();
  todos.forEach((todo, index) => {
    const today = new Date().toISOString().split("T")[0];
    const late = todo.date < today;
    const row = createRow(
      todo.text,
      todo.date,
      late,
      todo.priority,
      todo.done,
      index,
    );

    if (todo.done) {
      doneList.appendChild(row);
    } else if (late) {
      overDueList.appendChild(row);
    } else {
      todoList.appendChild(row);
    }
  });
}

function createRow(text, date, late, priority, done, index) {
  const li = document.createElement("li");

  li.innerHTML = `
      <input type="checkbox" ${done ? "checked" : ""}>
      <div class="todo-description ${done ? "done-text" : ""}">
        <p class="tugas">${text}</p>
        <p class="tanggal ${late && !done ? "late" : ""}">${date}</p>
        <p class="priority-${priority}">${priority} Priority</p>
      </div>
      <button class="btn-delete">X</button>
    `;

  const checkbox = li.querySelector("input");

  checkbox.addEventListener("change", () => {
    const todos = loadTodos();
    if (!todos[index]) return;

    todos[index].done = checkbox.checked;
    saveTodos(todos);
    renderTodos();
  });

  li.querySelector(".btn-delete").addEventListener("click", () => {
    const todos = loadTodos();
    todos.splice(index, 1);
    saveTodos(todos);
    renderTodos();
  });
  return li;
}

function deleteAll() {
  if (!confirm("Hapus semua todo?")) return;
  localStorage.removeItem("todos");
  renderTodos();
}

document.addEventListener("DOMContentLoaded", () => renderTodos());
