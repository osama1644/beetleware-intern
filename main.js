import { postData, deleteData, updateData } from "./httpClient.js";

let btn = document.getElementById("addBtn");
let myInp = document.getElementById("todoInput");
let todoBody = document.getElementById("todoList");
const API = "https://jsonplaceholder.typicode.com/todos";
btn.addEventListener("click", async () => {
  let todoText = myInp.value.trim();
  if (!todoText) return;
  let newTodo = { title: todoText };
  const result = await postData(API, newTodo);
  console.log(result);
  addTodo(result);
  myInp.value = "";
});

function addTodo(todo) {
  const li = document.createElement("li");
  li.dataset.id = todo.id;

  const p = document.createElement("p");
  p.textContent = todo.title;

  const mydiv = document.createElement("div");
  mydiv.classList.add("parent-div");

  const btnDel = document.createElement("button");
  btnDel.textContent = "Delete";
  btnDel.classList.add("del-btn");

  const btnEdit = document.createElement("button");
  btnEdit.textContent = "Edit";
  btnEdit.classList.add("edit-btn");

  mydiv.append(btnDel, btnEdit);
  li.append(p, mydiv);
  todoBody.appendChild(li);
}

// delete todo element
todoBody.addEventListener("click", async (e) => {
  if (e.target.classList.contains("del-btn")) {
    const li = e.target.closest("li");
    const id = li.dataset.id;
    console.log(id);
    // DELETE من API
    await deleteData(`https://jsonplaceholder.typicode.com/todos/${id}`);

    li.remove();
  }
});

todoBody.addEventListener("click", async (e) => {
  if (e.target.classList.contains("edit-btn")) {
    const li = e.target.closest("li");
    const id = li.dataset.id;
    const newTitle = prompt("Edit todo:", li.querySelector("p").textContent);
    if (!newTitle) return;
    const updatedTodo = await updateData(
      `https://jsonplaceholder.typicode.com/todos/${1}`,
      {
        title: newTitle,
        completed: false,
      }
    );

    if (!updatedTodo) return; // لو فشل، ما تحدثش UI
    li.querySelector("p").textContent = updatedTodo.title;
  }
});
