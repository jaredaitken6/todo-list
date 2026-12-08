import { allProjects } from "./todo-item-projects.js"
import { setTodoProjects, getTodoProjects } from "./local-browser-storage.js"

export const contentDiv = document.getElementById('content');

contentDiv.addEventListener('click', (event) => {
//   Check if the clicked element (or its parent) is a delete button
  const projectDeleteBtn = event.target.closest('.project-delete-btn');

  if (projectDeleteBtn) {
    const todoProject = projectDeleteBtn.closest('.todo-project');
    todoProject.remove();

    // remove the folder from allProjects array 
    // then set the array to local storage


    // allProjects = allProjects.filter((card) => card.id !== 2);
    console.log(event);
    console.log(todoProject);

    const projectId = todoProject.dataset.id;

    console.log(projectId);

    const index = allProjects.findIndex((project) => project.id === projectId);

    if (index !== -1) {
      allProjects.splice(index, 1);
    }

    console.log(allProjects);

    setTodoProjects(allProjects);
    console.log(getTodoProjects(allProjects));

  }
    
});

