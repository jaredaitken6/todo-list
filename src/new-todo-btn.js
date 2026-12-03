// When new todo button is clicked toggle/show new todo form and change button to red that says cancel



// document.addEventListener("DOMContentLoaded", () => {
//   const newNoteButton = document.querySelector('.new-note-btn');
//   console.log(element);
// });
const newTodoPanelPage = document.querySelector('#content');

const newTodoBtn = document.querySelector('.new-note-btn');
// const computedStyle = window.getComputedStyle(newTodoBtn);

// Access using camelCase or getPropertyValue
// const newTodoBgColor = computedStyle.backgroundColor; 

export function whenNewNoteClicked(event) {
  event.target.classList.toggle('btn-background-color');

  if (event.target.textContent === 'NEW TODO') {
    event.target.textContent = 'CANCEL';
  } else {
    event.target.textContent = 'NEW TODO';
  }

  newTodoPanelPage.children[1].classList.toggle('hidden');
}



