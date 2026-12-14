// document.addEventListener('DOMContentLoaded', () => {

const homePageContentDiv = document.getElementById('content');

// example
const h1TodoProjectsPage = document.createElement('h1');
h1TodoProjectsPage.textContent = 'hi';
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
taskFolderListTitle.textContent = 'Title Placeholder';

// homePageContentDiv.append(mainTodoFolderPage);
mainTodoFolderPage.append(sectionTodoColumn);
sectionTodoColumn.append(folderPageHeader);
folderPageHeader.append(taskFolderListTitle);

const taskFolderTodoList = document.createElement('ul');
taskFolderTodoList.className = 'todo-list';
taskFolderTodoList.id = 'todo-list';

sectionTodoColumn.append(taskFolderTodoList);






export function loadFolderPage() {
    // replace everything inside of the content div
    homePageContentDiv.replaceChildren(mainTodoFolderPage);
}

// });
