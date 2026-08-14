const registerForm = document.querySelector("#register-form");
const fullnameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");

console.log(registerForm);
console.log(fullnameInput);
console.log(emailInput);
console.log(passwordInput);

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // --> stops browser's default behaviour
  console.log("Form Submitted");

  const newUser = {
    fullname: fullnameInput.value,
    email: emailInput.value.toLowerCase(),
    password: passwordInput.value,
  };
  console.log(newUser);

  //! SEND NEWUSER TO DATABASE
  //use of fetch - get data from backend but here we use for send data
  await fetch("https://js-project-crud.onrender.com/users", {
    method: "POST",
    body: JSON.stringify(newUser),
    headers : {
      "content-type" : "application/json"
    }
  });

  //! NAVIGATE TO ALL USERS PAGE
  window.location.href = "AllUsers.html";




  //clearing input fields
  fullnameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
});
