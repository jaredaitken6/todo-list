/*
notes
what to do next

add a back button on the folder page
*/

import { allProjects, addNewTodoInFolder } from "./todo-item-projects.js";
import { whenNewNoteClicked } from "./new-todo-btn.js";
import { addTodo, createTodoItem  } from "./todo-item.js";
import { setTodoItems, setTodoProjects } from "./local-browser-storage.js"
import { todoItemsArray } from "./todo-item.js";
import { getTodoProjects } from "./local-browser-storage.js"
import { getActiveFolder } from "./session-storage.js"
import { loadFolderPage } from "./folder-page.js"
import { isEmpty } from "./checkInputEmpty.js"

export function homePage() {

        console.log('this the allProjects');
        console.log(allProjects);

        allProjects.push(...getTodoProjects())
        // the project folders ui
        const homePageContentDiv = document.getElementById('content');
        const mainTodoProjectsPage = document.createElement('main');
        mainTodoProjectsPage.className = 'todo-projects-page';
        const taskFolderSection = document.createElement('section');
        taskFolderSection.className = 'folder-column';
        const taskFolderList = document.createElement('ul');
        taskFolderList.id = 'task-folder-list';

        // ###############
        // ###############
        // ###############
        // uncomment this to make it work again
        // ###############
        homePageContentDiv.append(mainTodoProjectsPage);

        mainTodoProjectsPage.append(taskFolderSection);

        taskFolderSection.append(taskFolderList);


            allProjects.forEach((project) => {

                const todoProjectListElement = document.createElement('li');
                todoProjectListElement.className = 'todo-project';
                todoProjectListElement.dataset.id = project.id;

                const todoProjectButton = document.createElement('button');
                todoProjectButton.className = 'todo-project-btn';
                todoProjectButton.type = 'button';

                const todoProjectDeleteButton = document.createElement('button');
                todoProjectDeleteButton.className = 'project-delete-btn';
                todoProjectDeleteButton.type = 'button';

                // add click event listener to delete folder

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
        const todoProjectButtonDiv = document.createElement('div');
        todoProjectButtonDiv.className = 'new-note-btn-div';
        const todoProjectButton = document.createElement('button');
        todoProjectButton.className = 'new-note-btn';
        todoProjectButton.type = 'button';
        todoProjectButton.textContent = 'NEW TODO';
        // when new note project button is clicked, function from new-todo-btn.js runs
        // add click event listener to new note button
        todoProjectButton.addEventListener('click', whenNewNoteClicked);

        // ###############
        // ###############
        // ###############
        // uncomment this to make it work again
        // ###############
        homePageContentDiv.prepend(todoProjectButtonDiv);
        todoProjectButtonDiv.append(todoProjectButton);

        // the new todo form

        const newTodoPanelPage = document.createElement('div');
        newTodoPanelPage.className = 'new-todo-panel-page hidden';

        const newTodoPanel = document.createElement('div');
        newTodoPanel.className = 'new-todo-panel';

        const newTodoForm = document.createElement('form');
        newTodoForm.id = 'new-todo-form';

        newTodoForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const formData = new FormData(newTodoForm);
            const data = Object.fromEntries(formData);
            // create todo id's right here
            let todoId = crypto.randomUUID();
            let folderInputContent;
            if (isEmpty(data.projectFolder) || data.projectFolder === 'default') {
                folderInputContent = 'Default';
            } else {
                folderInputContent = data.projectFolder;
            }

            addTodo(createTodoItem(data.todoName, data.todoDescription, folderInputContent, data.dueDate, todoId));

            addNewTodoInFolder();

            setTodoItems(todoItemsArray);
            setTodoProjects(allProjects);

            newTodoForm.reset();

        // repopulate folder list dropdown after new todo form is submitted

            optionsForSelectAFolder.replaceChildren();

            allProjects.forEach((project) => {

                const projectFolderOption = document.createElement('li');
                projectFolderOption.setAttribute('value', project.name);
                projectFolderOption.textContent = project.name;
                projectFolderOption.className = 'folder-list-item';
                
                optionsForSelectAFolder.append(projectFolderOption);

            });

        // repopulate page folder list after new todo form is submitted

            taskFolderList.replaceChildren();

            allProjects.forEach((project) => {

                const todoProjectListElement = document.createElement('li');
                todoProjectListElement.className = 'todo-project';
                todoProjectListElement.dataset.id = project.id;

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
        });

        const divForTodoName = document.createElement('div');

        const divForSelectAFolder = document.createElement('div');
        divForSelectAFolder.id = 'folder-dropdown';
        divForSelectAFolder.className = 'dropdown';

        function openDropdown() {
            optionsForSelectAFolder.classList.add('is-open');
        }

        function closeDropdown() {
            optionsForSelectAFolder.classList.remove('is-open');
        }

        const divForInputWrapper = document.createElement('div');
        divForInputWrapper.className = 'input-wrapper';
        divForInputWrapper.addEventListener('click', () => {
            // if dropdown is open close it else open it
            if (optionsForSelectAFolder.classList.contains('is-open')) {
                closeDropdown();
            } else {
                openDropdown();
            }
            
        });

        document.addEventListener('click', (event) => {
        if (!divForInputWrapper.contains(event.target)) {
            closeDropdown();
        }
        });

        const divForDueDate = document.createElement('div');
        const divForTodoDescription = document.createElement('div');

        const labelForTodoName = document.createElement('label');
        labelForTodoName.setAttribute('for', 'todo-name');
        labelForTodoName.textContent = 'Name of todo';

        const inputForTodoName = document.createElement('input');
        inputForTodoName.setAttribute('name', 'todoName');
        inputForTodoName.type = 'text';
        inputForTodoName.id = 'todo-name';
        inputForTodoName.setAttribute('autocomplete', 'off');

        const labelForSelectAFolder = document.createElement('label');
        labelForSelectAFolder.setAttribute('for', 'folder');
        labelForSelectAFolder.textContent = 'Select a folder';
        labelForSelectAFolder.className = 'select-a-folder-label';

        // when select a folder input is clicked when dropdown is open it should close
        // the calendar symbol is placed above drop down menu, it should be below
        const selectForSelectAFolder = document.createElement('input');
        selectForSelectAFolder.setAttribute('name', 'projectFolder');
        selectForSelectAFolder.setAttribute('list', 'folders');
        // selectForSelectAFolder.setAttribute('placeholder', 'choose a folder');
        selectForSelectAFolder.setAttribute('autocomplete', 'off');
        selectForSelectAFolder.id = 'folder';
        selectForSelectAFolder.className = 'folder-input';

        const optionsForSelectAFolder = document.createElement('ul');
        optionsForSelectAFolder.id = 'folder-menu';
        optionsForSelectAFolder.className = 'dropdown-menu';

        const labelForDueDate = document.createElement('label');
        labelForDueDate.setAttribute('for', 'due-date');
        labelForDueDate.textContent = 'Due Date';

        const inputForDueDate = document.createElement('input');
        inputForDueDate.setAttribute('name', 'dueDate');
        inputForDueDate.type = 'date';
        inputForDueDate.id = 'due-date';

        const labelForDescription = document.createElement('label');
        labelForDescription.setAttribute('for', 'todo-description');
        labelForDescription.textContent = 'Description';

        const inputForDescription = document.createElement('textarea');
        inputForDescription.setAttribute('name', 'todoDescription');
        inputForDescription.setAttribute('rows', '4');
        inputForDescription.id = 'todo-description';

        const saveTodoButton = document.createElement('button');
        saveTodoButton.type = 'submit';
        saveTodoButton.textContent = 'SAVE';

        const spanForDownArrow = document.createElement('span');
        spanForDownArrow.textContent = '▾';
        spanForDownArrow.className = 'dropdown-arrow';
        spanForDownArrow.setAttribute('aria-hidden', 'true');

        homePageContentDiv.insertBefore(newTodoPanelPage, homePageContentDiv.children[1]);
        newTodoPanelPage.append(newTodoPanel);
        newTodoPanel.append(newTodoForm);
        newTodoForm.append(divForTodoName, divForSelectAFolder, divForDueDate, divForTodoDescription, saveTodoButton);

        divForTodoName.append(labelForTodoName, inputForTodoName);
        divForSelectAFolder.append(labelForSelectAFolder, divForInputWrapper, optionsForSelectAFolder);
        divForDueDate.append(labelForDueDate, inputForDueDate);
        divForTodoDescription.append(labelForDescription, inputForDescription);
        divForInputWrapper.append(selectForSelectAFolder, spanForDownArrow);

        allProjects.forEach((project) => {

            const projectFolderOption = document.createElement('li');
            projectFolderOption.setAttribute('value', project.name);
            projectFolderOption.textContent = project.name;
            projectFolderOption.className = 'folder-list-item';
            
            optionsForSelectAFolder.append(projectFolderOption);

        });

        optionsForSelectAFolder.addEventListener('click', (event) => {

            const item = event.target.closest('li');
            if (item.tagName === 'LI') {

                selectForSelectAFolder.value = item.getAttribute("value");
            }
                
        });

        // homePageContentDiv.addEventListener('click', (event) => {
        // //   Check if the clicked element (or its parent) is a delete button
        //     const projectDeleteBtn = event.target.closest('.todo-project-btn');

        //     console.log(projectDeleteBtn);

        // });

        // homePageDivDiv.addEventListener('click', (event) => {
        //   // Make sure the click is on the project button (or text inside it), not the delete button
        //   const projectBtn = event.target.closest('.todo-project-btn');
        //   if (!projectBtn) return;

        //   const todoProjectLi = projectBtn.closest('.todo-project'); // or .closest('li')
        //   const projectId = todoProjectLi.dataset.id;

        //   console.log(todoProjectLi); // <li class="todo-project" data-id="...">
        //   console.log(projectId);     // "934b5acb-582e-4a6d-b596-04f9eb7792f5"
        // });


        addNewTodoInFolder();

        document.querySelector('.todo-folder-page')?.remove();

        // if 

    }

// populates on page load
document.addEventListener('DOMContentLoaded', () => {

    // the logic to decide what page needs to be loaded

    let activeFolder = getActiveFolder();

    if (activeFolder.length > 0) {

        // activeFolder holds the id as a string
        loadFolderPage(activeFolder);
        return;
    }

    

    homePage();

    // const folderPageForTodos = document.getElementsByClassName('todo-folder-page');
    

});



