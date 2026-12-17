
const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const authDescription = document.getElementById("authDescription");
const authSubmit = document.getElementById("authSubmit");
const authSwitch = document.getElementById("authSwitch");
const playerName = document.getElementById("playerName");
const playerMobile = document.getElementById("playerMobile");

let authMode = "login";

function openAuth(mode) {
  authMode = mode;

  if (mode === "register") {
    authTitle.textContent = "Create Account";
    authDescription.textContent = "Join the POINT KING community.";
    authSubmit.textContent = "Register";
    playerName.style.display = "block";
    playerName.required = true;

    authSwitch.innerHTML =
      'Already registered? <a href="#" onclick="openAuth(\'login\'); return false;">Login here</a>';
  } else {
    authTitle.textContent = "Welcome Back!";
    authDescription.textContent = "Login to your POINT KING account.";
    authSubmit.textContent = "Login";
    playerName.style.display = "none";
    playerName.required = false;

    authSwitch.innerHTML =
      'New player? <a href="#" onclick="openAuth(\'register\'); return false;">Register here</a>';
  }

  authModal.classList.add("show");
}

function closeAuth() {
  authModal.classList.remove("show");
}

function handleAuth(event) {
  event.preventDefault();

  const mobile = playerMobile.value.trim();
  const name = playerName.value.trim();

  if (!mobile) {
    alert("Please enter your mobile number.");
    return;
  }

  if (authMode === "register" && !name) {
    alert("Please enter your name.");
    return;
  }

  alert(
    authMode === "register"
      ? "Registration interface ready! Secure account setup will be connected next."
      : "Login interface ready! Secure login will be connected next."
  );

  closeAuth();
}

function selectGame(gameName) {
  alert(
    gameName +
    " selected! Please login to continue. Game matchmaking will be added next."
  );
  openAuth("login");
}

authModal.addEventListener("click", function(event) {
  if (event.target === authModal) {
    closeAuth();
  }
});
