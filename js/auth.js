const nav = document.getElementById("siteNav");
const user = JSON.parse(localStorage.getItem("currentUser"));

const path = window.location.pathname;

// Page detection
const isHomePage =
  path === "/" || path.endsWith("/index.html");

const isReportPage =
  path.endsWith("/report.html");

const isIssuesPage =
  path.endsWith("/issues.html");

function renderNav() {
  if (!nav) return;

  /* -------------------------
  NOT LOGGED IN
     ------------------------- */

  // Home page → Login / Signup
  if (!user && isHomePage) {
    nav.innerHTML = `
      <a href="login.html">Login</a>
      <a href="signup.html">Sign up</a>
    `;
    return;
  }

  // Report Issue page → Home + Public Issues
  if (!user && isReportPage) {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="issues.html">Public Issues</a>
    `;
    return;
  }

  // Public Issues page → Home + Report Issue
  if (!user && isIssuesPage) {
    nav.innerHTML = `
      <a href="index.html">Home</a>
      <a href="report.html">Report Issue</a>
    `;
    return;
  }

  // Other pages (not logged in) → show nothing
  if (!user) {
    nav.innerHTML = "";
    return;
  }

  /* -------------------------
     LOGGED IN USERS
     ------------------------- */

  if (user.role === "user") {
    nav.innerHTML = `
      <a href="profile.html">My Profile</a>
      <button class="link-btn" id="logoutBtn">Logout</button>
    `;
  }

  if (user.role === "admin") {
    nav.innerHTML = `
      <a href="admin/dashboard.html">Admin</a>
      <button class="link-btn" id="logoutBtn">Logout</button>
    `;
  }

  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
    });
  }
}

renderNav();
