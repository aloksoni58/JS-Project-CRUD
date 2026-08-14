const editForm = document.querySelector("#edit-form");
const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

//Global data
let params = new URLSearchParams(window.location.search);
let id = params.get("id");

//bring the data of selected user for edit
async function getEditUser() {
  // console.log(window.location.search);
  let resp = await fetch(`https://js-project-crud.onrender.com/users/${id}`);
  let data = await resp.json();
  console.log(data);

  fullnameInput.value = data.fullname;
  emailInput.value = data.email;
  passwordInput.value = data.password;
}

getEditUser();

editForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  let updatedData = {
    fullname: fullnameInput.value,
    email: emailInput.value,
    password: passwordInput.value,
  };

  await fetch(`https://js-project-crud.onrender.com/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(updatedData),
    headers: {
      "content-type": "application/json",
    },
  });

  window.location.href = "AllUsers.html";
});
