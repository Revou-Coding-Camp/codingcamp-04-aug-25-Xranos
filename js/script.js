let todoList = [];
let editIndex = null;

function validateForm(){
    const todoInput = document.getElementById('todo-input').value.trim();
    const dateInput = document.getElementById('date-input').value;

    switch(true){
        case todoInput == ''|| dateInput =='':
            alert('Please enter a todo and a due date!')
            break;
        
        case (editIndex !==null) :
            todoList[editIndex].task = todoInput;
            todoList[editIndex].dueDate = dateInput;
            editIndex = null;
            displayTodos();
            document.getElementById('todo-input').value='';
            document.getElementById('date-input').value='';
            break;

        default:
            addTodo(todoInput, dateInput)
            displayTodos();

            document.getElementById('todo-input').value = '';
            document.getElementById('date-input').value = '';
        ;
    }
}

function addTodo(todo, date){
    const todoItem = {
        task: todo, 
        dueDate: date
    };
    todoList.push(todoItem)
}

function displayTodos(){
    const todoListElement = document.getElementById('todo-list')
    todoListElement.innerHTML = '';

    if(todoList.length === 0){
        todoListElement.innerHTML = '<p class="text-[#0f1d5c]"> No to dos added yet</p>';
        return;
    }
    
    todoList.forEach((item, index) =>{
        todoListElement.innerHTML += 
        `<li class="todo-item mb-3 hover:bg-[#deecfa] border border-[#0f1d5c] rounded p-2 flex items-center justify-between">
        <span class="flex-1 break-words">${item.task} - ${item.dueDate}</span>
        <span class="flex flex-shrink-0 gap-5">
            <button class="edit-btn bg-[#0f1d5c] hover:bg-[#2449ed] rounded px-2 ml-2 text-white" onClick="editTodo(${index})">Edit</button>
            <button class="delete-btn bg-[#911717] hover:bg-[#c21d1d] rounded px-2 ml-2 text-white" onClick="deleteTodo(${index})">Delete</button>
        </span>
        </li>`;
       

    });
}

function deleteTodo(index){
    if(index >=0 && index < todoList.length){
        todoList.splice(index, 1)
        displayTodos();
    }
}

function editTodo(index){
    editIndex = index;
    document.getElementById('todo-input').value = todoList[index].task;
    document.getElementById('date-input').value = todoList[index].dueDate;

}

function clearConf(){
    let clearConfirm = confirm('Are you sure you want to delete all to dos?');
    switch(clearConfirm){
        case true:
            clearTodos();
            break;
        default:
            break;
    }
}

function clearTodos(){
    todoList = []
    displayTodos();
    const todoListElement = document.getElementById('todo-list')
}

function filter(){
    todoList.sort(function(a, b){
        return new Date(a.dueDate) - new Date(b.dueDate);   
    });
    displayTodos();
}