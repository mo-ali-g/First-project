const addBtn = document.getElementById("y");
const taskInput = document.getElementById("taskInput");
const taskText = document.getElementById("a1a");

addBtn.addEventListener("click", function() {
    taskText.textContent = taskInput.value;
    taskInput.value = "";
    while (true) {
        addBtn.addEventListener("click", function() {
            taskText.textContent = "";

        
        })
    }
});