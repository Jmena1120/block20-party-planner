// -------------------------------
// State
// -------------------------------
let parties = [];           // List of all parties
let selectedParty = null;   // Currently selected party

const API_BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api/events";

// -------------------------------
// Fetch functions
// -------------------------------

async function fetchParties() {
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error("Failed to fetch parties");
    parties = await res.json();
    render();
  } catch (err) {
    console.error(err);
    alert("Error fetching parties");
  }
}

async function fetchParty(id) {
  try {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch party");
    selectedParty = await res.json();
    render();
  } catch (err) {
    console.error(err);
    alert("Error fetching party details");
  }
}

// -------------------------------
// Components
// -------------------------------

function PartyListComponent() {
  const ul = document.createElement("ul");
  ul.style.listStyle = "none";
  ul.style.padding = 0;

  parties.forEach((party) => {
    const li = document.createElement("li");
    li.textContent = party.name;
    li.style.cursor = "pointer";
    li.style.padding = "6px 0";

    // Highlight if selected
    if (selectedParty && selectedParty._id === party._id) {
      li.style.fontWeight = "bold";
      li.style.color = "#007bff";
    }

    li.addEventListener("click", () => fetchParty(party._id));
    ul.appendChild(li);
  });

  return ul;
}

function PartyDetailsComponent() {
  const div = document.createElement("div");
  div.style.marginTop = "20px";

  if (!selectedParty) {
    div.textContent = "Select a party to see details.";
    div.style.fontStyle = "italic";
    return div;
  }

  const { name, _id, date, description, location } = selectedParty;

  const nameEl = document.createElement("h2");
  nameEl.textContent = name;
  div.appendChild(nameEl);

  const idEl = document.createElement("p");
  idEl.textContent = `ID: ${_id}`;
  div.appendChild(idEl);

  const dateEl = document.createElement("p");
  dateEl.textContent = `Date: ${date}`;
  div.appendChild(dateEl);

  const descEl = document.createElement("p");
  descEl.textContent = `Description: ${description}`;
  div.appendChild(descEl);

  const locEl = document.createElement("p");
  locEl.textContent = `Location: ${location}`;
  div.appendChild(locEl);

  return div;
}

// -------------------------------
// Render function
// -------------------------------

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = "";

  const header = document.createElement("h1");
  header.textContent = "Party Planner";
  $app.appendChild(header);

  const partyListDiv = document.createElement("div");
  const listHeading = document.createElement("h3");
  listHeading.textContent = "Upcoming Parties:";
  partyListDiv.appendChild(listHeading);
  partyListDiv.appendChild(PartyListComponent());

  $app.appendChild(partyListDiv);
  $app.appendChild(PartyDetailsComponent());
}

// -------------------------------
// Mount app
// -------------------------------

fetchParties();
