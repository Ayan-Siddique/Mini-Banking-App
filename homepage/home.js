// variables and const
const activeUser = JSON.parse(sessionStorage.getItem("activeUser"));
let users = JSON.parse(localStorage.getItem("users"));
let transcations = JSON.parse(localStorage.getItem("transactions")) || [];
console.log(users);

console.log(activeUser);

// elements
const showBalanaceEl = document.querySelectorAll(".show-balance");
const showAccNoEl = document.querySelector("#acc-no");
const showNameEl = document.querySelector("#show-name");
const profileEl = document.querySelector(".profile");
const transferBtn = document.querySelector("#transfer-btn");
const depositBtn = document.querySelector("#deposit-btn");
const transferForm = document.querySelector(".transfer-container");
const closeBtn = document.querySelector("#close-btn");
const transferMoneyForm = document.querySelector("#transferForm");
const txBody = document.querySelector("#txBody");
const closeDeposit = document.querySelector("#closeDeposit");
const depositContainer = document.querySelector("#depositContainer");
const depositForm = document.querySelector("#depositForm");

// Functions

const updateBalance = () => {
  const updatedUser = users.find((u) => u.accNo === activeUser.accNo);
  console.log(updatedUser);

  if (updatedUser) {
    activeUser.balance = updatedUser.balance;
    sessionStorage.setItem("activeUser", JSON.stringify(activeUser));
    showBalanaceEl.forEach((el) => (el.textContent = activeUser.balance));
  }
};

const deposit = () => {
  const depositAmount = parseFloat(
    document.querySelector("#depositAmount").value
  ); // convert to number
  if (depositAmount > 0) {
    // update the active user's balance
    activeUser.balance += depositAmount;

    // find the same user in the users array and update balance
    const userIndex = users.findIndex((u) => u.accNo === activeUser.accNo);
    if (userIndex !== -1) {
      users[userIndex].balance = activeUser.balance;
    }

    // save updated data to localStorage
    localStorage.setItem("users", JSON.stringify(users));
    sessionStorage.setItem("activeUser", JSON.stringify(activeUser));

    // update balance in UI
    showBalanaceEl.forEach((el) => (el.textContent = activeUser.balance));

    alert(`$${depositAmount} deposited successfully! 💰`);
  } else {
    alert("Invalid Amount");
  }
};

const transferMoney = () => {
  const holderName = document.querySelector("#holderName").value;
  const accNo = document.querySelector("#accountNumber").value;
  const amount = parseFloat(document.querySelector("#amount").value);
  const note = document.querySelector("#reason").value;

  const targetUser = users.find((u) => u.accNo == accNo);

  if (!targetUser) {
    alert("No User Found");
    closeBtn.click();
    return;
  }

  if (activeUser.balance < amount) {
    alert("Insufficient Balance");
    closeBtn.click();
    return;
  }
  console.log(`update k pehle ${targetUser.balance}`);
  targetUser.balance = parseFloat(targetUser.balance) + amount;
  console.log(`update k baad ${targetUser.balance}`);

  console.log(`update k pehle ${activeUser.balance}`);
  activeUser.balance -= amount;
  console.log(`update k baad ${activeUser.balance}`);

  let now = new Date().toLocaleDateString();
  localStorage.setItem("users", JSON.stringify(users));
  sessionStorage.setItem("activeUser", JSON.stringify(activeUser));

  let NewTranscation = {
    from: activeUser.name,
    fromAcc: activeUser.accNo,
    to: targetUser.name,
    toAcc: targetUser.accNo,
    amountTransfer: amount,
    time: now,
    note: note,
  };
  transcations = [...transcations, NewTranscation];
  localStorage.setItem("transactions", JSON.stringify(transcations));
  showBalanaceEl.forEach((el) => (el.textContent = activeUser.balance));

  alert(`$${amount} sent to ${targetUser.name} successfully! 💸`);
};

const showTranscation = () => {
  let userTranscations = transcations.filter(
    (tr) => tr.fromAcc == activeUser.accNo || tr.toAcc == activeUser.accNo
  );

  userTranscations.forEach((tf) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
          <td>${tf.time}</td>
          <td class="small">${tf.to}</td>
          <td class="small">USD</td>
          <td class="amount">${tf.amountTransfer}</td>
          `;
    txBody.appendChild(tr);
  });
};

// Main Dynamic Code
if (!activeUser) {
  window.location.href = "../index.html";
} else {
  showBalanaceEl.forEach((el) => (el.textContent = activeUser.balance));
  showNameEl.textContent = `Welcome, ${activeUser.name}`;
  profileEl.textContent = activeUser.name.charAt(0);
  showAccNoEl.textContent = activeUser.accNo;
}

window.addEventListener("storage", () => {
  console.log("storage me change");

  updateBalance();
});

// event Listener
transferBtn.addEventListener("click", () => {
  transferForm.classList.remove("hidden");
});

depositBtn.addEventListener("click", () => {
  depositContainer.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  transferForm.classList.add("hidden");
});

closeDeposit.addEventListener("click", () => {
  depositContainer.classList.add("hidden");
});

transferMoneyForm.addEventListener("submit", (e) => {
  e.preventDefault();
  transferMoney();
  showTranscation();
  transferMoneyForm.reset();
  closeBtn.click();
});

depositForm.addEventListener("submit", () => {
  deposit();
  depositForm.reset();
  closeDeposit.click();
});

showTranscation();
