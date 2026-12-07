import { addTodo, createTodoItem  } from "./todo-item.js";



// const newTodoForm = document.getElementById('new-todo-form');
// console.log('Script ran. Form:', newTodoForm);

// newTodoForm.addEventListener('submit', (event) => {
//     // 1. Stop the browser from reloading the page
//     event.preventDefault();

//     // 2. Grab all input values by their "name" attribute
//     // const formData = new FormData(newTodoForm);
//     // const data = Object.fromEntries(formData);

//     // 3. Send the values wherever you want:

//     // addTodo(createTodoItem(data.todoName, data.todoDescription, data.projectFolder, data.dueDate));

//     // Option A: Append to your UI (e.g., call a function that builds a card)
//     //   addCardToPage(title, text);

//     // Option B: Send to a backend API
//     /*
//     fetch('https://api.example.com/cards', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ title, text })
//     });
//     */

    
    

//     // 4. Clear the form inputs
//     // newTodoForm.reset();
// });