window.onload = function () {
  // Tab switching
  const loginTab = document.getElementById("login-tab");
  const signupTab = document.getElementById("signup-tab");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");

  loginTab.onclick = () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
  };

  signupTab.onclick = () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
  };
};

// Login validation
function validateLogin(event) {
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;

  if (!email || !password) {
    alert("Please enter both email and password.");
    event.preventDefault();
    return false;
  }

  return true;
}

// Signup validation
function validateSignup(event) {
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;

  const nameRegex = /^[A-Za-z\s]{3,}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;

  if (!nameRegex.test(name)) {
    alert("Name must contain only letters and spaces, and be at least 3 characters.");
    event.preventDefault();
    return false;
  }

  if (!passwordRegex.test(password)) {
    alert("Password must be at least 8 characters and include a letter, a number, and a special character.");
    event.preventDefault();
    return false;
  }

  if (password !== confirm) {
    alert("Passwords do not match.");
    event.preventDefault();
    return false;
  }

  return true;
}
