const list = document.getElementById("list");
const button = document.getElementById("add");
const userSaid = document.getElementById("task-input");
const delete_button = document.getElementById("delete");
const reset_button = document.getElementById("reset");
const tasks = [];


button.addEventListener("click", (e) => {
    e.preventDefault();
   
    const task_page = userSaid.value.trim();
    if (task_page) {
        tasks.push(task_page);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        render();
        userSaid.value = "";
    } else {
        userSaid.style.backgroundColor = "red";
        setTimeout(() => {
            userSaid.style.backgroundColor = "white";
            userSaid.style.color = "black";
        }, 500);
    }
})
delete_button.addEventListener("click", (e) => {
   e.preventDefault();
    localStorage.removeItem("tasks" );
    tasks.pop();
    render();
})
reset_button.addEventListener("click",()=>{
    localStorage.clear();
    tasks.length = 0;
    render();
})

function render() {
    list.innerHTML = "";
    for (let i = 0; i < tasks.length; i++) {
        list.innerHTML += i+1 + "." + tasks[i] + "<br>";

    }

}
