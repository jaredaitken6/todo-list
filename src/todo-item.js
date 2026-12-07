// create the to-do item factory function. not es6 class or the outdated constructor function

import { getTodoItems, getTodoProjects } from "./local-browser-storage.js"

export function createTodoItem(todoTitle, todoDescription, projectName, todoDueDate) { 

  return {
    todoTitle: todoTitle,
    todoDescription: todoDescription,
    // todoPriority: todoPriority,
    // todoDoneCheck: todoDoneCheck,
    projectName: projectName,
    todoDueDate: todoDueDate
    // projectId: crypto.randomUUID(),
    // based on the project name will determine what the to do items projectId is going to be
    // greet() {
    //   console.log(`${this.todoTitle}, ${this.todoDescription}, ${this.todoDueDate}, ${this.todoPriority}, ${this.todoDoneCheck}, ${this.projectName}, ${this.projectId}`);
    // }

  };
}

// export const todoItem = createTodoItem('clean', 'use soap', 'may 24', 4, true, true);
// export const todoItem2 = createTodoItem('sweep', 'with broom', 'dec 28', 2, false, true);

// const todoItem = createTodoItem('clean', 'use soap', 'may 24', 4, true, true);
// const todoItem2 = createTodoItem('sweep', 'with broom', 'dec 28', 2, false, true);

const todoItem = createTodoItem('clean', 'use soap', 'Default', "2026-11-28");
const todoItem2 = createTodoItem('laundry', 'air dry', "New Folder", "");
const todoItem3 = createTodoItem('fix resume', 'format it', "New Folder", "2026-11-23");
const todoItem4 = createTodoItem('sweep', 'with broom', "House", "2026-11-29");
const todoItem5 = createTodoItem('wash car', 'wax', "New Folder", "2026-11-27");

export function addTodo(todo) {
  todoItemsArray.push(todo);
}

// on page load I need to repopulate the the todoItemsArray

document.addEventListener('DOMContentLoaded', () => {
  console.log('getTodoItems()');
  console.log(getTodoItems());
  console.log('getTodoProjects()');
  console.log(getTodoProjects()[0]);
  console.log('the todo items array');
  console.log(todoItemsArray);

  todoItemsArray.push(...getTodoItems());



  // a loop that pushes each item in getTodoProjects() array into the todoItemsArray

  // for (let i = 0; i < getTodoProjects().length; i++) {
  //   console.log("Count is: " + i);
  //   todoItemsArray.push(getTodoProjects()[i]);
  // }
});

// export const todoItemsArray = [todoItem, todoItem2, todoItem3, todoItem4, todoItem5];
export const todoItemsArray = [];

// inserting the data into createTodoItem() then adding that to the todoItemsArray 





