const clientID = "733123246132-b7aomieo2a00jpb4t3fchdecdp7ilu0o.apps.googleusercontent.com";

// Initialize Google Identity Services
window.onload = function () {
  google.accounts.id.initialize({
    client_id: clientID,
    callback: handleCredentialResponse,
  });

  google.accounts.id.renderButton(
    document.getElementById("g_id_signin"),
    { theme: "outline", size: "large" }
  );

  google.accounts.id.prompt(); // Shows One Tap prompt
};

function handleCredentialResponse(response) {
  // Decode JWT to extract user info
  const userData = parseJwt(response.credential);

  document.getElementById("name").textContent = userData.name;
  document.getElementById("email").textContent = userData.email;

  document.getElementById("g_id_signin").classList.add("hidden");
  document.getElementById("userInfo").classList.remove("hidden");
}

// JWT decoder
function parseJwt(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => {
        return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join("")
  );
  return JSON.parse(jsonPayload);
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {
  google.accounts.id.disableAutoSelect();
  window.location.reload();
});
