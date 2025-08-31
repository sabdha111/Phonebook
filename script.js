let contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
let editId = null;

function saveData() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function addContact() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const error = document.getElementById("error");
  error.textContent = "";

  if (!name || !phone) {
    error.textContent = "Name and Phone required!";
    return;
  }

  contacts.push({ id: Date.now(), name, phone });
  saveData();
  renderContacts();
  clearForm();
}

function renderContacts() {
  const list = document.getElementById("contactList");
  const search = document.getElementById("search").value.toLowerCase();
  list.innerHTML = "";

  contacts.filter(c =>
    c.name.toLowerCase().includes(search) ||
    c.phone.toLowerCase().includes(search)
  ).forEach(c => {
    list.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.phone}</td>
        <td>
          <button onclick="editContact(${c.id})">Edit</button>
          <button onclick="deleteContact(${c.id})">Delete</button>
        </td>
      </tr>`;
  });
}

function deleteContact(id) {
  contacts = contacts.filter(c => c.id !== id);
  saveData();
  renderContacts();
}

function editContact(id) {
  const c = contacts.find(x => x.id === id);
  document.getElementById("name").value = c.name;
  document.getElementById("phone").value = c.phone;
  editId = id;
}

function updateContact() {
  if (editId == null) return;
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  contacts = contacts.map(c => c.id === editId ? { id: editId, name, phone } : c);
  saveData();
  renderContacts();
  clearForm();
  editId = null;
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

renderContacts();


