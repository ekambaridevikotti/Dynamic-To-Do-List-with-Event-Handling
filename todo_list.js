// Select elements
let taskInput = document.querySelector("#taskInput");
let addBtn = document.querySelector("#addBtn");
let taskList = document.querySelector("#taskList");

// Add Task Button Event
addBtn.addEventListener("click", function () {
    let taskText = taskInput.value.trim();

    // Prevent empty tasks
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create li element
    let li = document.createElement("li");
    li.textContent = taskText + " ";

    // Create Complete Button
    let completeBtn = document.createElement("button");
    completeBtn.textContent = "Complete";
    completeBtn.style.marginRight = "5px";

    // Complete Functionality
    completeBtn.addEventListener("click", function () {
        li.style.textDecoration = "line-through";
    });

    // Create Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Delete Functionality
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Append buttons to li
    li.appendChild(completeBtn);
    li.appendChild(deleteBtn);

    // Add li to ul
    taskList.appendChild(li);

    // Clear input box
    taskInput.value = "";
});
