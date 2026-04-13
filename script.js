// ===== WAIT FOR DOM =====
document.addEventListener("DOMContentLoaded", function () {
  // ===== STATE =====
  let tasks = JSON.parse(localStorage.getItem("fj-tasks") || "[]");

  // ===== DOM REFS =====
  const taskInput = document.getElementById("taskInput");
  const addBtn = document.getElementById("addBtn");
  const activeList = document.getElementById("activeList");
  const achievedList = document.getElementById("achievedList");
  const activeCount = document.getElementById("activeCount");
  const achievedCount = document.getElementById("achievedCount");

  // ===== SAVE =====
  function save() {
    localStorage.setItem("fj-tasks", JSON.stringify(tasks));
  }

  // ===== RENDER =====
  function render() {
    activeList.innerHTML = "";
    achievedList.innerHTML = "";

    const active = tasks.filter(function (t) {
      return !t.done;
    });
    const achieved = tasks.filter(function (t) {
      return t.done;
    });

    activeCount.textContent = active.length;
    achievedCount.textContent = achieved.length;

    active.forEach(function (task) {
      activeList.appendChild(createItem(task));
    });

    achieved.forEach(function (task) {
      achievedList.appendChild(createItem(task));
    });
  }

  // ===== CREATE TASK ITEM =====
  function createItem(task) {
    var li = document.createElement("li");
    li.className = "task-item";

    var span = document.createElement("span");
    span.className = task.done ? "task-text done" : "task-text";
    span.textContent = task.text;
    li.appendChild(span);

    if (!task.done) {
      var checkBtn = document.createElement("button");
      checkBtn.className = "btn-check";
      checkBtn.type = "button";
      checkBtn.title = "Mark as achieved";
      checkBtn.innerHTML = "&#10003;";
      checkBtn.addEventListener("click", function () {
        markDone(task.id);
      });
      li.appendChild(checkBtn);
    }

    var delBtn = document.createElement("button");
    delBtn.className = "btn-delete";
    delBtn.type = "button";
    delBtn.title = "Delete task";
    delBtn.innerHTML = "&#128465;";
    delBtn.addEventListener("click", function () {
      deleteTask(task.id);
    });
    li.appendChild(delBtn);

    return li;
  }

  // ===== ADD TASK =====
  function addTask() {
    var text = taskInput.value.trim();
    if (!text) {
      showToast("Please enter a task!");
      return;
    }

    tasks.unshift({ id: Date.now(), text: text, done: false });
    save();
    render();

    taskInput.value = "";
    taskInput.focus();
    showToast("Task added!");
  }

  // ===== MARK DONE =====
  function markDone(id) {
    tasks = tasks.map(function (t) {
      return t.id === id ? { id: t.id, text: t.text, done: true } : t;
    });
    save();
    render();
    showToast("Task achieved! \u2713");
  }

  // ===== DELETE =====
  function deleteTask(id) {
    tasks = tasks.filter(function (t) {
      return t.id !== id;
    });
    save();
    render();
    showToast("Task deleted.");
  }

  // ===== TOAST =====
  var toastTimer;
  function showToast(msg) {
    var toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  // ===== EVENT LISTENERS =====
  addBtn.addEventListener("click", addTask);

  taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") addTask();
  });

  // expose showToast globally for the inline SW script
  window.showToast = showToast;

  // ===== INIT =====
  render();
}); // end DOMContentLoaded
