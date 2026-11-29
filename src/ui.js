/*
notes
loop through the allProjects array and append the list element with that corresponds to the project name
*/

import { allProjects } from "./todo-item-projects.js";
// populates on page load
document.addEventListener('DOMContentLoaded', () => {

// the project folders ui
    const homePageContentDiv = document.getElementById('content');
    const mainTodoProjectsPage = document.createElement('main');
    mainTodoProjectsPage.className = 'todo-projects-page';
    const taskFolderSection = document.createElement('section');
    taskFolderSection.className = 'folder-column';
    const taskFolderList = document.createElement('ul');
    taskFolderList.id = 'task-folder-list';

    homePageContentDiv.append(mainTodoProjectsPage);

    mainTodoProjectsPage.append(taskFolderSection);

    taskFolderSection.append(taskFolderList);


    allProjects.forEach((project) => {

        const todoProjectListElement = document.createElement('li');
        todoProjectListElement.className = 'todo-project';

        const todoProjectButton = document.createElement('button');
        todoProjectButton.className = 'todo-project-btn';
        todoProjectButton.type = 'button';

        const todoProjectDeleteButton = document.createElement('button');
        todoProjectDeleteButton.className = 'project-delete-btn';
        todoProjectDeleteButton.type = 'button';

        const todoProjectName = document.createElement('span');
        todoProjectName.className = 'project-name';
        todoProjectName.textContent = project.name;
        
        todoProjectDeleteButton.textContent = '\u00D7';

        taskFolderList.append(todoProjectListElement);

        todoProjectListElement.append(todoProjectButton);

        todoProjectListElement.append(todoProjectDeleteButton);

        todoProjectButton.append(todoProjectName);

    });

// a button to input a note 

const todoProjectButton = document.createElement('button');
todoProjectButton.className = 'new-note-btn';
todoProjectButton.type = 'button';
todoProjectButton.textContent = 'NEW NOTE';

mainTodoProjectsPage.prepend(todoProjectButton);






});