let todoItems = JSON.parse(localStorage.getItem('todoItems')) || [];

let prioritySelect = document.getElementById('priority');
let addButton = document.getElementById('addButton');
let itemName = document.getElementById('itemName');
let deadline = document.getElementById('deadline');

addButton.addEventListener('click', function() {
    let name = itemName.value ;
    let date = deadline.value ;
    let priority = prioritySelect.value;

    if(!name || !date || !priority){
        alert('Please fill all the fields');
        return;
    }

    let todo = {
        name: name,
        date: date,
        priority: priority,
        completed: false
    }

    todoItems.push(todo);
    console.log(todoItems);
    localStorage.setItem('todoItems', JSON.stringify(todoItems));
    renderItems();

    itemName.value = '';
    deadline.value = '';
    prioritySelect.value = '';
})

function renderItems() {
    let todayTodo = document.getElementById('todayTodo');
    let futureTodo = document.getElementById('FutureTodo');
    let completedTodo = document.getElementById('completedTodo');

    let currDate = new Date();
    const year = currDate.getFullYear();
    const month = String(currDate.getMonth() + 1).padStart(2, '0'); 
    const day = String(currDate.getDate()).padStart(2, '0');
    const formattedDate = `${year}-${month}-${day}`;
    deadline.min = formattedDate;

    completedTodo.innerHTML = '';
    todayTodo.innerHTML = '';
    futureTodo.innerHTML = '';

    let todayCount = 1;
    let futureCount = 1;
    let completedCount = 1;

    todoItems.forEach((element,index) => {
        if(element.completed === true){
            completedTodo.innerHTML += `
                <div class="completed-Item">
                    <p>${completedCount}. ${element.name}</p>
                    <p>${element.date}</p>
                    <p>Priority: ${element.priority}</p>

                    <div class="icons">
                        <i class="fa-regular fa-trash-can" onClick="deleteTask(${index})"></i>
                    </div>
                </div>
            `;
            completedCount++;
        }
        else if(element.date === formattedDate){
            todayTodo.innerHTML += `
                <div class="todo-item">
                    <p>${todayCount}. ${element.name}</p>
                    <p>${element.date}</p>
                    <p>Priority: ${element.priority}</p>

                    <div class="icons">
                        <i class="fa-solid fa-check" onClick="completeTask(${index})"></i>
                        <i class="fa-regular fa-trash-can" onClick="deleteTask(${index})"></i>
                    </div>
                </div>
            `;
            todayCount++;
        }
        else{
            futureTodo.innerHTML += `
                <div class="todo-item">
                    <p>${futureCount}. ${element.name}</p>
                    <p>${element.date}</p>
                    <p>Priority: ${element.priority}</p>

                    <div class="icons">
                        <i class="fa-solid fa-check" onClick="completeTask(${index})"></i>
                        <i class="fa-regular fa-trash-can" onClick="deleteTask(${index})"></i>
                    </div>
                </div>
            `;
            futureCount++;
        }
    });
    
}

renderItems();

function completeTask(index){
    todoItems[index].completed = true;
    localStorage.setItem('todoItems', JSON.stringify(todoItems));
    renderItems();
}

function deleteTask(index){
    todoItems.splice(index,1);
    localStorage.setItem('todoItems', JSON.stringify(todoItems));
    renderItems();
}