import { API_KEY, BOARD_ID, TOKEN } from "../config.js";

export async function createCard(name, listId) {
  const response = await fetch(
    `https://api.trello.com/1/cards?key=${API_KEY}&token=${TOKEN}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        name,
        idList: listId,
      }),
    }
  );

  const data = await response.json();
  console.log(data);
  return data;
}


export async function createList(name) {
  const response = await fetch(
    `https://api.trello.com/1/lists?key=${API_KEY}&token=${TOKEN}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        name,
        idBoard: BOARD_ID,
      }),
    }
  );

  const data = await response.json();
  return data;
}
// Create checklist
export async function createChecklist(cardId, name) {
  const response = await fetch(
    `https://api.trello.com/1/checklists?key=${API_KEY}&token=${TOKEN}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ idCard: cardId, name }),
    }
  );
  return await response.json();
}

// Add check item
export async function addCheckItem(checklistId, name) {
  const response = await fetch(
    `https://api.trello.com/1/checklists/${checklistId}/checkItems?key=${API_KEY}&token=${TOKEN}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ name }),
    }
  );
  return await response.json();
}

