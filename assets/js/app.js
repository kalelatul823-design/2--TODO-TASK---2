let cl = console.log;

const form = document.getElementById("form");
const formInput = document.getElementById("formInput");
const submitBtn = document.getElementById("submitBtn");
const list = document.getElementById("list");
const updateBtn = document.getElementById("updateBtn");

let todoArr = [
  {
    id: "001",
    todoItem: "Atul",
  },
  {
    id: "002",
    todoItem: "Karan",
  },
  {
    id: "003",
    todoItem: "Utkarsh",
  },
  {
    id: "004",
    todoItem: "Prathmesh",
  },
];

cl(todoArr);

//showUI
function showUI(arr) {
  let result = "";
  arr.forEach((ele) => {
    result += ` <li class="list-group-item d-flex justify-content-between align-items-center" id=${ele.id}>
                <strong>${ele.todoItem}</strong>
                <div>
                  <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-primary fa-2x" data-editid=${ele.id}></i>
                  <i onclick="onRemove(this)" class="fa-solid fa-trash text-danger fa-2x" data-removeid=${ele.id}></i>
                </div>
               </li>`;
  });
  list.innerHTML = result;
}
showUI(todoArr);

//create
function create(newObj) {
  let li = document.createElement("li");
  li.id = newObj.id;
  cl(li);

  li.className = `list-group-item d-flex justify-content-between align-items-center`;

  li.innerHTML = ` <strong>${newObj.todoItem}</strong>
                <div>
                  <i onclick="onEdit(this)" class="fa-solid fa-pen-to-square text-primary fa-2x" data-editid=${newObj.id}></i>
                  <i onclick="onRemove(this)" class="fa-solid fa-trash text-danger fa-2x" data-removeid=${newObj.id}></i>
                </div>`;

  list.append(li);
}

//remove
function onRemove(ele) {
  let REMOVE_ID = ele.dataset.removeid;
  cl(REMOVE_ID);
  let getConfirm = confirm("are you sure this todo is deleted !!")
 
  if(getConfirm){
    let getIndex = todoArr.findIndex((ele) => ele.id === REMOVE_ID);
  cl(getIndex);
  todoArr.splice(getIndex, 1);
  //ele.closest('li').remove();
  document.getElementById(REMOVE_ID).remove();
  }
  
}

//edit
function onEdit(ele) {
  //cl(ele)

  let EDIT_ID = ele.dataset.editid;
  cl(EDIT_ID);

  let editObj = todoArr.find((ele) => ele.id === EDIT_ID);
  cl(editObj);

  formInput.value = editObj.todoItem;
  submitBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-updateId", EDIT_ID);
}

//update
function onUpdate(eve) {
  cl(eve);
  let UPDATE_ID = eve.target.getAttribute("data-updateId");
  cl(UPDATE_ID);

  let getIndex = todoArr.findIndex((ele) => ele.id === UPDATE_ID);
  cl(getIndex);

  todoArr[getIndex] = { id: UPDATE_ID, todoItem: formInput.value };
  cl(todoArr);

  document.getElementById(UPDATE_ID).querySelector("strong").innerText =
    formInput.value;

  submitBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");
}

//function
function onSubmit(eve) {
  eve.preventDefault();
  let todo = formInput.value;
  let newObj = {
    id: crypto.randomUUID(),
    todoItem: todo,
  };

  cl(newObj);
  todoArr.push(newObj);
  cl(todoArr);

  create(newObj);
  form.reset();
}

form.addEventListener("submit", onSubmit);
updateBtn.addEventListener("click", onUpdate);
