// Switch between login and signup
const showSignup = document.getElementById("show-signup");
const showLogin = document.getElementById("show-login");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

if (showSignup) {
  showSignup.onclick = () => {
    signupForm.style.display = "block";
    loginForm.style.display = "none";
  };
}

if (showLogin) {
  showLogin.onclick = () => {
    signupForm.style.display = "none";
    loginForm.style.display = "block";
  };
}

// Handle signup
if (signupForm) {
  signupForm.onsubmit = (e) => {
    e.preventDefault();
    const username = document.getElementById("signup-username").value;
    const password = document.getElementById("signup-password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find(u => u.username === username)) {
      alert("Username already exists!");
      return;
    }

    users.push({ username, password, details: {} });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Please login.");
    signupForm.reset();
    signupForm.style.display = "none";
    loginForm.style.display = "block";
  };
}

// Handle login
if (loginForm) {
  loginForm.onsubmit = (e) => {
    e.preventDefault();
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      localStorage.setItem("loggedUser", username);
      window.location.href = "home.html";
    } else {
      alert("Invalid credentials!");
    }
  };
}

// Personal details page logic
const detailsForm = document.getElementById("details-form");
const logoutBtn = document.getElementById("logout");

if (logoutBtn) {
  logoutBtn.onclick = () => {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  };
}

if (detailsForm) {
  const username = localStorage.getItem("loggedUser");
  if (!username) {
    window.location.href = "index.html";
  }

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const currentUser = users.find(u => u.username === username);

  // show saved details if present
  const savedDetails = document.getElementById("saved-details");
  if (currentUser.details && Object.keys(currentUser.details).length > 0) {
    savedDetails.innerHTML = `
      <h3>Saved Info</h3>
      <p>Name: ${currentUser.details.fullname}</p>
      <p>Email: ${currentUser.details.email}</p>
      <p>Phone: ${currentUser.details.phone}</p>
    `;
  }

  detailsForm.onsubmit = (e) => {
    e.preventDefault();
    const fullname = document.getElementById("fullname").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    currentUser.details = { fullname, email, phone };
    localStorage.setItem("users", JSON.stringify(users));
    alert("Details saved successfully!");
    window.location.reload();
  };
}
