import { getLists, getCards, getCheckLists, getCheckItems } from "./api_get.js";
import {
  deleteCard,
  archiveList,
  deleteChecklist,
  deleteCheckItem,
} from "./api_delete.js";
import { createList, createChecklist, addCheckItem } from "./api_post.js";
import { updateListName, updateCardName } from "./api_put.js";
import {
  createListElement,
  createCardElement,
  trelloColors,
  createAddCardInput,
  createDeleteListButton,
} from "./utils.js";

const content = document.querySelector(".content");
const addListBtn = document.querySelector(".add-list-btn");

// card modal selectors
const cardModal = document.getElementById("cardModal");
const modalTitle = document.getElementById("modalTitle");
const addChecklistBtn = document.getElementById("addChecklistBtn");
const deleteCardBtn = document.getElementById("deleteCardBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const checklistContainer = document.getElementById("checklistContainer");
let activeCardId = null;
let activeCardName = null;

async function showCardModal(card) {
  activeCardId = card.id;
  activeCardName = card.name;
  modalTitle.textContent = card.name;
  cardModal.style.display = "flex";

  checklistContainer.innerHTML = "";

  const checklists = await getCheckLists(card.id);

  for (const checklist of checklists) {
    const checklistEl = document.createElement("div");
    checklistEl.className = "checklist";

    // Title + Delete button
    const titleRow = document.createElement("div");
    titleRow.className = "checklist-title-row";

    const title = document.createElement("h4");
    title.className = "check-list-name";
    title.textContent = checklist.name;

    const deleteChecklistBtn = document.createElement("button");
    deleteChecklistBtn.className = "delete-check-list-btn";
    deleteChecklistBtn.textContent = "🗑️";

    deleteChecklistBtn.addEventListener("click", async () => {
      const confirmed = confirm("Delete this checklist from Trello?");
      if (!confirmed) return;

      const success = await deleteChecklist(checklist.id);
      if (success) checklistEl.remove();
      else alert("Failed to delete checklist from Trello");
    });

    titleRow.appendChild(title);
    titleRow.appendChild(deleteChecklistBtn);
    checklistEl.appendChild(titleRow);

    // Check item list
    const itemList = document.createElement("ul");
    checklistEl.appendChild(itemList);

    const items = await getCheckItems(checklist.id);
    items.forEach((item) => {
      const itemEl = createCheckItemElement(item);
      itemList.appendChild(itemEl);
    });

    // Input field to add new check item
    const itemInput = document.createElement("input");
    itemInput.placeholder = "Add check item...";
    itemInput.className = "checklist-input-field";
    checklistEl.appendChild(itemInput);

    // Add item button
    const addItemBtn = document.createElement("button");
    addItemBtn.textContent = "Add CheckItem";
    addItemBtn.className = "add-checkitem-btn";
    checklistEl.appendChild(addItemBtn);

    addItemBtn.addEventListener("click", async () => {
      if (itemInput.value.trim() !== "") {
        const item = await addCheckItem(checklist.id, itemInput.value.trim());
        const itemEl = createCheckItemElement(item);
        itemList.appendChild(itemEl);
        itemInput.value = "";
      }
    });

    checklistContainer.appendChild(checklistEl);
  }

  checklistContainer.style.display = "block";
}

function closeCardModal() {
  cardModal.style.display = "none";
  activeCardId = null;
  activeCardName = null;
}

// delete cards
closeModalBtn.addEventListener("click", closeCardModal);

deleteCardBtn.addEventListener("click", async () => {
  if (!activeCardId || activeCardId === "local") return;
  if (confirm("Are you sure you want to delete this card?")) {
    const success = await deleteCard(activeCardId);
    if (success) {
      const cardEl = document.querySelector(`.card[data-id="${activeCardId}"]`);
      if (cardEl) cardEl.remove();
      closeCardModal();
    } else {
      alert("Failed to delete card.");
    }
  }
});

function renameList() {
  const renameListBtn = document.createElement("button");
  renameListBtn.className = "rename-list-btn";
  renameListBtn.textContent = "✏️ Rename";
  return renameListBtn;
}

document.addEventListener("DOMContentLoaded", async () => {
  const lists = await getLists();

  lists.forEach(async (list, index) => {
    const listEl = createListElement(list.name);
    const color = trelloColors[index % trelloColors.length];
    listEl.style.backgroundColor = color;

    content.insertBefore(listEl, addListBtn);

    const cards = await getCards(list.id);
    cards.forEach((card) => {
      const cardEl = createCardElement(card.name);
      cardEl.dataset.id = card.id;
      cardEl.addEventListener("click", () => showCardModal(card));
      listEl.appendChild(cardEl);
    });

    createAddCardInput(listEl, list.id, (card) => {
      const cardEl = createCardElement(card.name);
      cardEl.dataset.id = card.id;
      cardEl.addEventListener("click", () => showCardModal(card));
      listEl.insertBefore(cardEl, listEl.querySelector(".add-card-btn"));
    });

    const deleteListBtn = createDeleteListButton(list.id, list.name, listEl);
    listEl.appendChild(deleteListBtn);

    // rename button
    const renameListBtn = renameList();
    listEl.appendChild(renameListBtn);

    renameListBtn.addEventListener("click", () => {
      console.log("clicked");
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "New list name ......";
      input.className = "rename-input";
      listEl.insertBefore(input, renameListBtn);
      input.focus();

      input.addEventListener("keydown", async (e) => {
        if (e.key === "Enter" && input.value.trim() !== "") {
          const success = await updateListName(list.id, input.value.trim());
          if (success) {
            listEl.querySelector(".list-name").textContent = input.value.trim();
            input.remove();
          } else {
            alert("Failed to rename list.");
          }
        }
      });
      input.addEventListener("mouseleave", () => {
        input.style.display = "none";
      });
    });
  });

  // Add List Input
  const listInput = document.createElement("input");
  listInput.type = "text";
  listInput.className = "list-input";
  listInput.placeholder = "Enter list name...";
  listInput.style.display = "none";
  addListBtn.appendChild(listInput);

  const addList = document.createElement("button");
  addList.className = "add-list";
  addList.textContent = "Add list";
  addListBtn.appendChild(addList);

  addListBtn.addEventListener("click", () => {
    listInput.style.display = "block";
    listInput.focus();
  });

  listInput.addEventListener("keydown", async (e) => {
    if (e.key === "Enter" && listInput.value.trim() !== "") {
      const newList = await createList(listInput.value.trim());
      const index = document.querySelectorAll(".list").length;
      const color = trelloColors[index % trelloColors.length];

      const listEl = createListElement(newList.name);
      listEl.style.backgroundColor = color;

      createAddCardInput(listEl, newList.id, (card) => {
        const cardEl = createCardElement(card.name);
        cardEl.dataset.id = card.id;
        cardEl.addEventListener("click", () => showCardModal(card));
        listEl.insertBefore(cardEl, listEl.querySelector(".add-card-btn"));
      });

      const deleteListBtn = createDeleteListButton(
        newList.id,
        newList.name,
        listEl
      );
      listEl.appendChild(deleteListBtn);

      content.insertBefore(listEl, addListBtn);

      listInput.value = "";
      listInput.style.display = "none";
    }
  });
});

// rename card in card Modal
const renameCardBtn = document.createElement("button");
renameCardBtn.className = "rename-card-btn";
renameCardBtn.textContent = "✏️ Rename Card";
cardModal.append(renameCardBtn);

renameCardBtn.addEventListener("click", () => {
  let existingInput = cardModal.querySelector(".rename-card-input");
  if (existingInput) {
    existingInput.focus();
    return;
  }
  modalTitle.style.display = "none";

  const input = document.createElement("input");
  input.className = "rename-card-input";
  input.type = "text";
  input.placeholder = "New Card Name ......";
  cardModal.insertBefore(input, renameCardBtn);
  input.focus();

  input.addEventListener("keydown", async (e) => {
    if (e.key === "Enter" && input.value.trim() !== "") {
      const success = await updateCardName(activeCardId, input.value.trim());
      if (success) {
        modalTitle.textContent = input.value.trim();
        const cardEl = document.querySelector(
          `.card[data-id="${activeCardId}"]`
        );
        if (cardEl) {
          cardEl.textContent = input.value.trim();
          input.remove();
          modalTitle.style.display = "block";
          renameCardBtn.style.display = "block";
        } else {
          alert("Failed to rename card");
        }
      }
    }
  });
});

// adding checklist
addChecklistBtn.addEventListener("click", () => {
  let existingInput = cardModal.querySelector(".check-list-input");
  if (existingInput) {
    existingInput.focus();
    return;
  }
  const input = document.createElement("input");
  input.className = "check-list-input";
  input.type = "text";
  input.placeholder = "Enter Checklist Name...";
  cardModal.append(input);
  input.focus();

  input.addEventListener("keydown", async (e) => {
    if (e.key === "Enter" && input.value.trim() !== "") {
      const checklist = await createChecklist(activeCardId, input.value.trim());
      renderCheckList(checklist);
      input.remove();
    }
  });
  // input.addEventListener("blur", () => {
  //   input.remove();
  // });
});

function renderCheckList(checkList) {
  const checklistEl = document.createElement("div");
  checklistEl.className = "checklist";
  // Title + Delete button
  const titleRow = document.createElement("div");
  titleRow.className = "checklist-title-row";

  const title = document.createElement("h4");
  title.className = "check-list-name";
  title.textContent = checkList.name;

  const deleteChecklistBtn = document.createElement("button");
  deleteChecklistBtn.textContent = "🗑️";
  deleteChecklistBtn.className = "delete-checklist-btn";

  deleteChecklistBtn.addEventListener("click", async () => {
    const confirmed = confirm("Delete this checklist?");
    if (!confirmed) return;

    const success = await deleteChecklist(checkList.id);
    if (success) checklistEl.remove();
    else alert("Failed to delete checklist.");
  });

  titleRow.appendChild(title);
  titleRow.appendChild(deleteChecklistBtn);
  checklistEl.appendChild(titleRow);

  // Item list
  const itemList = document.createElement("ul");
  checklistEl.appendChild(itemList);

  // Input field
  const itemInput = document.createElement("input");
  itemInput.placeholder = "Add check item ....";
  itemInput.className = "checklist-input-field";
  checklistEl.appendChild(itemInput);

  // Add item button
  const addItemBtn = document.createElement("button");
  addItemBtn.textContent = "Add CheckItem";
  addItemBtn.className = "add-checkitem-btn";
  checklistEl.appendChild(addItemBtn);

  addItemBtn.addEventListener("click", async () => {
    if (itemInput.value.trim() !== "") {
      const item = await addCheckItem(checkList.id, itemInput.value.trim());
      const itemEl = createCheckItemElement(item);
      itemList.appendChild(itemEl);
      itemInput.value = "";
    }
  });

  // deleteChecked Button
  const deleteCheckedBtn = document.createElement("button");
  deleteCheckedBtn.textContent = "Delete Checked Items";
  deleteCheckedBtn.className = "delete-checked-btn";
  checklistEl.appendChild(deleteCheckedBtn);

  deleteCheckedBtn.addEventListener("click", async () => {
    const checkboxes = checklistEl.querySelectorAll(
      "li input[type='checkbox']"
    );

    for (const checkbox of checkboxes) {
      if (checkbox.checked) {
        const li = checkbox.closest("li");
        const checkItemId = checkbox.dataset.id;

        const success = await deleteCheckItem(activeCardId, checkItemId);
        if (success) li.remove();
      }
    }
  });

  checklistContainer.appendChild(checklistEl);
  checklistContainer.style.display = "block";
}

function createCheckItemElement(item) {
  const li = document.createElement("li");
  li.style.listStyle = "none";
  const checkbox = document.createElement("input");
  checkbox.className = "check-box";
  checkbox.type = "checkbox";
  checkbox.checked = item.state === "complete";
  checkbox.dataset.id = item.id;

  const label = document.createElement("span");
  label.textContent = item.name;
  if (checkbox.checked) label.style.textDecoration = "line-through";

  checkbox.addEventListener("change", () => {
    label.style.textDecoration = checkbox.checked ? "line-through" : "none";
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Del";
  deleteBtn.className = "delete-checkitem-btn";

  deleteBtn.addEventListener("click", async () => {
    const success = await deleteCheckItem(activeCardId, item.id);
    if (success) li.remove();
    else alert("Failed to delete item.");
  });

  li.appendChild(checkbox);
  li.appendChild(label);
  li.appendChild(deleteBtn);
  return li;
}