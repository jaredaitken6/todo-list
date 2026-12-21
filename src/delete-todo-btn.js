import { allProjects } from "./todo-item-projects.js"
import { setTodoProjects, setTodoItems, getTodoProjects, getTodoItems } from "./local-browser-storage.js"
import { todoItemsArray } from "./todo-item.js";
import { homePage } from "./ui.js";
import { setActiveFolder } from "./session-storage.js";

export const contentDiv = document.getElementById('content');

contentDiv.addEventListener('click', (event) => {
//   Check if the clicked element (or its parent) is a delete button
  const todoDeleteBtn = event.target.closest('.todo-delete-btn');

  if (todoDeleteBtn) {
    const todoItem = todoDeleteBtn.closest('.todo-item');
    todoItem.remove();

    const todoId = todoItem.dataset.id;
    const projectId = todoItem.dataset.projectId;

    console.log(todoId);

    // the project id of the todo item that got deleted
    let todoItemsProjectIdFound;

    for (let i = 0; i < todoItemsArray.length; i++) {
      if (todoItemsArray[i].todoId === todoId) {
        todoItemsProjectIdFound = todoItemsArray[i].projectId;
      }
    }

    // find the todo item that has the same id inside of the todoItemsArray remove it and set the array to local storage

    const index = todoItemsArray.findIndex((item) => item.todoId === todoId);

    if (index !== -1) {
        todoItemsArray.splice(index, 1);
    }

    setTodoItems(todoItemsArray);

    console.log('getTodoItems()');
    console.log(getTodoItems());

    // check if todoItemsArray has any more todos that have the same projectId number as the one that just got deleted, if not then delete the project folder that has the same id. then go back to the home page.

    const noTodoItemsInFolder = !todoItemsArray.some(item => item.projectId === projectId);
console.log('noTodoItemsInFolder');
console.log(noTodoItemsInFolder);
    if (noTodoItemsInFolder) {
      let getTodoProjectsArray = getTodoProjects();
      console.log('getTodoProjectsArray');
      console.log(getTodoProjectsArray);

      // find the project folder and delete it

      for (let i = 0; i < getTodoProjectsArray.length; i++) {
        if (getTodoProjectsArray[i].id === todoItemsProjectIdFound) {
          console.log('hi');
          getTodoProjectsArray.splice(i, 1);
          console.log(getTodoProjectsArray);
          setTodoProjects(getTodoProjectsArray);
          console.log(getTodoProjects());
          
        }
      }

      // when todo is delete go back to home/reload home page elements

      // these might need to go into the if statement above.

      homePage();

      location.reload();

      // contentDiv.replaceChildren();
      // replace the ul

      // fix the active folder
      setActiveFolder('');
      

    }

    


  }
    
});

