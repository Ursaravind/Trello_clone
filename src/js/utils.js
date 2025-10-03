import { createCard } from "./api_post.js";
import { archiveList } from "./api_delete.js";

export const trelloColors = [
  "#346b29ff",
  "#d1ba09ff",
  "#cc7f14ff",
  "#c5301dff",
  "#750e9eff",
  "#14435eff",
  "#0a7383ff",
  "#ee38a8ff",
  "#344563",
];

export function createListElement(name) {
  const div = document.createElement("div");
  div.className = "list";
  const title = document.createElement("h3");
  title.className = "list-name";
  title.textContent = name;
  div.append(title);
  return div;
}
export function createCardElement(name) {
  const div = document.createElement("div");
  div.className = "card";
  div.textContent = name;
  return div;
}

export function createAddCardInput(listEl, listId, onCardAdd) {
  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Enter card name...";
  input.className = "card-input";
  input.style.display = "none";

  const button = document.createElement("button");
  button.textContent = "+ Add Card";
  button.className = "add-card-btn";

  button.addEventListener("click", () => {
    input.style.display = "block";
    input.focus();
  });
  input.addEventListener("keydown", async (e) => {
    if (e.key === "Enter" && input.value.trim() !== "") {
      const newCard = await createCard(input.value.trim(), listId);
      onCardAdd(newCard);
      input.value = "";
      input.style.display = "none";
    }
  });
  input.addEventListener("mouseleave", () => {
    input.style.display = "none";
  });

  listEl.appendChild(button);
  listEl.appendChild(input);
}

export function createDeleteListButton(listId, listName, listEl) {
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️ Delete List";
  deleteBtn.className = "delete-list-btn";

  deleteBtn.addEventListener("click", async () => {
    const confirmed = confirm(`Delete list "${listName}"?`);
    if (!confirmed) return;

    const success = await archiveList(listId);
    if (success) {
      listEl.remove();
    } else {
      alert("Failed to delete list.");
    }
  });

  return deleteBtn;
}
