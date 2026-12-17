import { allProjects } from "./todo-item-projects.js"
import { setTodoProjects, setTodoItems, getTodoProjects, getTodoItems } from "./local-browser-storage.js"
import { todoItemsArray } from "./todo-item.js";

export const contentDiv = document.getElementById('content');

contentDiv.addEventListener('click', (event) => {
//   Check if the clicked element (or its parent) is a delete button
  const todoDeleteBtn = event.target.closest('.todo-delete-btn');

  if (todoDeleteBtn) {
    const todoItem = todoDeleteBtn.closest('.todo-item');
    todoItem.remove();

    const todoProjectId = todoItem.dataset.id;

    console.log(todoProjectId);

    // remove the folder from allProjects array 
    // then set the array to local storage


    // allProjects = allProjects.filter((card) => card.id !== 2);
//     console.log('event');
//     console.log(event.target.closest(".todo-project"));
//     // console.log(todoProject);

//     const projectId = todoProject.dataset.id;

//     console.log(projectId);

//     const index = allProjects.findIndex((project) => project.id === projectId);

//     if (index !== -1) {
//       allProjects.splice(index, 1);
//     }

//     console.log('todoItemsArray');
//     console.log(todoItemsArray);

//     // todoItemsArray.forEach((item, index) => {
//     //   console.log(item.projectId);
//     //   if (item.projectId === projectId) {
//     //     todoItemsArray.splice(index, 1);
//     //     // console.log(index);
//     //   }
//     // });

//     for (let i = todoItemsArray.length - 1; i >= 0; i--) {
//       if (todoItemsArray[i].projectId === projectId) {
//         todoItemsArray.splice(i, 1);
//         // console.log(index);
//       }
//     }

    
//     console.log(allProjects);
//     console.log('todoItemsArray');
//     console.log(todoItemsArray);
// // uncomment out this to make program work!!!!
//     setTodoProjects(allProjects);
//     setTodoItems(todoItemsArray);

    // console.log(getTodoProjects());
    // console.log(getTodoItems());

    // go through the todo items array and delete the items that have the project name as the folder name
    // does the todo items array project name match the folder name in the allProjects array

    // numbers = numbers.filter(num => num > 10);

    // if projectId equals item.projectId then delete it from todoItemsArray

    // todoItemsArray.forEach((item) => {
    //   console.log(item.projectId);
    // });

    // todoItemsArray = todoItemsArray.filter(item => item.project === projectId);

    // console.log(todoItemsArray);

  }
    
});

