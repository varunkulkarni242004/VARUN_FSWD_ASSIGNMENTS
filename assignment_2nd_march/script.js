function validateForm() {
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value.trim();
  let message = document.getElementById("message");

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name === "" || email === "" || password === "") {
    message.innerHTML = "All fields are required";
    message.style.color = "red";
    return false;
  }

  if (!email.match(emailPattern)) {
    message.innerHTML = "Invalid email format";
    message.style.color = "red";
    return false;
  }

  if (password.length < 6) {
    message.innerHTML = "Password must be at least 6 characters";
    message.style.color = "red";
    return false;
  }

  message.innerHTML = "Form submitted successfully";
  message.style.color = "green";
  return false;
}