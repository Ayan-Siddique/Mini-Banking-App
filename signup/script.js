// Variables
let users = JSON.parse(localStorage.getItem("users")) || [];

class user {
  constructor(name, email, phone, password) {
    (this.name = name),
      (this.email = email),
      (this.phone = phone),
      (this.password = password),
      (this.accNo = Math.floor(
        Math.random() * (99999999 - 40000000) + 400000000
      )),
      (this.balance = 0);
  }
}

// elements selectors
const form = document.querySelector("#sign-form");

// functions

const addUser = (name, email, phone, pass) => {
  let newUser = new user(name, email, phone, pass);

  users = [...users, newUser];
  localStorage.setItem("users", JSON.stringify(users));
};
// event listeners
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop form from submitting

  const name = document.getElementById("inp-name").value.trim();
  const email = document.getElementById("inp-email").value.trim();
  const phone = document.getElementById("inp-phone").value.trim();
  const pass = document.getElementById("inp-pass").value;
  const cfpass = document.getElementById("inp-cfpass").value;

  // Full name check
  if (name.length < 3) {
    alert("Name must be at least 3 characters long!");
    return;
  }

  // Email check (simple regex)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email!");
    return;
  }

  // Phone check (10 digits)
  const phonePattern = /^\d{10}$/;
  if (!phone.match(phonePattern)) {
    alert("Please enter a valid 10-digit phone number!");
    return;
  }

  // Password check (min 6 characters)
  if (pass.length < 6) {
    alert("Password must be at least 6 characters!");
    return;
  }

  // Confirm password check
  if (pass !== cfpass) {
    alert("Passwords do not match!");
    return;
  }

  addUser(name, email, phone, pass);
  alert("Form submitted successfully!");
  form.reset(); // clears form
  window.location.href = "../index.html";
});

// function call
