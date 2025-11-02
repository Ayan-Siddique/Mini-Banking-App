// Variables
let users = JSON.parse(localStorage.getItem("users")) || [];

// elements selectors
const form = document.querySelector("#login-form");

// functions

// event listeners
form.addEventListener("submit", function (e) {
  e.preventDefault(); // stop form from submitting

  const emailInp = document.querySelector("#email-inp").value;
  const passInp = document.querySelector("#pass-inp").value;
  const foundUser = users.find(
    (user) => user.email === emailInp || user.phone === emailInp
  );

  if (foundUser) {
    if (foundUser.password === passInp) {
      alert("Login  successfully!");
      sessionStorage.setItem("activeUser", JSON.stringify(foundUser));
      window.location.href = "./homepage/home.html";
      form.reset();
    } else {
      alert("Incorrect Password!!");
    }
  } else {
    alert("No user Found!!");
  }
});

// function call
