// test
console.log('first? Yes');
import { greeting } from "./greeting.js";
console.log(greeting);
// end of test

import "./styles.css";
// import { todoItem } from "./todo-item.js";
import { todoItemsArray } from "./todo-item.js";
// import { newProject, allProjects } from "./todo-item-projects.js";
import { allProjects } from "./todo-item-projects.js";
import { getTodoItems } from "./local-browser-storage.js";
import { getTodoProjects } from "./local-browser-storage.js";
import "./ui.js";
import "./folder-page.js";
import { format } from "date-fns";
import "./new-todo-form.js"
import "./delete-todo-btn.js"
import { contentDiv } from "./delete-folder-btn.js"
import { homePageContentDiv } from "./folder-btn.js"

// todoItem.greet();
console.log("allProjects array");
console.log(allProjects);
console.log("todoItems array");
console.log(todoItemsArray);
console.log("localStorage todoItems array");
console.log(getTodoItems());
console.log("localStorage todoProjects array");
console.log(getTodoProjects());

// console.log(contentDiv);


