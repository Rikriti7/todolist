const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
 
addBtn.addEventListener("click", addTodo);
 
function addTodo() {
    const task = todoInput.value.trim();
 
    if (task === "") {
        alert("Please enter a task!");
        return;
    }
 
    // Create li element
    const li = document.createElement("li");
 
    // Task text
    li.innerHTML = `
<span>${task}</span>
<button class="delete-btn">Delete</button>
    `;
 
    // Delete functionality
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
    });
 
    // Add to list
    todoList.appendChild(li);
 
    // Clear input
    todoInput.value = "";
}