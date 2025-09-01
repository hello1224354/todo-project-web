import { getFromLocal, saveToLocal } from "./update_local.js";

const inputButton = document.querySelector(".js-input-button");

let listArray = JSON.parse(getFromLocal("listArray"));

if (!listArray) {
  listArray = [];
}

updateList();

document.querySelector(".js-input-todo").addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    add();
  }
});

document.querySelector(".js-input-date").addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    add();
  }
});

inputButton.addEventListener("click", add);

const removeButton = document.querySelectorAll(".js-remove-button");

removeButton.forEach((btn) => {
  btn.addEventListener("click", () => {
    removeFromList(Number(btn.dataset.index));

    updateList();
  });
});

function updateList() {
  let list = "";

  setId();

  listArray.forEach((element) => {
    const listAdd = `
      <div class="list-row">
          <div class="date">${element.date}</div>
          <div class="todo">${element.todo}</div>
          <button class="remove-button js-remove-button" data-index="${element.id}">Xóa</button>
      </div>
    `;

    list += listAdd;
  });

  saveToLocal("listArray", JSON.stringify(listArray));

  const listContainer = document.querySelector(".js-list-container");

  listContainer.innerHTML = list;

  const removeButton = document.querySelectorAll(".js-remove-button");

  removeButton.forEach((btn) => {
    btn.addEventListener("click", () => {
      console.log(btn.dataset.index);

      removeFromList(Number(btn.dataset.index));

      updateList();

      console.log(listArray);
    });
  });
}

function setId() {
  listArray.forEach((item, index) => {
    item.id = index;
  });
}

function removeFromList(id) {
  listArray.forEach((item, index) => {
    if (item.id === id) {
      listArray.splice(index, 1);
    }
  });
}

function add() {
  const todo = document.querySelector(".js-input-todo");

  const date = document.querySelector(".js-input-date");

  if (todo.value && date.value) {
    const listAdd = { date: date.value, todo: todo.value, id: "none" };

    listArray.push(listAdd);

    updateList();
  } else {
    alert("Vui lòng nhập công việc và chọn ngày tháng");
  }
}
