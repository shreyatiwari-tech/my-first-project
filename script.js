
function addTask() {

    const input = document.getElementById("taskinput");

    const tasklist = document.getElementById("tasklist");

    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    li.textContent = task;

    tasklist.appendChild(li);

    input.value = "";

}
