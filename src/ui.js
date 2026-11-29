/*
notes
loop through the allProjects array and append the list element with that corresponds to the project name
*/

import { allProjects } from "./todo-item-projects.js";
// populates on page load
document.addEventListener('DOMContentLoaded', () => {

// the project folders ui
    const taskFolderList = document.getElementById('task-folder-list');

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




});