// ====== script.js ======
document.addEventListener("DOMContentLoaded", () => {
  // -------- REGISTER FUNCTION --------
  const regForm = document.getElementById("registerForm");
  if (regForm) {
    regForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("regUsername").value;
      const password = document.getElementById("regPassword").value;

      try {
        const res = await fetch("http://localhost:5000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        if (data.success) {
          alert("✅ " + data.message);
          window.location.href = "index.html"; // redirect to login
        } else {
          alert("❌ " + data.message);
        }
      } catch (err) {
        alert("Server error while registering");
        console.error(err);
      }
    });
  }

  // -------- LOGIN FUNCTION --------
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      try {
        const res = await fetch("http://localhost:5000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, password })
        });

        const data = await res.json();
        if (data.success) {
          alert("✅ " + data.message);
          window.location.href = "dashboard.html"; // redirect to dashboard
        } else {
          alert("❌ " + data.message);
        }
      } catch (err) {
        alert("Server error while logging in");
        console.error(err);
      }
    });
  }
});
