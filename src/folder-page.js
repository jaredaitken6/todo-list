import { getTodoProjects } from "./local-browser-storage.js";
import { getTodoItems } from "./local-browser-storage.js";
import { todoItemsInPercentages } from "./todo-due-date.js";
import { todoItemsArray } from "./todo-item.js";
import { isEmpty } from './checkInputEmpty.js';
import { differenceInCalendarDays } from 'date-fns';
import { setActiveFolder } from "./session-storage.js";
import { homePage } from "./ui.js";

// document.addEventListener('DOMContentLoaded', () => {

export function loadFolderPage(activeFolderId) {

    const homePageContentDiv = document.getElementById('content');

    const localStorageProjectsArray = getTodoProjects();
    const localStorageTodoItemsArray = getTodoItems();

    let activeFolderName;

    console.log('localStorageTodoItemsArray');
    console.log(localStorageTodoItemsArray);


// find the right folder page title
    for (let i = 0; i < localStorageProjectsArray.length; i++) {

        if (localStorageProjectsArray[i].id === activeFolderId) {

            // console.log(localStorageProjectsArray[i].name);

            activeFolderName = localStorageProjectsArray[i].name;
            
        }
    }
    

    const h1TodoProjectsPage = document.createElement('h1');
    h1TodoProjectsPage.textContent = activeFolderName;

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

            const todoItemLi = document.createElement('li');
            todoItemLi.className = 'todo-item';
            todoItemLi.dataset.id = localStorageTodoItemsArray[i].todoId;
            todoItemLi.dataset.projectId = localStorageTodoItemsArray[i].projectId;

            const todoItemBtn = document.createElement('button');
            todoItemBtn.className = 'todo-btn todo-btn-title';
            todoItemBtn.type = 'button';

            const todoItemBtnSpan = document.createElement('span');
            todoItemBtnSpan.className = 'todo';
            todoItemBtnSpan.textContent = localStorageTodoItemsArray[i].todoTitle;

            const todoItemDeleteBtn = document.createElement('button');
            todoItemDeleteBtn.className = 'todo-delete-btn';
            todoItemDeleteBtn.type = 'button';
            todoItemDeleteBtn.textContent = '\u00D7';

            let todoDueDate = new Date(`${localStorageTodoItemsArray[i].todoDueDate}T00:00:00`);

            let betweenNowAndDueDate = differenceInCalendarDays(todoDueDate, new Date());

            const todoDateDueBtn = document.createElement('button');
            todoDateDueBtn.className = 'todo-date-due-btn todo-btn';
            todoDateDueBtn.type = 'button';
            // todoDateDueBtn.textContent = betweenNowAndDueDate;

            if (betweenNowAndDueDate > 1) {
                todoDateDueBtn.textContent = `Due in ${betweenNowAndDueDate} days`;
            } else if (betweenNowAndDueDate === 0) {
            } else if (betweenNowAndDueDate === 1) {
                todoDateDueBtn.textContent = `due in ${betweenNowAndDueDate} day`;
            } else if (betweenNowAndDueDate < -1) {
                todoDateDueBtn.textContent = `${Math.abs(betweenNowAndDueDate)} days over due`;
            } else if (betweenNowAndDueDate === -1) {
                todoDateDueBtn.textContent = `${Math.abs(betweenNowAndDueDate)} day over due`;
            }

            taskFolderTodoList.append(todoItemLi);
            todoItemLi.append(todoItemBtn);
            todoItemBtn.append(todoItemBtnSpan);

            todoItemLi.append(todoDateDueBtn);

            todoItemLi.append(todoItemDeleteBtn);

        }
    }

    const nav = document.createElement('nav');
    nav.className = 'folder-page-nav';
    nav.setAttribute('aria-label', 'Folder page navigation');
    
    const backButtonLink = document.createElement('a');
    backButtonLink.href = '#home';
    backButtonLink.className = 'back-home-link';
    backButtonLink.textContent = '\u2190 Back';

    nav.append(backButtonLink);

    backButtonLink.addEventListener('click', (event) => {
        event.preventDefault(); 

        homePage();
        
        location.reload();

        // contentDiv.replaceChildren();
        // replace the ul

        // fix the active folder
        setActiveFolder('');
    
  });


    homePageContentDiv.replaceChildren(nav, mainTodoFolderPage);

    




    
}

// export function loadFolderPage() {
//         // set project folder id in session storage for refreshing onto the right page
        

//         // replace everything inside of the content div
//         homePageContentDiv.replaceChildren(mainTodoFolderPage);
//     }

// });
