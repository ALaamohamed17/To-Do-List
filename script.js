const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

addBtn.addEventListener("click",addTask)
function addTask(){
    const taskText = taskInput.value.trim()
    if (taskInput == "") return

    const li = document.createElement("li")
    li.textContent = taskInput.value

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "delete"
    deleteBtn.classList.add("delete-btn")

    deleteBtn.addEventListener("click" ,()=>{
        li.remove()
    })
    li.appendChild(deleteBtn)

    taskList.appendChild(li)
    taskInput.value = "";
}