// select DOM elements
const input = document.getElementById('takeInputs');
const addBtn = document.getElementById('addTasks');
const tasksList = document.getElementById('taskList');

// try to load saved todos if any from localStorage
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

function saveTodos(){
    // saving current todos array to our localStorage
    localStorage.setItem('todos',JSON.stringify(todos));
}

// create a DOM node for a todo object and append it to the list
function createToDoNode(todo, index){
    const li = document.createElement('li');
    li.textContent = todo;
    saveTodos();

    // edit btn
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.style = 'margin:0.5rem';
    editBtn.onclick = function () {
      let updatedTask = prompt("Edit your task:", todo);
      if (updatedTask && updatedTask.trim() !== "") {
        todos[index] = updatedTask.trim();
        render();
        saveTodos();
      }
    };

    // delete btn
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener('click',()=>{
        todos.splice(index,1);
        render();
        saveTodos();
    })

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    return li;
}



// render the whole todo list from todos array
function render(){
    tasksList.innerHTML = '';

    // Recreate each item
    todos.forEach((todo, index) => {
        const node = createToDoNode(todo, index);
        tasksList.appendChild(node); 
    });
}

// add todo
function addTodo(){
    const text = input.value;
    if(text){
        todos.push(text);
        input.value = '';
        render();
        saveTodos();
    }   
}

addBtn.addEventListener('click',addTodo)

render();