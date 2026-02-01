class Contact {
  constructor(name, email, department) {
    this.name = name;
    this.email = email;
    this.department = department;
  }
}

let contacts = [];
let emails = new Set();

document.getElementById("contactForm").onsubmit = function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let dept = document.getElementById("department").value;

  if (name == "" || email == "" || dept == "") {
    alert("Fill all fields");
    return;
  }

  if (emails.has(email)) {
    alert("Email already exists");
    return;
  }

  contacts.push(new Contact(name, email, dept));
  emails.add(email);
  showContacts();
  this.reset();
};

function showContacts() {
  let list = document.getElementById("contactList");
  list.innerHTML = "";
  contacts.forEach(c => {
    list.innerHTML += `<li>${c.name} - ${c.email} - ${c.department}</li>`;
  });
}

document.getElementById("search").oninput = function () {
  let key = this.value.toLowerCase();
  let list = contacts.filter(c => c.name.toLowerCase().includes(key));
  document.getElementById("contactList").innerHTML =
    list.map(c => `<li>${c.name} - ${c.email} - ${c.department}</li>`).join("");
};