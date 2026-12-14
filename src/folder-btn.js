import { loadFolderPage } from "./folder-page.js";

export const homePageContentDiv = document.getElementById('content');

homePageContentDiv.addEventListener('click', (event) => {
  
  const projectBtn = event.target.closest('.todo-project-btn');
  if (!projectBtn) return;

  loadFolderPage();

  // const todoProjectLi = projectBtn.closest('.todo-project'); 
  // const projectId = todoProjectLi.dataset.id;

  // console.log(todoProjectLi); 
  // console.log(projectId);     


});

// call folder page function with the correct arguments in it



