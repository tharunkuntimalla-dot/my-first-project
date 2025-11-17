// ---- SELECTORS ----
const form = document.getElementById("item-form");
const input = document.getElementById("item-input");
const container = document.getElementById("item-container");
const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");
const themeToggle = document.getElementById("theme-toggle");

// ---- LOAD ITEMS ON STARTUP ----
let items = JSON.parse(localStorage.getItem("items")) || [];

// --- LOAD THEME ---

let theme = localStorage.getItem("theme") || "light";
applyTheme();
renderItems();


// ---- ADD ITEM ----
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const newItem = { id: Date.now(), text };
  items.push(newItem);

  saveToLocalStorage();
  renderItems();

  input.value = "";
});

// --- SEARCH ---

searchInput.addEventListener("input", renderItems);

//--- SORT ---

sortSelect.addEventListener("change", renderItems);

// --- THEME TOGGLE ---

themeToggle.addEventListener("click", ()=>{
    theme = theme === "light" ? "dark" : "light";
    applyTheme();
});

// --- APPLY THEME ---

function applyTheme() {
    if(theme === "dark"){
        document.body.classList.add("dark");
    }
    else{
        document.body.classList.remove("dark");
    }
    localStorage.setItem("theme",theme);
}

//--- SORT FUNCTION ---

function sortItems(list,mode){
    switch(mode){
        case "newest": return list.sort((a,b) => b.id - a.id);
        case "oldest": return list.sort((a,b) => a.id - b.id);
        case "az": return list.sort((a,b) => a.text.localeCompare(b.text));
        case "za": return list.sort((a,b) => b.text.localeCompare(a.text));
        default : return list;
    }
}



// ---- RENDER ITEMS ----
function renderItems() {
    const searchText = searchInput.value.toLowerCase();
    const sortMode = sortSelect.value;
  container.innerHTML = "";

  let filtered = items.filter(item =>
    item.text.toLowerCase().includes(searchText)
  );

  let sorted = sortItems(filtered,sortMode);



  sorted.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";

    const inputField = document.createElement("input");
    inputField.type = "text";
    inputField.value = item.text;

    // update text live
    inputField.addEventListener("change", () => {
      item.text = inputField.value;
      saveToLocalStorage();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => deleteItem(item.id);

    div.appendChild(inputField);
    div.appendChild(deleteBtn);
    container.appendChild(div);
  });
}

// ---- DELETE ITEM ----
function deleteItem(id) {
  items = items.filter(item => item.id !== id);
  saveToLocalStorage();
  renderItems();
}

// ---- SAVE TO LOCALSTORAGE ----
function saveToLocalStorage() {
  localStorage.setItem("items", JSON.stringify(items));
}
