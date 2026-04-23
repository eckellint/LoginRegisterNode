function showMessage(elementId, text, type = "success") {
  const box = document.getElementById(elementId);
  box.textContent = text;
  box.className = `message show ${type}`;
}

function clearMessage(elementId) {
  const box = document.getElementById(elementId);
  box.textContent = "";
  box.className = "message";
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "Hide";
  } else {
    input.type = "password";
    btn.textContent = "Show";
  }
}

async function registerUser() {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  clearMessage("message");

  if (!username || !email || !password) {
    showMessage("message", "Veuillez remplir tous les champs.", "error");
    return;
  }

  if (password.length < 6) {
    showMessage("message", "Le mot de passe doit contenir au moins 6 caractères.", "error");
    return;
  }

  try {
    const response = await fetch("/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, email, password })
    });

    const result = await response.json();

    if (result.success) {
      showMessage("message", result.message, "success");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
    } else {
      showMessage("message", result.message, "error");
    }
  } catch (error) {
    showMessage("message", "Erreur serveur.", "error");
  }
}

async function loginUser() {
  const loginInput = document.getElementById("loginInput").value.trim();
  const password = document.getElementById("password").value.trim();

  clearMessage("message");

  if (!loginInput || !password) {
    showMessage("message", "Veuillez remplir tous les champs.", "error");
    return;
  }

  try {
    const response = await fetch("/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ loginInput, password })
    });

    const result = await response.json();

    if (result.success) {
      localStorage.setItem("loggedUser", JSON.stringify(result.user));
      showMessage("message", result.message, "success");

      setTimeout(() => {
        window.location.href = "menu.html";
      }, 1200);
    } else {
      showMessage("message", result.message, "error");
    }
  } catch (error) {
    showMessage("message", "Erreur serveur.", "error");
  }
}

function loadUserIntoMenu() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  const welcomeText = document.getElementById("welcomeText");
  const emailText = document.getElementById("emailText");

  if (!user) {
    window.location.href = "login.html";
    return;
  }

  if (welcomeText) welcomeText.textContent = `Bienvenue, ${user.username}`;
  if (emailText) emailText.textContent = user.email;
}

function logout() {
  localStorage.removeItem("loggedUser");
  window.location.href = "login.html";
}