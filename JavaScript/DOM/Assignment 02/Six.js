function saveTodos(todosArray) {
    localStorage.setItem("todos", JSON.stringify(todosArray));
}
function getTodos() {
    let todos = localStorage.getItem("todos");
    return todos ? JSON.parse(todos) : [];
}
let todos = [
    { id: 1, 
      task: "Learn JavaScript",
      completed: false },
    { id: 2,
      task: "Learn LocalStorage",
      completed: true }
];
saveTodos(todos);
console.log(getTodos());
