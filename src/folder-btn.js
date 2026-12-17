import { loadFolderPage } from "./folder-page.js";
import { setActiveFolder } from "./session-storage.js";

export const homePageContentDiv = document.getElementById('content');

homePageContentDiv.addEventListener('click', (event) => {
  
  const projectBtn = event.target.closest('.todo-project-btn');
  if (!projectBtn) return;

  const projectBtnLi = event.target.closest('.todo-project');

  console.log("projectBtnLi.getAttribute('data-id')");
  console.log(typeof projectBtnLi.getAttribute('data-id'));

  loadFolderPage(projectBtnLi.getAttribute('data-id'));
  setActiveFolder(projectBtnLi.getAttribute('data-id'));
  // console.log(projectBtnLi.getAttribute('data-id'));

  // const todoProjectLi = projectBtn.closest('.todo-project'); 
  // const projectId = todoProjectLi.dataset.id;

  // console.log(todoProjectLi); 
  // console.log(projectId);     


});

// call folder page function with the correct arguments in it



