//Made by Serhii Stepanov

// in case user is still logged in while on the log in or register page he gets logged out automatically
if (window.location.pathname.includes("login") || 
    window.location.pathname.includes("register")) {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("currentUser");
}


//registerin + multiuser support + automated login 
const registerBtn = document.getElementById("registerBtn");

if (registerBtn) {
  registerBtn.addEventListener("click", () => {
    const user = document.getElementById("regUser").value.trim().toLowerCase();
    const pass = document.getElementById("regPass").value.trim();
    const msg = document.getElementById("msg");

    if (!user || !pass) {
      msg.textContent = "Fill all fields";
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(u => u.username === user);
    if (exists) {
      msg.textContent = "User already exists";
      return;
    }

    users.push({ username: user, password: pass });
    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("currentUser", user);
    

    window.location.href = "index.html";
  });
}

//loggin in + admin support
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    const user = document.getElementById("loginUser").value.trim().toLowerCase();
    const pass = document.getElementById("loginPass").value.trim();
    const msg = document.getElementById("msg");

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(
      u => u.username === user && u.password === pass
    );

    if (foundUser) {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("currentUser", user);
      if (user === "admin") {
  localStorage.setItem("isAdmin", "true");
} else {
  localStorage.removeItem("isAdmin");
}

      window.location.href = "index.html";
    } else {
      msg.textContent = "Wrong login or password";
    }
  });
}
