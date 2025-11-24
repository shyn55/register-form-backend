const nameInput = document.querySelector(".name");
const familyInput = document.querySelector(".family");
const emailInput = document.querySelector(".email");
const passInput = document.querySelector(".pass");
const ageInput = document.querySelector(".age");
const registerBtn = document.getElementById("register");

registerBtn.addEventListener("click", async (event) => {
  event.preventDefault();
  const userData = {
    name: nameInput.value,
    family: familyInput.value,
    email: emailInput.value,
    password: passInput.value,
    age: ageInput.value,
  };
  const res = await fetch("http://localhost:8000/api/users/", {
    method: "post",
    body: JSON.stringify(userData),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const data = await res.json();
  if (res.status == 422) {
    return Swal.fire({
      title: "Registration was not successfull",
      icon: "error",
    });
  }

  Swal.fire({
    title: "Registration was successfull",
    icon: "success",
  });
});
