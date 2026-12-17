import { getTodoProjects } from "./local-browser-storage.js";
import { getTodoItems } from "./local-browser-storage.js";

// document.addEventListener('DOMContentLoaded', () => {

export function loadFolderPage(activeFolderId) {

    const homePageContentDiv = document.getElementById('content');

    const localStorageProjectsArray = getTodoProjects();
    const localStorageTodoItemsArray = getTodoItems();

    let activeFolderName;



// find the right folder page title
    for (let i = 0; i < localStorageProjectsArray.length; i++) {

        if (localStorageProjectsArray[i].id === activeFolderId) {

            // console.log(localStorageProjectsArray[i].name);

            activeFolderName = localStorageProjectsArray[i].name;
            
        }
    }
    

    const h1TodoProjectsPage = document.createElement('h1');
    h1TodoProjectsPage.textContent = activeFolderName;
    // end of example

    // what the page will look like

    // title: todo's in "name of folder"
    // list of todo's in that folder
    // every todo will have a delete button
    // every todo will have an edit button


    const mainTodoFolderPage = document.createElement('main');
    mainTodoFolderPage.className = 'todo-folder-page';

    const sectionTodoColumn = document.createElement('section');
    sectionTodoColumn.className = 'todo-column';
    sectionTodoColumn.setAttribute('aria-labelledby', 'folder-page-heading');

    const folderPageHeader = document.createElement('div');
    folderPageHeader.className = 'folder-page-header';

    // insert the projects title here
    const taskFolderListTitle = document.createElement('h1');
    taskFolderListTitle.className = 'folder-page-title';
    taskFolderListTitle.id = 'folder-page-title';
    taskFolderListTitle.textContent = activeFolderName;

    // homePageContentDiv.append(mainTodoFolderPage);
    mainTodoFolderPage.append(sectionTodoColumn);
    sectionTodoColumn.append(folderPageHeader);
    folderPageHeader.append(taskFolderListTitle);

    const taskFolderTodoList = document.createElement('ul');
    taskFolderTodoList.className = 'todo-list';
    taskFolderTodoList.id = 'todo-list';

    sectionTodoColumn.append(taskFolderTodoList);

    // a loop to append each task within the correct folder to todo list ul

    for (let i = 0; i < localStorageTodoItemsArray.length; i++) {

        if (localStorageTodoItemsArray[i].projectId === activeFolderId) {
            console.log('localStorageTodoItemsArray[i].todoTitle');
            console.log(localStorageTodoItemsArray[i].todoTitle);

            const todoItemLi = document.createElement('li');
            todoItemLi.className = 'todo-item';

            const todoItemBtn = document.createElement('button');
            todoItemBtn.className = 'todo-btn';
            todoItemBtn.type = 'button';

            const todoItemBtnSpan = document.createElement('span');
            todoItemBtnSpan.className = 'todo';
            todoItemBtnSpan.textContent = localStorageTodoItemsArray[i].todoTitle;

            const todoItemDeleteBtn = document.createElement('button');
            todoItemDeleteBtn.className = 'todo-delete-btn';
            todoItemDeleteBtn.type = 'button';
            todoItemDeleteBtn.textContent = '\u00D7';

            taskFolderTodoList.append(todoItemLi);
            todoItemLi.append(todoItemBtn);
            todoItemBtn.append(todoItemBtnSpan);

            todoItemLi.append(todoItemDeleteBtn);

        }
    }


    homePageContentDiv.replaceChildren(mainTodoFolderPage);




    
}

// export function loadFolderPage() {
//         // set project folder id in session storage for refreshing onto the right page
        

//         // replace everything inside of the content div
//         homePageContentDiv.replaceChildren(mainTodoFolderPage);
//     }

// });
